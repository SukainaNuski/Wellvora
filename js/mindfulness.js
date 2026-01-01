let breathingActive = false;
let meditationInterval = null;
let meditationTimeRemaining = 300;
let meditationDuration = 300;
const activeSounds = {};
function startBreathingExercise() {
    if (breathingActive) return;
    breathingActive = true;
    const circle = document.getElementById('breathingCircle');
    const text = document.getElementById('breathingText');
    function runCycle() {
        if (!breathingActive) return;
        circle.classList.remove('hold', 'exhale');
        circle.classList.add('inhale');
        text.textContent = 'Breathe In...';
        setTimeout(function () {
            if (!breathingActive) return;
            circle.classList.remove('inhale', 'exhale');
            circle.classList.add('hold');
            text.textContent = 'Hold...';
            setTimeout(function () {
                if (!breathingActive) return;
                circle.classList.remove('inhale', 'hold');
                circle.classList.add('exhale');
                text.textContent = 'Breathe Out...';
                setTimeout(function () {
                    if (breathingActive) {
                        runCycle();
                    }
                }, 8000);
            }, 7000);
        }, 4000);
    }
    runCycle();
}
function stopBreathingExercise() {
    breathingActive = false;
    const circle = document.getElementById('breathingCircle');
    const text = document.getElementById('breathingText');
    circle.classList.remove('inhale', 'hold', 'exhale');
    text.textContent = 'Click to Start';
}
function setMeditationTime(minutes) {
    meditationDuration = minutes * 60;
    meditationTimeRemaining = meditationDuration;
    updateMeditationDisplay();
    const buttons = document.querySelectorAll('.preset-btn');
    buttons.forEach(function (btn) {
        btn.classList.remove('active');
        if (parseInt(btn.dataset.minutes) === minutes) {
            btn.classList.add('active');
        }
    });
}
function updateMeditationDisplay() {
    const minutes = Math.floor(meditationTimeRemaining / 60);
    const seconds = meditationTimeRemaining % 60;
    let minutesStr = minutes.toString();
    if (minutesStr.length === 1) {
        minutesStr = '0' + minutesStr;
    }
    let secondsStr = seconds.toString();
    if (secondsStr.length === 1) {
        secondsStr = '0' + secondsStr;
    }
    const display = minutesStr + ':' + secondsStr;
    document.getElementById('meditationTime').textContent = display;
}
function startMeditation() {
    if (meditationInterval) return;
    meditationInterval = setInterval(function () {
        if (meditationTimeRemaining > 0) {
            meditationTimeRemaining = meditationTimeRemaining - 1;
            updateMeditationDisplay();
        } else {
            completeMeditationSession();
        }
    }, 1000);
}
function pauseMeditation() {
    if (meditationInterval) {
        clearInterval(meditationInterval);
        meditationInterval = null;
    }
}
function resetMeditation() {
    pauseMeditation();
    meditationTimeRemaining = meditationDuration;
    updateMeditationDisplay();
}
function completeMeditationSession() {
    pauseMeditation();
    const sessionMinutes = Math.floor(meditationDuration / 60);
    updateMeditationStats(sessionMinutes);
    showNotification('Meditation session complete! ' + sessionMinutes + ' minutes', 'success');
    playCompletionSound();
    meditationTimeRemaining = meditationDuration;
    updateMeditationDisplay();
}
function updateMeditationStats(sessionMinutes) {
    let stats = getFromLocalStorage('meditation_stats', {
        totalSessions: 0,
        totalMinutes: 0,
        lastSessionDate: null,
        currentStreak: 0
    });
    stats.totalSessions = stats.totalSessions + 1;
    stats.totalMinutes = stats.totalMinutes + sessionMinutes;
    const today = new Date().toDateString();
    const lastDate = stats.lastSessionDate ? new Date(stats.lastSessionDate).toDateString() : null;
    if (lastDate === today) {
    } else if (isConsecutiveDay(lastDate, today)) {
        stats.currentStreak = stats.currentStreak + 1;
    } else {
        stats.currentStreak = 1;
    }
    stats.lastSessionDate = new Date().toISOString();
    saveToLocalStorage('meditation_stats', stats);
    displayMeditationStats();
}
function isConsecutiveDay(lastDate, today) {
    if (!lastDate) return false;
    const last = new Date(lastDate);
    const current = new Date(today);
    const diffTime = current - last;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 1;
}
function displayMeditationStats() {
    const stats = getFromLocalStorage('meditation_stats', {
        totalSessions: 0,
        totalMinutes: 0,
        currentStreak: 0
    });
    document.getElementById('totalSessions').textContent = stats.totalSessions;
    document.getElementById('totalMinutes').textContent = stats.totalMinutes;
    document.getElementById('currentStreak').textContent = stats.currentStreak;
}
function toggleSound(soundType, button) {
    if (activeSounds[soundType]) {
        activeSounds[soundType].audioContext.close();
        delete activeSounds[soundType];
        button.textContent = 'Play';
        button.classList.remove('playing');
    } else {
        activeSounds[soundType] = createAmbientSound(soundType);
        button.textContent = 'Stop';
        button.classList.add('playing');
    }
}
function createAmbientSound(type) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    if (type === 'rain') {
        return createRainSound(audioContext);
    } else if (type === 'ocean') {
        return createOceanSound(audioContext);
    } else if (type === 'forest') {
        return createForestSound(audioContext);
    } else if (type === 'fire') {
        return createFireSound(audioContext);
    }
}
function createRainSound(audioContext) {
    const bufferSize = 4096;
    const whiteNoise = audioContext.createScriptProcessor(bufferSize, 1, 1);
    whiteNoise.onaudioprocess = function (e) {
        const output = e.outputBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
    };
    const filter = audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1000;
    const gainNode = audioContext.createGain();
    gainNode.gain.value = 0.3;
    whiteNoise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);
    return { audioContext: audioContext, source: whiteNoise };
}
function createOceanSound(audioContext) {
    const bufferSize = 4096;
    const noise = audioContext.createScriptProcessor(bufferSize, 1, 1);
    noise.onaudioprocess = function (e) {
        const output = e.outputBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            output[i] = (lastOut + (0.02 * white)) / 1.02;
            lastOut = output[i];
            output[i] *= 3.5;
        }
    };
    let lastOut = 0;
    const filter = audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;
    const gainNode = audioContext.createGain();
    gainNode.gain.value = 0.2;
    const lfo = audioContext.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.1;
    const lfoGain = audioContext.createGain();
    lfoGain.gain.value = 300;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    noise.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioContext.destination);
    lfo.start();
    return { audioContext: audioContext, source: noise };
}
function createForestSound(audioContext) {
    const bufferSize = 4096;
    const wind = audioContext.createScriptProcessor(bufferSize, 1, 1);
    wind.onaudioprocess = function (e) {
        const output = e.outputBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
    };
    const windFilter = audioContext.createBiquadFilter();
    windFilter.type = 'lowpass';
    windFilter.frequency.value = 400;
    const windGain = audioContext.createGain();
    windGain.gain.value = 0.05;
    wind.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(audioContext.destination);
    const birdGain = audioContext.createGain();
    birdGain.gain.value = 0.1;
    birdGain.connect(audioContext.destination);
    let isPlaying = true;
    function playChirp() {
        if (audioContext.state === 'closed') return;
        const t = audioContext.currentTime;
        const oscillator = audioContext.createOscillator();
        const envelope = audioContext.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(1500 + Math.random() * 1000, t);
        oscillator.frequency.exponentialRampToValueAtTime(800 + Math.random() * 500, t + 0.1);
        envelope.gain.setValueAtTime(0, t);
        envelope.gain.linearRampToValueAtTime(0.1, t + 0.05);
        envelope.gain.exponentialRampToValueAtTime(0.01, t + 0.2);
        oscillator.connect(envelope);
        envelope.connect(birdGain);
        oscillator.start(t);
        oscillator.stop(t + 0.3);
        setTimeout(() => {
            if (audioContext.state === 'running') playChirp();
        }, 1000 + Math.random() * 3000);
    }
    playChirp();
    return { audioContext: audioContext, source: wind };
}
function createFireSound(audioContext) {
    const bufferSize = 2 * audioContext.sampleRate;
    const rumbleBuffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
    const rumbleData = rumbleBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        const val = (lastOut + (0.02 * white)) / 1.02;
        lastOut = val;
        rumbleData[i] = val * 3.5;
    }
    const rumbleSource = audioContext.createBufferSource();
    rumbleSource.buffer = rumbleBuffer;
    rumbleSource.loop = true;
    const rumbleFilter = audioContext.createBiquadFilter();
    rumbleFilter.type = 'lowpass';
    rumbleFilter.frequency.value = 150;
    const rumbleGain = audioContext.createGain();
    rumbleGain.gain.value = 2.0;
    rumbleSource.connect(rumbleFilter);
    rumbleFilter.connect(rumbleGain);
    rumbleGain.connect(audioContext.destination);
    rumbleSource.start();
    const crackleGain = audioContext.createGain();
    crackleGain.gain.value = 0.5;
    crackleGain.connect(audioContext.destination);
    function playCrack() {
        if (audioContext.state === 'closed') return;
        const t = audioContext.currentTime;
        const snapDur = 0.05;
        const snapBuf = audioContext.createBuffer(1, audioContext.sampleRate * snapDur, audioContext.sampleRate);
        const snapData = snapBuf.getChannelData(0);
        for (let i = 0; i < snapData.length; i++) snapData[i] = Math.random() * 2 - 1;
        const snapSrc = audioContext.createBufferSource();
        snapSrc.buffer = snapBuf;
        const snapFilter = audioContext.createBiquadFilter();
        snapFilter.type = 'bandpass';
        snapFilter.frequency.value = 2000 + Math.random() * 2000;
        const snapEnv = audioContext.createGain();
        snapEnv.gain.setValueAtTime(0, t);
        snapEnv.gain.linearRampToValueAtTime(0.8 + Math.random() * 0.5, t + 0.002);
        snapEnv.gain.exponentialRampToValueAtTime(0.01, t + 0.03);
        snapSrc.connect(snapFilter);
        snapFilter.connect(snapEnv);
        snapEnv.connect(crackleGain);
        snapSrc.start(t);
        snapSrc.stop(t + snapDur);
        const nextTime = Math.random() * 1500 + 200;
        setTimeout(() => {
            if (audioContext.state === 'running') playCrack();
        }, nextTime);
    }
    playCrack();
    setTimeout(() => { if (audioContext.state === 'running') playCrack(); }, 600);
    setTimeout(() => { if (audioContext.state === 'running') playCrack(); }, 1200);
    return { audioContext: audioContext, source: rumbleSource };
}
function playCompletionSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.frequency.value = 528;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 1);
}
document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('startBreathingBtn').addEventListener('click', startBreathingExercise);
    document.getElementById('stopBreathingBtn').addEventListener('click', stopBreathingExercise);
    document.getElementById('breathingCircle').addEventListener('click', function () {
        if (breathingActive) {
            stopBreathingExercise();
        } else {
            startBreathingExercise();
        }
    });
    const presetButtons = document.querySelectorAll('.preset-btn');
    presetButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const minutes = parseInt(btn.dataset.minutes);
            setMeditationTime(minutes);
        });
    });
    document.getElementById('startMeditationBtn').addEventListener('click', startMeditation);
    document.getElementById('pauseMeditationBtn').addEventListener('click', pauseMeditation);
    document.getElementById('resetMeditationBtn').addEventListener('click', resetMeditation);
    const soundButtons = document.querySelectorAll('.sound-toggle-btn');
    soundButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const soundType = btn.dataset.sound;
            toggleSound(soundType, btn);
        });
    });
    setMeditationTime(5);
    displayMeditationStats();
});

