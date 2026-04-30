// Sound Effects — Web Audio API (no external files required)
const SFX = (() => {
    let ctx = null;

    function init() {
        if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
        // Resume if browser suspended it before user interaction
        if (ctx.state === 'suspended') ctx.resume();
        return ctx;
    }

    // Core: play a single oscillator tone
    function tone(freq, startTime, duration, type = 'sine', vol = 0.25) {
        const c = init();
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.connect(gain);
        gain.connect(c.destination);
        osc.type = type;
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(vol, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.05);
    }

    // Core: frequency sweep (for whoosh effects)
    function sweep(freqStart, freqEnd, startTime, duration, type = 'sine', vol = 0.15) {
        const c = init();
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.connect(gain);
        gain.connect(c.destination);
        osc.type = type;
        osc.frequency.setValueAtTime(freqStart, startTime);
        osc.frequency.exponentialRampToValueAtTime(freqEnd, startTime + duration);
        gain.gain.setValueAtTime(vol, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.05);
    }

    return {
        // Fired when the user clicks any answer option (before result is revealed)
        select() {
            try {
                const c = init(), t = c.currentTime;
                tone(700, t, 0.07, 'sine', 0.12);
            } catch (e) {}
        },

        // Fired when the selected answer is CORRECT
        correct() {
            try {
                const c = init(), t = c.currentTime;
                tone(523, t,        0.12, 'sine', 0.25);   // C5
                tone(659, t + 0.1,  0.12, 'sine', 0.25);   // E5
                tone(784, t + 0.2,  0.28, 'sine', 0.25);   // G5
            } catch (e) {}
        },

        // Fired when the selected answer is INCORRECT
        incorrect() {
            try {
                const c = init(), t = c.currentTime;
                tone(320, t,        0.10, 'sawtooth', 0.18);
                tone(220, t + 0.12, 0.22, 'sawtooth', 0.13);
            } catch (e) {}
        },

        // Fired when Next / Finish button is clicked
        next() {
            try {
                const c = init(), t = c.currentTime;
                tone(550, t, 0.07, 'sine', 0.1);
            } catch (e) {}
        },

        // Fired when Start Quiz is clicked
        start() {
            try {
                const c = init(), t = c.currentTime;
                tone(440, t,        0.1,  'sine', 0.2);    // A4
                tone(550, t + 0.13, 0.1,  'sine', 0.2);    // ~C#5
                tone(660, t + 0.26, 0.22, 'sine', 0.22);   // ~E5
            } catch (e) {}
        },

        // Fired when the results screen is shown (quiz complete)
        complete() {
            try {
                const c = init(), t = c.currentTime;
                const melody = [523, 659, 784, 1047];      // C E G C (octave)
                melody.forEach((freq, i) => {
                    tone(freq, t + i * 0.14, 0.18, 'sine', 0.22);
                });
                // Hold the final note longer
                tone(1047, t + 0.68, 0.45, 'sine', 0.2);
            } catch (e) {}
        },

        // Fired when the Review Answers modal opens
        modalOpen() {
            try {
                const c = init(), t = c.currentTime;
                sweep(220, 550, t, 0.18, 'sine', 0.13);
            } catch (e) {}
        },

        // Fired when the Review Answers modal closes
        modalClose() {
            try {
                const c = init(), t = c.currentTime;
                sweep(550, 220, t, 0.14, 'sine', 0.1);
            } catch (e) {}
        }
    };
})();
