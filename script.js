// Data
let tasks = JSON.parse(localStorage.getItem('lifeflow_tasks')) || [];
let habits = JSON.parse(localStorage.getItem('lifeflow_habits')) || [
    { id: 1, name: "Minum 8 gelas air", streak: 7, doneToday: false },
    { id: 2, name: "Olahraga 30 menit", streak: 3, doneToday: true }
];

const quotes = [
    { text: "Kesuksesan adalah hasil dari kebiasaan kecil yang diulang setiap hari.", author: "James Clear" },
    { text: "Mulai saja. Motivasi akan datang setelah kamu bergerak.", author: "Newton" },
    { text: "Waktu yang paling berharga adalah waktu yang kamu gunakan untuk dirimu sendiri.", author: "Anonim" },
    { text: "Hidup adalah perjalanan, bukan tujuan akhir.", author: "Ralph Waldo Emerson" }
];

// Dark Mode
function toggleDarkMode() {
    document.documentElement.classList.toggle('dark');
    const icon = document.getElementById('theme-icon');
    if (document.documentElement.classList.contains('dark')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        localStorage.theme = 'dark';
    } else {
        icon.classList.add('fa-moon');
        icon.classList.remove('fa-sun');
        localStorage.theme = 'light';
    }
}

// Date & Greeting
function updateDate() {
    const dateEl = document.getElementById('current-date');
    const greetingEl = document.getElementById('greeting');
    const now = new Date();
    
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    dateEl.textContent = now.toLocaleDateString('id-ID', options);
    
    const hour = now.getHours();
    let greeting = "Selamat pagi";
    if (hour >= 12 && hour < 15) greeting = "Selamat siang";
    else if (hour >= 15 && hour < 18) greeting = "Selamat sore";
    else if (hour >= 18) greeting = "Selamat malam";
    
    greetingEl.textContent = greeting + ", HENRIKUS 👋";
}

// Quote
function showRandomQuote() {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('quote').textContent = `"${random.text}"`;
    document.getElementById('quote-author').textContent = `- ${random.author}`;
}

// Tasks
function renderTasks() {
    const container = document.getElementById('task-list');
    container.innerHTML = '';
    
    if (tasks.length === 0) {
        container.innerHTML = `<div class="text-center py-12 text-gray-400"><i class="fas fa-clipboard-list text-4xl mb-3"></i><p>Belum ada tugas hari ini</p></div>`;
        updateTaskCount();
        return;
    }
    
    tasks.forEach((task, index) => {
        const div = document.createElement('div');
        div.className = `flex items-center gap-4 bg-white dark:bg-gray-800 p-4 rounded-2xl group ${task.done ? 'task-complete' : ''}`;
        div.innerHTML = `
            <input type="checkbox" ${task.done ? 'checked' : ''} onchange="toggleTaskComplete(${index})" class="w-6 h-6 accent-indigo-600 rounded-xl cursor-pointer">
            <div class="flex-1">
                <p class="${task.done ? 'line-through' : ''}">${task.text}</p>
                <div class="flex gap-3 text-xs mt-1">
                    <span class="px-3 py-1 rounded-full ${task.priority === 'high' ? 'bg-red-100 text-red-700' : task.priority === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}">
                        ${task.priority}
                    </span>
                    ${task.time ? `<span class="text-gray-500">${task.time}</span>` : ''}
                </div>
            </div>
            <button onclick="deleteTask(${index})" class="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600">
                <i class="fas fa-trash"></i>
            </button>
        `;
        container.appendChild(div);
    });
    updateTaskCount();
}

function addNewTask() {
    document.getElementById('task-modal').classList.remove('hidden');
    document.getElementById('task-input').focus();
}

function hideTaskModal() {
    document.getElementById('task-modal').classList.add('hidden');
}

function saveTask() {
    const text = document.getElementById('task-input').value.trim();
    if (!text) return;
    
    tasks.unshift({
        text: text,
        priority: document.getElementById('task-priority').value,
        time: document.getElementById('task-time').value,
        done: false
    });
    
    localStorage.setItem('lifeflow_tasks', JSON.stringify(tasks));
    renderTasks();
    hideTaskModal();
    document.getElementById('task-input').value = '';
}

function toggleTaskComplete(index) {
    tasks[index].done = !tasks[index].done;
    localStorage.setItem('lifeflow_tasks', JSON.stringify(tasks));
    renderTasks();
}

function deleteTask(index) {
    if (confirm('Hapus tugas ini?')) {
        tasks.splice(index, 1);
        localStorage.setItem('lifeflow_tasks', JSON.stringify(tasks));
        renderTasks();
    }
}

function updateTaskCount() {
    const completed = tasks.filter(t => t.done).length;
    document.getElementById('task-count').textContent = completed;
}

