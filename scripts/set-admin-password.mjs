#!/usr/bin/env node
/**
 * Sets (or changes) Lucy's admin password.
 *
 *   npm run admin:password
 *
 * Asks for the password twice (typing stays hidden), saves only a scrambled
 * hash to Vercel as ADMIN_PASSWORD_HASH, then redeploys the live site so it
 * takes effect. The password itself is never written anywhere. Changing it
 * signs out anyone who was signed in.
 */
import { randomBytes, scrypt } from "node:crypto";
import { spawnSync } from "node:child_process";
import { promisify } from "node:util";

const SCOPE = "brandonworkspace10-8706s-projects";
const PROJECT = "lucyms";
const MIN_LENGTH = 10;

function ask(question) {
  return new Promise((resolve) => {
    const { stdin, stdout } = process;
    stdout.write(question);
    stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding("utf8");
    let value = "";
    const onData = (char) => {
      if (char === "\u0003") {
        stdout.write("\n");
        process.exit(1);
      }
      if (char === "\r" || char === "\n") {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.off("data", onData);
        stdout.write("\n");
        resolve(value);
        return;
      }
      if (char === "\u007f" || char === "\b") {
        if (value.length > 0) {
          value = value.slice(0, -1);
          stdout.write("\b \b");
        }
        return;
      }
      value += char;
      stdout.write("•".repeat(char.length));
    };
    stdin.on("data", onData);
  });
}

function vercel(args, input) {
  const result = spawnSync("vercel", [...args, "--scope", SCOPE], {
    input,
    encoding: "utf8",
    stdio: [input === undefined ? "inherit" : "pipe", "pipe", "pipe"],
  });
  return { ok: result.status === 0, out: `${result.stdout}\n${result.stderr}` };
}

if (!process.stdin.isTTY) {
  console.error(
    "Run this in your own Terminal window so the password stays hidden:\n  cd ~/lucyms && npm run admin:password"
  );
  process.exit(1);
}

console.log("\nSet the admin password for Lucy's website.");
console.log(`Use at least ${MIN_LENGTH} characters. A few words strung together works well.\n`);

const password = (await ask("New password: ")).normalize("NFKC");
if (password.length < MIN_LENGTH) {
  console.error(`\nToo short. Use at least ${MIN_LENGTH} characters.`);
  process.exit(1);
}
if ((await ask("Type it again: ")).normalize("NFKC") !== password) {
  console.error("\nThose didn't match. Nothing was changed.");
  process.exit(1);
}

const salt = randomBytes(16);
const hash = await promisify(scrypt)(password, salt, 64);
const value = `scrypt:${salt.toString("hex")}:${hash.toString("hex")}`;

console.log("\nSaving to Vercel…");
const saved = vercel(
  ["env", "add", "ADMIN_PASSWORD_HASH", "production", "--force", "--yes"],
  value
);
if (!saved.ok) {
  console.error("Couldn't save to Vercel:\n", saved.out);
  process.exit(1);
}

console.log("Redeploying the live site so the new password takes effect…");
const list = vercel(["ls", PROJECT, "--prod"]);
const latest = list.out.match(/https:\/\/[\w-]+\.vercel\.app/)?.[0];
if (!latest) {
  console.error(
    "Password saved, but couldn't find the live deployment to redeploy.\nRedeploy from the Vercel dashboard for it to take effect."
  );
  process.exit(1);
}
const redeploy = vercel(["redeploy", latest, "--target", "production"]);
if (!redeploy.ok) {
  console.error(
    "Password saved, but the redeploy failed. Redeploy from the Vercel dashboard:\n",
    redeploy.out
  );
  process.exit(1);
}
console.log("\nDone. Sign in at /admin with your new password.\n");
