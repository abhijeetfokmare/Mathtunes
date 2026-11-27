document.addEventListener("DOMContentLoaded", () => {
  const listenBtn = document.getElementById("listenGraphBtn");
  const btnLabel = document.getElementById("listenBtnLabel");
  const wavePath = document.getElementById("sineWavePath");
  const playhead = document.getElementById("audioPlayhead");

  let audioCtx = null;
  let oscillator = null;
  let gainNode = null;
  let animationFrameId = null;
  let isPlaying = false;

  const DURATION = 2.6;
  const BASE_FREQ = 440;
  const FREQ_RANGE = 180;
  const CENTER_Y = 142;
  const MAX_AMPLITUDE_Y = 36;

  function stopPlayback() {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }

    if (oscillator && audioCtx) {
      try {
        const now = audioCtx.currentTime;
        gainNode.gain.cancelScheduledValues(now);
        gainNode.gain.setValueAtTime(gainNode.gain.value, now);
        gainNode.gain.linearRampToValueAtTime(0.0001, now + 0.05);
        oscillator.stop(now + 0.06);
      } catch (e) {
      }
      oscillator = null;
    }

    isPlaying = false;
    listenBtn.classList.remove("is-playing");
    listenBtn.setAttribute("aria-pressed", "false");
    btnLabel.textContent = "Listen to graph";
    playhead.setAttribute("opacity", "0");
  }

  function playSineGraph() {
    if (isPlaying) {
      stopPlayback();
      return;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const totalLength = wavePath.getTotalLength();
    const startTime = audioCtx.currentTime;

    oscillator = audioCtx.createOscillator();
    gainNode = audioCtx.createGain();

    oscillator.type = "sine";

    const samples = 120;
    for (let i = 0; i <= samples; i++) {
      const progress = i / samples;
      const point = wavePath.getPointAtLength(progress * totalLength);
      const normalizedHeight = (CENTER_Y - point.y) / MAX_AMPLITUDE_Y;
      const frequency = BASE_FREQ + normalizedHeight * FREQ_RANGE;
      oscillator.frequency.setValueAtTime(frequency, startTime + progress * DURATION);
    }

    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.linearRampToValueAtTime(0.22, startTime + 0.05);
    gainNode.gain.setValueAtTime(0.22, startTime + DURATION - 0.08);
    gainNode.gain.linearRampToValueAtTime(0.0001, startTime + DURATION);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + DURATION);

    isPlaying = true;
    listenBtn.classList.add("is-playing");
    listenBtn.setAttribute("aria-pressed", "true");
    btnLabel.textContent = "Playing...";
    playhead.setAttribute("opacity", "1");

    function updatePlayhead() {
      if (!isPlaying) return;
      const elapsed = audioCtx.currentTime - startTime;
      const progress = Math.min(elapsed / DURATION, 1);
      const point = wavePath.getPointAtLength(progress * totalLength);

      playhead.setAttribute("cx", point.x.toFixed(1));
      playhead.setAttribute("cy", point.y.toFixed(1));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updatePlayhead);
      } else {
        stopPlayback();
      }
    }

    animationFrameId = requestAnimationFrame(updatePlayhead);
  }

  listenBtn.addEventListener("click", playSineGraph);
});