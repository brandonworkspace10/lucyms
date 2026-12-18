/**
 * Muted, looping background videos should always play. Phones can still block
 * autoplay (iPhone Low Power Mode, data saver), so when play() is refused we
 * retry on the visitor's first touch, click, scroll or key press — the browser
 * allows playback once there has been a user gesture.
 */
const waiting = new Set<HTMLVideoElement>();
const GESTURES = ["touchstart", "pointerdown", "keydown", "wheel"] as const;
let listening = false;

function retryWaiting() {
  for (const video of waiting) {
    if (!video.isConnected) {
      waiting.delete(video);
      continue;
    }
    video
      .play()
      .then(() => waiting.delete(video))
      .catch(() => {
        // Still blocked; try again on the next gesture.
      });
  }
  if (waiting.size === 0) {
    stopListening();
  }
}

function startListening() {
  if (listening) {
    return;
  }
  listening = true;
  for (const type of GESTURES) {
    document.addEventListener(type, retryWaiting, { passive: true });
  }
}

function stopListening() {
  listening = false;
  for (const type of GESTURES) {
    document.removeEventListener(type, retryWaiting);
  }
}

/** Play a background video muted and inline; recover if autoplay is blocked. */
export function playMuted(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.setAttribute("muted", "");
  video.playsInline = true;
  return video.play().then(
    () => {
      waiting.delete(video);
    },
    () => {
      waiting.add(video);
      startListening();
    }
  );
}
