document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const QUIZ_QUESTIONS = [
    {
      number: 1,
      equation: "y = x",
      options: {
        A: "y = -2x + 1",
        B: "y = x",
        C: "y = x³",
        D: "y = √x"
      },
      correct: "B",
      xMin: -4,
      xMax: 4,
      yMin: -4,
      yMax: 4,
      duration: 3.0,
      fn: (x) => x,
      graphExplanation: "A straight diagonal line through the origin with constant positive slope 1.",
      soundExplanation: "Steady, unbroken upward pitch glide from low to high."
    },
    {
      number: 2,
      equation: "y = -2x + 1",
      options: {
        A: "y = x",
        B: "y = e⁻ˣ",
        C: "y = -x² + 4",
        D: "y = -2x + 1"
      },
      correct: "D",
      xMin: -3,
      xMax: 3,
      yMin: -6,
      yMax: 8,
      duration: 3.0,
      fn: (x) => -2 * x + 1,
      graphExplanation: "A steep downward straight line with slope -2 crossing the y-axis at (0, 1).",
      soundExplanation: "Brisk, continuous downward pitch slide from high to low."
    },
    {
      number: 3,
      equation: "y = x²",
      options: {
        A: "y = x²",
        B: "y = |x|",
        C: "y = x²/4 + 1",
        D: "y = -x² + 4"
      },
      correct: "A",
      xMin: -3,
      xMax: 3,
      yMin: -1,
      yMax: 9,
      duration: 3.0,
      fn: (x) => x * x,
      graphExplanation: "A symmetric upward-opening parabola with its vertex at the origin (0, 0).",
      soundExplanation: "Swoops smoothly down from very high pitch to center (440 Hz) and climbs symmetrically back up."
    },
    {
      number: 4,
      equation: "y = -x² + 4",
      options: {
        A: "y = x²",
        B: "y = 1/(x² + 1)",
        C: "y = -x² + 4",
        D: "y = cos(x)"
      },
      correct: "C",
      xMin: -3,
      xMax: 3,
      yMin: -5,
      yMax: 5,
      duration: 3.0,
      fn: (x) => -(x * x) + 4,
      graphExplanation: "A downward-opening parabola peaking at (0, 4) and crossing the x-axis at ±2.",
      soundExplanation: "Rises sharply from deep low pitch to a high central arch, then descends symmetrically."
    },
    {
      number: 5,
      equation: "y = x³",
      options: {
        A: "y = x",
        B: "y = x³ - 3x",
        C: "y = x³",
        D: "y = 2ˣ"
      },
      correct: "C",
      xMin: -2.5,
      xMax: 2.5,
      yMin: -16,
      yMax: 16,
      duration: 3.2,
      fn: (x) => x * x * x,
      graphExplanation: "A strictly increasing cubic curve that flattens momentarily at its inflection point (0, 0).",
      soundExplanation: "Climbs rapidly, pauses softly around 440 Hz at the middle, then shoots upward again."
    },
    {
      number: 6,
      equation: "y = |x|",
      options: {
        A: "y = |x|",
        B: "y = |x - 2|",
        C: "y = x²",
        D: "y = √x"
      },
      correct: "A",
      xMin: -4,
      xMax: 4,
      yMin: -1,
      yMax: 5,
      duration: 3.0,
      fn: (x) => Math.abs(x),
      graphExplanation: "A symmetric V-shaped modulus graph with a sharp corner at the origin (0, 0).",
      soundExplanation: "Glides straight down to 440 Hz at the midpoint, bounces sharply, and climbs straight back up."
    },
    {
      number: 7,
      equation: "y = √x",
      options: {
        A: "y = √(x + 3)",
        B: "y = log₂(x)",
        C: "y = x",
        D: "y = √x"
      },
      correct: "D",
      xMin: -4,
      xMax: 4,
      yMin: -1,
      yMax: 3,
      duration: 3.2,
      fn: (x) => (x < 0 ? NaN : Math.sqrt(x)),
      graphExplanation: "Defined only for x ≥ 0, rising rapidly from (0, 0) and then curving gently outward.",
      soundExplanation: "Silent for the first half (x < 0), then starts at 440 Hz and rises smoothly at a slowing pace."
    },
    {
      number: 8,
      equation: "y = 2ˣ",
      options: {
        A: "y = e⁻ˣ",
        B: "y = 2ˣ",
        C: "y = x³",
        D: "y = x²"
      },
      correct: "B",
      xMin: -3,
      xMax: 3,
      yMin: -1,
      yMax: 9,
      duration: 3.0,
      fn: (x) => Math.pow(2, x),
      graphExplanation: "An exponential growth curve starting just above the x-axis, crossing (0, 1), and surging upward.",
      soundExplanation: "Hovers gently just above 440 Hz at first, then accelerates rapidly toward very high pitch."
    },
    {
      number: 9,
      equation: "y = log₂(x)",
      options: {
        A: "y = ln(x + 3)",
        B: "y = √x",
        C: "y = log₂(x)",
        D: "y = 1/x"
      },
      correct: "C",
      xMin: -4,
      xMax: 4,
      yMin: -4,
      yMax: 3,
      duration: 3.2,
      asymptotes: [0],
      fn: (x) => (x <= 0.03 ? NaN : Math.log2(x)),
      graphExplanation: "Defined for x > 0 with a vertical asymptote at x = 0, crossing (1, 0) and rising slowly.",
      soundExplanation: "Silent for the first half (x ≤ 0), then rises briskly from deep low pitch and tapers gently."
    },
    {
      number: 10,
      equation: "y = 1/x",
      options: {
        A: "y = 1/x",
        B: "y = tan(x)",
        C: "y = 1/(x² + 1)",
        D: "y = e⁻ˣ"
      },
      correct: "A",
      xMin: -4,
      xMax: 4,
      yMin: -6,
      yMax: 6,
      duration: 3.4,
      asymptotes: [0],
      fn: (x) => (Math.abs(x) < 0.14 ? NaN : 1 / x),
      graphExplanation: "A rectangular hyperbola in Quadrants III and I with a vertical asymptote at x = 0.",
      soundExplanation: "Dives sharply downward before a clean break at x = 0, then re-enters high and glides down toward 440 Hz."
    },
    {
      number: 11,
      equation: "y = sin(x)",
      options: {
        A: "y = cos(x)",
        B: "y = sin(x)",
        C: "y = tan(x)",
        D: "y = x³ - 3x"
      },
      correct: "B",
      xMin: 0,
      xMax: 4 * Math.PI,
      yMin: -1.5,
      yMax: 1.5,
      duration: 3.8,
      xLabels: ["0", "2π", "4π"],
      fn: (x) => Math.sin(x),
      graphExplanation: "A periodic trigonometric wave (in radians) starting at (0, 0) and rising first over two full cycles.",
      soundExplanation: "Starts at center pitch (440 Hz), rises first to a smooth crest, drops to a trough, and repeats twice."
    },
    {
      number: 12,
      equation: "y = cos(x)",
      options: {
        A: "y = sin(x)",
        B: "y = 1/(x² + 1)",
        C: "y = -x² + 4",
        D: "y = cos(x)"
      },
      correct: "D",
      xMin: 0,
      xMax: 4 * Math.PI,
      yMin: -1.5,
      yMax: 1.5,
      duration: 3.8,
      xLabels: ["0", "2π", "4π"],
      fn: (x) => Math.cos(x),
      graphExplanation: "A periodic trigonometric wave (in radians) starting at its maximum (0, 1) and falling first.",
      soundExplanation: "Starts immediately at a high peak (~592 Hz), dips down and rises back up smoothly across two full cycles."
    },
    {
      number: 13,
      equation: "y = tan(x)",
      options: {
        A: "y = 1/x",
        B: "y = sin(x)",
        C: "y = tan(x)",
        D: "y = x³"
      },
      correct: "C",
      xMin: -Math.PI,
      xMax: Math.PI,
      yMin: -6,
      yMax: 6,
      duration: 3.8,
      asymptotes: [-Math.PI / 2, Math.PI / 2],
      xLabels: ["-π", "0", "π"],
      fn: (x) => {
        if (Math.abs(Math.cos(x)) < 0.14) return NaN;
        return Math.tan(x);
      },
      graphExplanation: "A periodic tangent curve (in radians) with period π and vertical asymptotes at x = ±π/2.",
      soundExplanation: "Three rapid rising sweeps separated by two brief silent asymptote breaks where pitch resets low."
    },
    {
      number: 14,
      equation: "y = √(x + 3)",
      options: {
        A: "y = √(x + 3)",
        B: "y = √x",
        C: "y = ln(x + 3)",
        D: "y = log₂(x)"
      },
      correct: "A",
      xMin: -4,
      xMax: 4,
      yMin: -1,
      yMax: 3.5,
      duration: 3.2,
      fn: (x) => (x < -3 ? NaN : Math.sqrt(x + 3)),
      graphExplanation: "The square-root curve shifted 3 units left, defined for x ≥ -3 starting at (-3, 0).",
      soundExplanation: "Brief initial silence (x < -3), then enters early at 440 Hz and climbs across a longer gentle arc."
    },
    {
      number: 15,
      equation: "y = x³ - 3x",
      options: {
        A: "y = x³",
        B: "y = sin(x)",
        C: "y = -x² + 4",
        D: "y = x³ - 3x"
      },
      correct: "D",
      xMin: -2.5,
      xMax: 2.5,
      yMin: -9,
      yMax: 9,
      duration: 3.4,
      fn: (x) => x * x * x - 3 * x,
      graphExplanation: "A cubic curve with a local maximum at (-1, 2) and a local minimum at (1, -2).",
      soundExplanation: "Climbs to a distinct peak, dips back down into a clear valley, then surges rapidly upward."
    },
    {
      number: 16,
      equation: "y = 1/(x² + 1)",
      options: {
        A: "y = -x² + 4",
        B: "y = 1/(x² + 1)",
        C: "y = 1/x",
        D: "y = cos(x)"
      },
      correct: "B",
      xMin: -4,
      xMax: 4,
      yMin: -0.5,
      yMax: 1.5,
      duration: 3.2,
      fn: (x) => 1 / (x * x + 1),
      graphExplanation: "A smooth, symmetric bell-shaped curve peaking at (0, 1) and approaching y = 0 on both sides.",
      soundExplanation: "Begins calm near 450 Hz, swells softly into a single gentle hill at the center, and settles back down."
    },
    {
      number: 17,
      equation: "y = e⁻ˣ",
      options: {
        A: "y = 2ˣ",
        B: "y = -2x + 1",
        C: "y = e⁻ˣ",
        D: "y = 1/x"
      },
      correct: "C",
      xMin: -2,
      xMax: 4,
      yMin: -1,
      yMax: 8,
      duration: 3.0,
      fn: (x) => Math.exp(-x),
      graphExplanation: "An exponential decay curve dropping steeply through (0, 1) and flattening toward y = 0.",
      soundExplanation: "Starts very high, plunges rapidly at first, then settles into a long calm plateau near 440 Hz."
    },
    {
      number: 18,
      equation: "y = |x - 2|",
      options: {
        A: "y = |x|",
        B: "y = x²/4 + 1",
        C: "y = -2x + 1",
        D: "y = |x - 2|"
      },
      correct: "D",
      xMin: -4,
      xMax: 4,
      yMin: -1,
      yMax: 7,
      duration: 3.2,
      fn: (x) => Math.abs(x - 2),
      graphExplanation: "A V-shaped modulus graph shifted 2 units right, placing its sharp corner at (2, 0).",
      soundExplanation: "Descends steadily for three-quarters of the clip to a late sharp bounce at 440 Hz, then rises briefly."
    },
    {
      number: 19,
      equation: "y = x²/4 + 1",
      options: {
        A: "y = x²/4 + 1",
        B: "y = x²",
        C: "y = |x|",
        D: "y = 1/(x² + 1)"
      },
      correct: "A",
      xMin: -4,
      xMax: 4,
      yMin: -1,
      yMax: 6,
      duration: 3.2,
      fn: (x) => (x * x) / 4 + 1,
      graphExplanation: "A wide upward-opening parabola shifted 1 unit up with its vertex elevated at (0, 1).",
      soundExplanation: "A broad, shallower U-curve that bottoms out at a higher floor (~592 Hz) instead of dropping to 440 Hz."
    },
    {
      number: 20,
      equation: "y = ln(x + 3)",
      options: {
        A: "y = log₂(x)",
        B: "y = ln(x + 3)",
        C: "y = √(x + 3)",
        D: "y = √x"
      },
      correct: "B",
      xMin: -4,
      xMax: 4,
      yMin: -4,
      yMax: 3,
      duration: 3.2,
      asymptotes: [-3],
      fn: (x) => (x <= -2.97 ? NaN : Math.log(x + 3)),
      graphExplanation: "The natural logarithm shifted 3 units left with a vertical asymptote at x = -3 and root at (-2, 0).",
      soundExplanation: "Brief initial silence (x ≤ -3), then enters early from deep low pitch and climbs gradually."
    }
  ];

  const quizStepBadge = document.getElementById("quizStepBadge");
  const quizScoreText = document.getElementById("quizScoreText");
  const quizResetBtn = document.getElementById("quizResetBtn");
  const quizActiveView = document.getElementById("quizActiveView");
  const quizSummaryView = document.getElementById("quizSummaryView");
  const quizHzBadge = document.getElementById("quizHzBadge");
  const quizPlayBtn = document.getElementById("quizPlayBtn");
  const quizPlayText = document.getElementById("quizPlayText");
  const quizProgressFill = document.getElementById("quizProgressFill");
  const quizOptionsGrid = document.getElementById("quizOptionsGrid");
  const quizFeedback = document.getElementById("quizFeedback");
  const quizNextBtn = document.getElementById("quizNextBtn");
  const quizNextLabel = document.getElementById("quizNextLabel");
  const quizGraphHeading = document.getElementById("quizGraphHeading");
  const quizGraphTag = document.getElementById("quizGraphTag");
  const quizCanvas = document.getElementById("quizCanvas");
  const quizVeil = document.getElementById("quizVeil");
  const summaryScoreTitle = document.getElementById("summaryScoreTitle");
  const summaryMessage = document.getElementById("summaryMessage");
  const playAgainBtn = document.getElementById("playAgainBtn");

  let audioCtx = null;
  let stopAudioFn = null;
  let isPlaying = false;

  let currentIndex = 0;
  let score = 0;
  let answered = false;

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

  function stopAudio() {
    if (typeof stopAudioFn === "function") {
      stopAudioFn();
      stopAudioFn = null;
    }
  }

  function yToFrequency(y) {
    return 440 * Math.pow(2, 1.25 * Math.tanh(y / 2.8));
  }

  function evaluateSafe(q, x) {
    const y = q.fn(x);
    if (!Number.isFinite(y) || Math.abs(y) > 12) {
      return null;
    }
    return y;
  }

  function playQuestionSound(q) {
    if (isPlaying) {
      stopAudio();
      return;
    }

    stopAudio();
    const ctx = getAudioContext();
    const startTime = ctx.currentTime;
    const duration = q.duration || 3.2;
    const samples = 220;
    const dx = (q.xMax - q.xMin) / samples;

    const mainOsc = ctx.createOscillator();
    const harmOsc = ctx.createOscillator();
    const harmGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const masterGain = ctx.createGain();

    mainOsc.type = "sine";
    harmOsc.type = "triangle";
    harmGain.gain.setValueAtTime(0.18, startTime);

    filter.type = "lowpass";
    filter.Q.setValueAtTime(1.2, startTime);

    mainOsc.connect(filter);
    harmOsc.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    let lastValidFreq = 440;
    let prevY = null;

    for (let i = 0; i <= samples; i++) {
      const progress = i / samples;
      const t = startTime + progress * duration;
      const x = q.xMin + progress * (q.xMax - q.xMin);
      const y = evaluateSafe(q, x);

      const isEdgeFade = progress < 0.02 || progress > 0.98;
      const edgeFactor = progress < 0.02 ? progress / 0.02 : progress > 0.98 ? (1 - progress) / 0.02 : 1;

      if (y === null) {
        masterGain.gain.setTargetAtTime(0.0001, t, 0.012);
        prevY = null;
      } else {
        const freq = yToFrequency(y);
        const slope = prevY === null ? 0 : Math.abs((y - prevY) / dx);
        const clampedSlope = Math.min(slope, 6);
        const cutoff = 900 + clampedSlope * 320;
        const targetVolume = (0.17 + clampedSlope * 0.012) * Math.max(0.001, edgeFactor);

        if (prevY === null) {
          mainOsc.frequency.setValueAtTime(freq, t);
          harmOsc.frequency.setValueAtTime(freq, t);
        } else {
          mainOsc.frequency.linearRampToValueAtTime(freq, t);
          harmOsc.frequency.linearRampToValueAtTime(freq, t);
        }

        filter.frequency.setTargetAtTime(cutoff, t, 0.02);
        masterGain.gain.setTargetAtTime(isEdgeFade ? Math.max(0.0001, targetVolume) : targetVolume, t, 0.012);
        lastValidFreq = freq;
        prevY = y;
      }
    }

    masterGain.gain.setTargetAtTime(0.0001, startTime + duration - 0.04, 0.015);

    mainOsc.frequency.setValueAtTime(lastValidFreq, startTime + duration);
    harmOsc.frequency.setValueAtTime(lastValidFreq, startTime + duration);

    mainOsc.start(startTime);
    harmOsc.start(startTime);
    mainOsc.stop(startTime + duration + 0.08);
    harmOsc.stop(startTime + duration + 0.08);

    isPlaying = true;
    quizPlayBtn.setAttribute("aria-pressed", "true");
    quizPlayText.textContent = "Stop Sound";

    let rafId = null;
    let cleaned = false;

    function cleanup() {
      if (cleaned) return;
      cleaned = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      try {
        const now = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(0.0001, now, 0.015);
        mainOsc.stop(now + 0.06);
        harmOsc.stop(now + 0.06);
      } catch (e) {}

      isPlaying = false;
      quizPlayBtn.setAttribute("aria-pressed", "false");
      quizPlayText.textContent = answered ? "Replay Sound with Graph" : "Replay Equation Sound";
      quizProgressFill.style.width = "0%";
      quizHzBadge.textContent = "Ready";
      if (answered) {
        drawGraph(q, null);
      }
    }

    stopAudioFn = cleanup;

    function animate() {
      if (cleaned) return;
      const elapsed = ctx.currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      quizProgressFill.style.width = `${(progress * 100).toFixed(1)}%`;

      const x = q.xMin + progress * (q.xMax - q.xMin);
      const y = evaluateSafe(q, x);

      if (y === null) {
        quizHzBadge.textContent = "Silent";
      } else {
        quizHzBadge.textContent = `${Math.round(yToFrequency(y))} Hz`;
      }

      if (answered) {
        drawGraph(q, progress);
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        cleanup();
      }
    }

    rafId = requestAnimationFrame(animate);
  }

  function drawGraph(q, dotProgress) {
    const ctx = quizCanvas.getContext("2d");
    const w = quizCanvas.width;
    const h = quizCanvas.height;
    const padLeft = 42;
    const padRight = 24;
    const padTop = 24;
    const padBottom = 34;
    const plotW = w - padLeft - padRight;
    const plotH = h - padTop - padBottom;

    ctx.clearRect(0, 0, w, h);

    const toPxX = (x) => padLeft + ((x - q.xMin) / (q.xMax - q.xMin)) * plotW;
    const toPxY = (y) => padTop + plotH - ((y - q.yMin) / (q.yMax - q.yMin)) * plotH;

    ctx.strokeStyle = "rgba(242, 240, 233, 0.09)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const gx = padLeft + (plotW * i) / 4;
      const gy = padTop + (plotH * i) / 4;
      ctx.beginPath();
      ctx.moveTo(gx, padTop);
      ctx.lineTo(gx, padTop + plotH);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(padLeft, gy);
      ctx.lineTo(padLeft + plotW, gy);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(242, 240, 233, 0.36)";
    ctx.lineWidth = 1.4;
    if (q.yMin <= 0 && q.yMax >= 0) {
      const axisY = toPxY(0);
      ctx.beginPath();
      ctx.moveTo(padLeft, axisY);
      ctx.lineTo(padLeft + plotW, axisY);
      ctx.stroke();
    }
    if (q.xMin <= 0 && q.xMax >= 0) {
      const axisX = toPxX(0);
      ctx.beginPath();
      ctx.moveTo(axisX, padTop);
      ctx.lineTo(axisX, padTop + plotH);
      ctx.stroke();
    }

    if (Array.isArray(q.asymptotes)) {
      ctx.save();
      ctx.strokeStyle = "rgba(242, 240, 233, 0.32)";
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.2;
      q.asymptotes.forEach((ax) => {
        if (ax >= q.xMin && ax <= q.xMax) {
          const px = toPxX(ax);
          ctx.beginPath();
          ctx.moveTo(px, padTop);
          ctx.lineTo(px, padTop + plotH);
          ctx.stroke();
        }
      });
      ctx.restore();
    }

    ctx.fillStyle = "rgba(242, 240, 233, 0.65)";
    ctx.font = "11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(String(q.yMax), padLeft - 8, padTop + 4);
    ctx.fillText(String(q.yMin), padLeft - 8, padTop + plotH + 4);

    const xMinLabel = q.xLabels ? q.xLabels[0] : String(q.xMin);
    const xMidLabel = q.xLabels ? q.xLabels[1] : String((q.xMin + q.xMax) / 2);
    const xMaxLabel = q.xLabels ? q.xLabels[2] : String(q.xMax);

    ctx.textAlign = "left";
    ctx.fillText(xMinLabel, padLeft, h - 10);
    ctx.textAlign = "center";
    ctx.fillText(xMidLabel, padLeft + plotW / 2, h - 10);
    ctx.textAlign = "right";
    ctx.fillText(xMaxLabel, padLeft + plotW, h - 10);

    ctx.save();
    ctx.beginPath();
    ctx.rect(padLeft, padTop, plotW, plotH);
    ctx.clip();

    ctx.strokeStyle = "#B9F12F";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();

    const steps = 320;
    const jumpLimit = (q.yMax - q.yMin) * 0.75;
    let penDown = false;
    let prevY = null;

    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = q.xMin + t * (q.xMax - q.xMin);
      const y = q.fn(x);

      if (!Number.isFinite(y) || y < q.yMin - 3 || y > q.yMax + 3) {
        penDown = false;
        prevY = null;
        continue;
      }

      if (prevY !== null && Math.abs(y - prevY) > jumpLimit) {
        penDown = false;
      }

      const px = toPxX(x);
      const py = toPxY(y);

      if (!penDown) {
        ctx.moveTo(px, py);
        penDown = true;
      } else {
        ctx.lineTo(px, py);
      }
      prevY = y;
    }
    ctx.stroke();

    if (dotProgress !== null) {
      const x = q.xMin + dotProgress * (q.xMax - q.xMin);
      const y = evaluateSafe(q, x);
      if (y !== null && y >= q.yMin && y <= q.yMax) {
        const px = toPxX(x);
        const py = toPxY(y);
        ctx.fillStyle = "#F2F0E9";
        ctx.strokeStyle = "#003048";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(px, py, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  function loadQuestion() {
    stopAudio();
    answered = false;
    const q = QUIZ_QUESTIONS[currentIndex];

    quizStepBadge.textContent = `Question ${q.number} of ${QUIZ_QUESTIONS.length}`;
    quizPlayText.textContent = "Play Equation Sound";
    quizHzBadge.textContent = "Ready";
    quizProgressFill.style.width = "0%";
    quizFeedback.textContent = "";
    quizNextBtn.classList.add("hidden");

    quizGraphHeading.textContent = "3. Visual Graph Reveal";
    quizGraphTag.textContent = "Hidden";
    quizVeil.classList.remove("hidden");
    drawGraph(q, null);

    quizOptionsGrid.innerHTML = "";
    ["A", "B", "C", "D"].forEach((letter) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.letter = letter;
      btn.textContent = `${letter}. ${q.options[letter]}`;
      btn.addEventListener("click", () => handleAnswer(btn, letter));
      quizOptionsGrid.appendChild(btn);
    });
  }

  function handleAnswer(selectedBtn, chosenLetter) {
    if (answered) return;
    answered = true;
    const q = QUIZ_QUESTIONS[currentIndex];
    const isCorrect = chosenLetter === q.correct;

    if (isCorrect) {
      score += 1;
      quizScoreText.textContent = String(score);
      quizFeedback.textContent = `Correct (${q.correct}: ${q.equation})! ${q.graphExplanation} ${q.soundExplanation}`;
    } else {
      quizFeedback.textContent = `Incorrect — the correct answer is ${q.correct} (${q.equation}). ${q.graphExplanation} ${q.soundExplanation}`;
    }

    document.querySelectorAll(".option-btn").forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.letter === q.correct) {
        btn.classList.add("correct");
      } else if (btn === selectedBtn && !isCorrect) {
        btn.classList.add("wrong");
      }
    });

    quizVeil.classList.add("hidden");
    quizGraphHeading.textContent = `Revealed: ${q.equation}`;
    quizGraphTag.textContent = isCorrect ? "Correct" : "Revealed";
    quizPlayText.textContent = isPlaying ? "Stop Sound" : "Replay Sound with Graph";
    drawGraph(q, null);

    quizNextLabel.textContent =
      currentIndex === QUIZ_QUESTIONS.length - 1 ? "See Final Score" : "Next Question";
    quizNextBtn.classList.remove("hidden");
  }

  function showSummary() {
    stopAudio();
    quizActiveView.classList.add("hidden");
    quizSummaryView.classList.remove("hidden");
    summaryScoreTitle.textContent = `You scored ${score} / ${QUIZ_QUESTIONS.length}`;

    if (score >= 17) {
      summaryMessage.textContent =
        "Outstanding mathematical ear! You recognized almost every algebraic, trigonometric, exponential, and logarithmic curve by sound.";
    } else if (score >= 12) {
      summaryMessage.textContent =
        "Strong performance! Replay the quiz to master the subtle domain shifts and turning points.";
    } else {
      summaryMessage.textContent =
        "Good start! Replay the quiz and watch each revealed graph in sync with its sound to train your ear.";
    }
  }

  function restartQuiz() {
    stopAudio();
    currentIndex = 0;
    score = 0;
    quizScoreText.textContent = "0";
    quizSummaryView.classList.add("hidden");
    quizActiveView.classList.remove("hidden");
    loadQuestion();
  }

  quizPlayBtn.addEventListener("click", () => {
    playQuestionSound(QUIZ_QUESTIONS[currentIndex]);
  });

  quizNextBtn.addEventListener("click", () => {
    currentIndex += 1;
    if (currentIndex < QUIZ_QUESTIONS.length) {
      loadQuestion();
    } else {
      showSummary();
    }
  });

  quizResetBtn.addEventListener("click", restartQuiz);
  playAgainBtn.addEventListener("click", restartQuiz);

  loadQuestion();
});