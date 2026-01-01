
const exercisesDatabase = {
    arms: {
        none: [
            { name: "Push-ups", sets: 3, reps: "12-15", duration: 45, description: "Classic bodyweight exercise for chest, shoulders, and triceps." },
            { name: "Diamond Push-ups", sets: 3, reps: "10-12", duration: 40, description: "Targets triceps more intensely than regular push-ups." },
            { name: "Tricep Dips", sets: 3, reps: "12-15", duration: 45, description: "Use a chair or bench to work your triceps." },
            { name: "Plank to Down Dog", sets: 3, reps: "10", duration: 50, description: "Dynamic movement engaging arms and shoulders." }
        ],
        dumbbells: [
            { name: "Bicep Curls", sets: 3, reps: "12-15", duration: 45, description: "Isolate and build your biceps with controlled movements." },
            { name: "Hammer Curls", sets: 3, reps: "12-15", duration: 45, description: "Targets biceps and forearms with neutral grip." },
            { name: "Overhead Tricep Extension", sets: 3, reps: "12-15", duration: 45, description: "Effective tricep builder using dumbbells overhead." },
            { name: "Shoulder Press", sets: 3, reps: "10-12", duration: 50, description: "Build strong shoulders with overhead pressing." }
        ]
    },
    legs: {
        none: [
            { name: "Bodyweight Squats", sets: 3, reps: "15-20", duration: 50, description: "Fundamental lower body exercise for quads and glutes." },
            { name: "Lunges", sets: 3, reps: "12 each leg", duration: 60, description: "Unilateral leg exercise for balance and strength." },
            { name: "Glute Bridges", sets: 3, reps: "15-20", duration: 45, description: "Activate and strengthen your glutes and hamstrings." },
            { name: "Calf Raises", sets: 3, reps: "20-25", duration: 40, description: "Build strong calves with this simple movement." }
        ],
        dumbbells: [
            { name: "Goblet Squats", sets: 3, reps: "12-15", duration: 50, description: "Hold dumbbell at chest for added resistance." },
            { name: "Romanian Deadlifts", sets: 3, reps: "12-15", duration: 55, description: "Target hamstrings and glutes with hip hinge movement." },
            { name: "Bulgarian Split Squats", sets: 3, reps: "10 each leg", duration: 60, description: "Challenging single-leg squat variation." },
            { name: "Dumbbell Step-ups", sets: 3, reps: "12 each leg", duration: 60, description: "Functional exercise for leg strength and power." }
        ]
    },
    chest: {
        none: [
            { name: "Standard Push-ups", sets: 3, reps: "12-15", duration: 45, description: "Classic chest builder using bodyweight." },
            { name: "Wide Push-ups", sets: 3, reps: "10-12", duration: 45, description: "Wider hand placement targets outer chest." },
            { name: "Decline Push-ups", sets: 3, reps: "10-12", duration: 50, description: "Feet elevated to emphasize upper chest." },
            { name: "Chest Dips", sets: 3, reps: "8-12", duration: 45, description: "Advanced bodyweight chest exercise." }
        ],
        dumbbells: [
            { name: "Dumbbell Chest Press", sets: 3, reps: "12-15", duration: 50, description: "Lying press movement for overall chest development." },
            { name: "Dumbbell Flyes", sets: 3, reps: "12-15", duration: 50, description: "Isolation exercise for chest stretch and contraction." },
            { name: "Incline Dumbbell Press", sets: 3, reps: "10-12", duration: 50, description: "Target upper chest with inclined angle." },
            { name: "Dumbbell Pullovers", sets: 3, reps: "12-15", duration: 45, description: "Works chest and lats with overhead movement." }
        ]
    },
    back: {
        none: [
            { name: "Superman", sets: 3, reps: "15-20", duration: 45, description: "Strengthen lower back and posterior chain." },
            { name: "Reverse Snow Angels", sets: 3, reps: "12-15", duration: 45, description: "Lying face down, move arms in snow angel pattern." },
            { name: "Prone Y-T-W", sets: 3, reps: "10 each", duration: 60, description: "Shoulder and upper back activation sequence." },
            { name: "Bird Dogs", sets: 3, reps: "12 each side", duration: 50, description: "Core and back stability exercise." }
        ],
        dumbbells: [
            { name: "Bent Over Rows", sets: 3, reps: "12-15", duration: 50, description: "Fundamental back exercise for thickness and strength." },
            { name: "Single Arm Rows", sets: 3, reps: "12 each arm", duration: 60, description: "Unilateral rowing for balanced back development." },
            { name: "Reverse Flyes", sets: 3, reps: "12-15", duration: 45, description: "Target rear deltoids and upper back." },
            { name: "Dumbbell Deadlifts", sets: 3, reps: "12-15", duration: 55, description: "Full posterior chain exercise." }
        ]
    },
    core: {
        none: [
            { name: "Plank", sets: 3, reps: "30-60 sec", duration: 60, description: "Isometric core strengthener for overall stability." },
            { name: "Bicycle Crunches", sets: 3, reps: "20-25", duration: 50, description: "Dynamic ab exercise targeting obliques." },
            { name: "Mountain Climbers", sets: 3, reps: "20-30", duration: 45, description: "Cardio and core combination exercise." },
            { name: "Russian Twists", sets: 3, reps: "20-30", duration: 45, description: "Rotational core exercise for obliques." }
        ],
        dumbbells: [
            { name: "Weighted Russian Twists", sets: 3, reps: "20-30", duration: 50, description: "Add dumbbell for increased resistance." },
            { name: "Dumbbell Side Bends", sets: 3, reps: "15 each side", duration: 45, description: "Target obliques with lateral flexion." },
            { name: "Weighted Sit-ups", sets: 3, reps: "15-20", duration: 45, description: "Hold dumbbell at chest for added challenge." },
            { name: "Dumbbell Woodchoppers", sets: 3, reps: "12 each side", duration: 50, description: "Diagonal core rotation exercise." }
        ]
    },
    fullbody: {
        none: [
            { name: "Burpees", sets: 3, reps: "10-15", duration: 60, description: "Full body cardio and strength exercise." },
            { name: "Jump Squats", sets: 3, reps: "12-15", duration: 50, description: "Explosive lower body power movement." },
            { name: "Inchworms", sets: 3, reps: "10-12", duration: 50, description: "Dynamic full body stretch and strengthener." },
            { name: "High Knees", sets: 3, reps: "30 sec", duration: 30, description: "Cardio exercise engaging entire body." }
        ],
        dumbbells: [
            { name: "Dumbbell Thrusters", sets: 3, reps: "12-15", duration: 60, description: "Squat to overhead press combination." },
            { name: "Dumbbell Clean and Press", sets: 3, reps: "10-12", duration: 60, description: "Power movement from floor to overhead." },
            { name: "Renegade Rows", sets: 3, reps: "10 each arm", duration: 60, description: "Plank position rowing for core and back." },
            { name: "Dumbbell Squat to Curl to Press", sets: 3, reps: "10-12", duration: 70, description: "Complex movement hitting multiple muscle groups." }
        ]
    }
};
let timerInterval = null;
let timeRemaining = 0;
let isPaused = false;
function generateWorkout(bodyParts, equipment) {
    const workout = [];
    bodyParts.forEach(part => {
        const availableExercises = [];
        equipment.forEach(equip => {
            if (exercisesDatabase[part] && exercisesDatabase[part][equip]) {
                availableExercises.push(...exercisesDatabase[part][equip]);
            }
        });
        if (availableExercises.length === 0 && exercisesDatabase[part] && exercisesDatabase[part].none) {
            availableExercises.push(...exercisesDatabase[part].none);
        }
        const numExercises = Math.min(3, availableExercises.length);
        const shuffled = availableExercises.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, numExercises);
        selected.forEach(exercise => {
            workout.push({
                ...exercise,
                bodyPart: part
            });
        });
    });
    return workout;
}
function displayWorkout(workout) {
    const container = document.getElementById('workoutExercises');
    if (workout.length === 0) {
        container.innerHTML = '<p>No exercises found. Please select at least one body part.</p>';
        return;
    }
    container.innerHTML = workout.map((exercise, index) => `
    <div class="exercise-card fade-in">
      <div class="exercise-header">
        <h3 class="exercise-name">${index + 1}. ${exercise.name}</h3>
        <span class="exercise-badge">${exercise.bodyPart}</span>
      </div>
      <div class="exercise-details">
        <span class="exercise-detail">${exercise.sets} sets</span>
        <span class="exercise-detail">${exercise.reps} reps</span>
        <span class="exercise-detail">${exercise.duration}s rest</span>
      </div>
      <p class="exercise-description">${exercise.description}</p>
      <button class="start-timer-btn" onclick="openTimer('${exercise.name}', ${exercise.duration})">
        Start Timer
      </button>
    </div>
  `).join('');
    const planSection = document.getElementById('workoutPlan');
    planSection.classList.remove('hidden');
    planSection.classList.add('slide-up');
    setTimeout(() => {
        planSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
}
function handleWorkoutFormSubmit(e) {
    e.preventDefault();
    const bodyPartCheckboxes = document.querySelectorAll('input[name="bodyPart"]:checked');
    const bodyParts = Array.from(bodyPartCheckboxes).map(cb => cb.value);
    const equipmentCheckboxes = document.querySelectorAll('input[name="equipment"]:checked');
    const equipment = Array.from(equipmentCheckboxes).map(cb => cb.value);
    if (bodyParts.length === 0) {
        showNotification('Please select at least one body part', 'error');
        return;
    }
    const workout = generateWorkout(bodyParts, equipment);
    displayWorkout(workout);
    showNotification('Workout generated!', 'success');
}
function openTimer(exerciseName, duration) {
    document.getElementById('timerExerciseName').textContent = exerciseName;
    timeRemaining = duration;
    updateTimerDisplay();
    const modal = document.getElementById('timerModal');
    modal.classList.add('active');
    stopTimer();
    isPaused = false;
}
function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    document.getElementById('timerDisplay').textContent = display;
}
function startTimer() {
    if (timerInterval) return;
    const animation = document.getElementById('timerAnimation');
    animation.classList.add('active');
    timerInterval = setInterval(() => {
        if (timeRemaining > 0) {
            timeRemaining--;
            updateTimerDisplay();
        } else {
            stopTimer();
            playTimerSound();
            showNotification('Exercise complete! Great job!', 'success');
            animation.classList.remove('active');
        }
    }, 1000);
}
function pauseTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        const animation = document.getElementById('timerAnimation');
        animation.classList.remove('active');
    }
}
function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}
function resetTimer() {
    stopTimer();
    const exerciseName = document.getElementById('timerExerciseName').textContent;
    timeRemaining = 45;
    updateTimerDisplay();
    const animation = document.getElementById('timerAnimation');
    animation.classList.remove('active');
}
function closeTimerModal() {
    stopTimer();
    const modal = document.getElementById('timerModal');
    modal.classList.remove('active');
}
function playTimerSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('workoutForm');
    form.addEventListener('submit', handleWorkoutFormSubmit);
    const generateNewBtn = document.getElementById('generateNewBtn');
    generateNewBtn.addEventListener('click', () => {
        document.getElementById('workoutPlan').classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.getElementById('startTimerBtn').addEventListener('click', startTimer);
    document.getElementById('pauseTimerBtn').addEventListener('click', pauseTimer);
    document.getElementById('resetTimerBtn').addEventListener('click', resetTimer);
    document.getElementById('closeTimer').addEventListener('click', closeTimerModal);
    const timerModal = document.getElementById('timerModal');
    timerModal.addEventListener('click', (e) => {
        if (e.target === timerModal) {
            closeTimerModal();
        }
    });
});