// Habits
function renderHabits() {
    const container = document.getElementById('habit-list');
    container.innerHTML = '';
    
    habits.forEach((habit, i) => {
        const div = document.createElement('div');
        div.className = `flex items-center justify-between bg-white dark:bg-gray-800 px-5 py-4 rounded-2xl ${habit.doneToday ? 'ring-2 ring-emerald-400' : ''}`;
        div.innerHTML = `
            <div class="flex items-center gap-3">
                <button onclick="toggleHabit(${i})" class="w-7 h-7 rounded-xl flex items-center justify-center border ${habit.doneToday ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-gray-300 dark:border-gray-600'}">
                    ${habit.doneToday ? '✓' : ''}
                </button>
                <div>
                    <p class="font-medium">${habit.name}</p>
                    <p class="text-xs text-emerald-600">${habit.streak} hari streak 🔥</p>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
    document.getElementById('habit-count').textContent = habits.filter(h => h.doneToday).length;
}

function toggleHabit(index) {
    habits[index].doneToday = !habits[index].doneToday;
    if (habits[index].doneToday) habits[index].streak++;
    else if (habits[index].streak > 0) habits[index].streak--;
    
    localStorage.setItem('lifeflow_habits', JSON.stringify(habits));
    renderHabits();
}

function addNewHabit() {
    const name = prompt("Masukkan nama kebiasaan baru:");
    if (name && name.trim()) {
        habits.push({ id: Date.now(), name: name.trim(), streak: 0, doneToday: false });
        localStorage.setItem('lifeflow_habits', JSON.stringify(habits));
        renderHabits();
    }
}

// Pomodoro
let pomodoroInterval = null;
let pomoTimeLeft = 25 * 60;
let isRunning = false;
let isBreak = false;

function showPomodoroModal() {
    document.getElementById('pomodoro-modal').classList.remove('hidden');
    updatePomoDisplay();
}

function hidePomodoroModal() {
    document.getElementById('pomodoro-modal').classList.add('hidden');
}

function setPomoTime(minutes) {
    clearInterval(pomodoroInterval);
    pomoTimeLeft = minutes * 60;
    isRunning = false;
    isBreak = minutes !== 25;
    document.getElementById('pomo-status').textContent = isBreak ? "Waktu Istirahat" : "Waktu Fokus";
    updatePomoDisplay();
}

function updatePomoDisplay() {
    const min = Math.floor(pomoTimeLeft / 60);
    const sec = pomoTimeLeft % 60;
    document.getElementById('pomo-display').textContent = `${min.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}`;
}

function togglePomodoro() {
    const btn = document.getElementById('pomo-btn');
    if (isRunning) {
        clearInterval(pomodoroInterval);
        btn.textContent = "LANJUTKAN";
        isRunning = false;
    } else {
        pomodoroInterval = setInterval(() => {
            pomoTimeLeft--;
            updatePomoDisplay();
            if (pomoTimeLeft <= 0) {
                clearInterval(pomodoroInterval);
                alert(isBreak ? "Waktunya kembali fokus!" : "Waktu istirahat! Kerja bagus!");
                isRunning = false;
            }
        }, 1000);
        btn.textContent = "PAUSE";
        isRunning = true;
    }
}

function resetPomodoro() {
    clearInterval(pomodoroInterval);
    pomoTimeLeft = 25 * 60;
    isRunning = false;
    isBreak = false;
    document.getElementById('pomo-status').textContent = "Waktu Fokus";
    document.getElementById('pomo-btn').textContent = "MULAI";
    updatePomoDisplay();
}

function startQuickPomodoro() {
    hidePomodoroModal();
    setTimeout(() => {
        showPomodoroModal();
        setTimeout(() => {
            if (!isRunning) togglePomodoro();
        }, 600);
    }, 300);
}

// Save Note
function saveNote() {
    const note = document.getElementById('quick-note').value.trim();
    if (!note) return;
    
    let notes = JSON.parse(localStorage.getItem('lifeflow_notes')) || [];
    notes.unshift({ text: note, time: new Date().toLocaleTimeString('id-ID', {hour:'2-digit', minute:'2-digit'}) });
    localStorage.setItem('lifeflow_notes', JSON.stringify(notes.slice(0, 10)));
    
    alert("✅ Catatan berhasil disimpan!");
    document.getElementById('quick-note').value = '';
}

// Initialize App
function initializeApp() {
    // Dark mode
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        document.getElementById('theme-icon').classList.remove('fa-moon');
        document.getElementById('theme-icon').classList.add('fa-sun');
    }
    
    updateDate();
    showRandomQuote();
    renderTasks();
    renderHabits();
    
    console.log('%cLifeFlow berhasil dimuat! 🌟', 'color:#6366f1; font-weight:bold;');
}

window.onload = initializeApp;