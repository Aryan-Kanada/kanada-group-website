"use strict";

const videoPlayer = document.querySelector("#project-video");
const playWithSoundButton = document.querySelector("#video-play-with-sound");

if (videoPlayer instanceof HTMLVideoElement && playWithSoundButton instanceof HTMLButtonElement) {
  const showPlayWithSound = () => {
    playWithSoundButton.hidden = false;
  };

  videoPlayer.addEventListener("play", () => {
    playWithSoundButton.hidden = true;
  });

  videoPlayer.addEventListener("error", showPlayWithSound);

  playWithSoundButton.addEventListener("click", async () => {
    videoPlayer.muted = false;

    try {
      await videoPlayer.play();
    } catch (error) {
      showPlayWithSound();
      console.error("Could not start the UB Industrial Park video:", error);
    }
  });

  videoPlayer.muted = false;
  videoPlayer.play().catch((error) => {
    if (error.name === "NotAllowedError") {
      showPlayWithSound();
      return;
    }

    showPlayWithSound();
    console.error("Could not autoplay the UB Industrial Park video:", error);
  });
}
