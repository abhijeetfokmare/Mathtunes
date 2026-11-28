document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  const sections = document.querySelectorAll("main section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  window.addEventListener(
    "scroll",
    () => {
      const scrollPos = window.scrollY + 140;
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");
        if (scrollPos >= top && scrollPos < top + height) {
          navItems.forEach((item) => {
            item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { passive: true }
  );

  let audioCtx = null;
  let activeStop = null;

  function getAudioContext() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function stopCurrentAudio() {
    if (typeof activeStop === "function") {
      activeStop();
      activeStop = null;
    }
  }

  const TOP_Y = 65;
  const BOTTOM_Y = 205;
  const MIN_FREQ = 260;
  const MAX_FREQ = 680;

  function svgYToFrequency(y) {
    const normalized = Math.max(0, Math.min(1, (BOTTOM_Y - y) / (BOTTOM_Y - TOP_Y)));
    return MIN_FREQ + normalized * (MAX_FREQ - MIN_FREQ);
  }

  function playSvgPathAudio(pathEl, duration, onComplete) {
    stopCurrentAudio();
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = ctx.currentTime;
    const totalLength = pathEl.getTotalLength();
    const samples = 140;

    osc.type = "sine";

    for (let i = 0; i <= samples; i++) {
      const progress = i / samples;
      const point = pathEl.getPointAtLength(progress * totalLength);
      const frequency = svgYToFrequency(point.y);
      osc.frequency.setValueAtTime(frequency, startTime + progress * duration);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.2, startTime + 0.05);
    gain.gain.setValueAtTime(0.2, startTime + duration - 0.08);
    gain.gain.linearRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration);

    let finished = false;
    const endTimer = setTimeout(cleanup, duration * 1000);

    function cleanup() {
      if (finished) return;
      finished = true;
      clearTimeout(endTimer);
      try {
        const now = ctx.currentTime;
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(gain.gain.value, now);
        gain.gain.linearRampToValueAtTime(0.0001, now + 0.04);
        osc.stop(now + 0.05);
      } catch (e) {}
      if (onComplete) onComplete();
    }

    activeStop = cleanup;
  }

  const heroPresets = {
    sine: {
      equation: "y = sin(x)",
      readout: "470 Hz · Sine Wave",
      path: "M 124 134 C 160 60, 194 60, 230 134 C 266 208, 300 208, 336 134",
      nodeA: { cx: 177, cy: 79 },
      nodeB: { cx: 283, cy: 189 }
    },
    parabola: {
      equation: "y = x²",
      readout: "520 Hz · Parabolic Curve",
      path: "M 136 66 Q 230 314, 324 66",
      nodeA: { cx: 183, cy: 148 },
      nodeB: { cx: 230, cy: 190 }
    },
    harmonic: {
      equation: "y = cos(2x)",
      readout: "610 Hz · Double Harmonic",
      path: "M 124 78 C 150 78, 150 190, 177 190 C 204 190, 204 78, 230 78 C 256 78, 256 190, 283 190 C 310 190, 310 78, 336 78",
      nodeA: { cx: 177, cy: 190 },
      nodeB: { cx: 283, cy: 190 }
    }
  };

  let currentPresetKey = "sine";
  let isHeroPlaying = false;

  const heroEqLabel = document.getElementById("heroEqLabel");
  const heroReadout = document.getElementById("heroReadout");
  const heroWavePath = document.getElementById("heroWavePath");
  const heroNodeA = document.getElementById("heroNodeA");
  const heroNodeB = document.getElementById("heroNodeB");
  const listenGraphBtn = document.getElementById("listenGraphBtn");
  const listenBtnLabel = document.getElementById("listenBtnLabel");

  document.querySelectorAll(".eq-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      stopCurrentAudio();
      document.querySelectorAll(".eq-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      currentPresetKey = tab.dataset.preset;
      const preset = heroPresets[currentPresetKey];
      heroEqLabel.textContent = preset.equation;
      heroReadout.textContent = preset.readout;
      heroWavePath.setAttribute("d", preset.path);
      heroNodeA.setAttribute("cx", preset.nodeA.cx);
      heroNodeA.setAttribute("cy", preset.nodeA.cy);
      heroNodeB.setAttribute("cx", preset.nodeB.cx);
      heroNodeB.setAttribute("cy", preset.nodeB.cy);
    });
  });

  listenGraphBtn.addEventListener("click", () => {
    if (isHeroPlaying) {
      stopCurrentAudio();
      return;
    }

    isHeroPlaying = true;
    listenGraphBtn.classList.add("is-playing");
    listenGraphBtn.setAttribute("aria-pressed", "true");
    listenBtnLabel.textContent = "Playing...";

    playSvgPathAudio(heroWavePath, 2.4, () => {
      isHeroPlaying = false;
      listenGraphBtn.classList.remove("is-playing");
      listenGraphBtn.setAttribute("aria-pressed", "false");
      listenBtnLabel.textContent = "Listen to graph";
    });
  });
});