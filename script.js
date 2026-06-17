/* ==========================================
   1. Vector Canvas Node Physics Core
   ========================================== */
const canvas = document.getElementById('quantumCore');
const ctx = canvas.getContext('2d');

const freqInput = document.getElementById('frequency');
const nodesInput = document.getElementById('nodes');
const freqVal = document.getElementById('freq-val');
const nodesVal = document.getElementById('nodes-val');
const statusText = document.getElementById('status-text');
const optimizeBtn = document.getElementById('optimize-btn');

// Render targets for crisp high-density screens
const width = canvas.width = 450;
const height = canvas.height = 320;

let particles = [];

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
    }

    update(speed) {
        this.x += this.vx * speed;
        this.y += this.vy * speed;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }
}

function initParticles() {
    particles = [];
    const count = parseInt(nodesInput.value);
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}

function drawVisualizer() {
    ctx.clearRect(0, 0, width, height);
    
    const frequency = parseFloat(freqInput.value);
    const speedMultiplier = frequency * 0.45;

    // Compute distance paths between neighbor nodes
    ctx.strokeStyle = 'rgba(0, 242, 254, 0.12)';
    ctx.lineWidth = 1;
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
            if (dist < 95) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }

    // Draw individual nodes
    particles.forEach(p => {
        p.update(speedMultiplier);
        ctx.fillStyle = frequency > 8 ? '#ff007f' : '#00F2FE';
        ctx.shadowBlur = frequency > 8 ? 8 : 2;
        ctx.shadowColor = frequency > 8 ? '#ff007f' : '#00F2FE';
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, frequency > 8 ? 4.5 : 3, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.shadowBlur = 0; // Clear shadow cache for draw loops

    requestAnimationFrame(drawVisualizer);
}

// Connect control updates
freqInput.addEventListener('input', (e) => {
    const freq = parseFloat(e.target.value);
    freqVal.textContent = freq.toFixed(1);
    if(freq > 8) {
        statusText.textContent = "OVERCLOCKED SIGNAL";
        statusText.style.color = "var(--accent-pink)";
        statusText.style.textShadow = "var(--glow-pink)";
    } else {
        statusText.textContent = "STABLE CONFIG";
        statusText.style.color = "var(--accent-cyan)";
        statusText.style.textShadow = "var(--glow-cyan)";
    }
});

nodesInput.addEventListener('input', (e) => {
    nodesVal.textContent = e.target.value;
    initParticles();
});

optimizeBtn.addEventListener('click', () => {
    optimizeBtn.textContent = "OPTIMIZING SYSTEM MODULE...";
    optimizeBtn.style.filter = "hue-rotate(90deg)";
    setTimeout(() => {
        optimizeBtn.textContent = "ALIGNED CONFIGURATION LOCK!";
        setTimeout(() => {
            optimizeBtn.textContent = "Optimize System State";
            optimizeBtn.style.filter = "none";
        }, 1500);
    }, 1200);
});

// Initialize Vector Space
initParticles();
drawVisualizer();


/* ==========================================
   2. SPA Transition Control Core
   ========================================== */
const landingView = document.getElementById('landing-view');
const loaderView = document.getElementById('loader-view');
const dashboardView = document.getElementById('dashboard-view');
const loadingEmailDisplay = document.getElementById('loading-email-display');
const operatorId = document.getElementById('operator-id');

function handleRegistration(event) {
    event.preventDefault();
    const emailInput = document.getElementById('user-email').value;
    
    if (!emailInput) return;

    // Generate clean name string directly from email input
    const emailPrefix = emailInput.substring(0, emailInput.indexOf('@')) || "Node-Alpha";
    const processedName = emailPrefix.charAt(0).toUpperCase() + emailPrefix.slice(1);

    // Hide Landing, trigger loader sequence
    landingView.classList.add('hidden');
    loaderView.classList.remove('hidden');
    loadingEmailDisplay.textContent = emailInput;

    // Simulation load cycle (Sci-Fi transition experience)
    setTimeout(() => {
        loaderView.classList.add('hidden');
        dashboardView.classList.remove('hidden');
        operatorId.textContent = processedName;
    }, 2500);
}

function logout() {
    // Kill sounds
    if (isSynthesizerActive) {
        toggleAuditoryShield();
    }
    // Transition view
    dashboardView.classList.add('hidden');
    landingView.classList.remove('hidden');
    document.getElementById('neural-signup-form').reset();
    
    // Clean up AI states
    document.getElementById('ai-task-result').classList.add('hidden');
    document.getElementById('ai-coach-result').classList.add('hidden');
    document.getElementById('coach-input').value = '';
}


/* ==========================================
   3. Web Audio Synthesizer (Binaural Beats)
   ========================================== */
let audioCtx = null;
let leftOscillator = null;
let rightOscillator = null;
let pannerLeft = null;
let pannerRight = null;
let isSynthesizerActive = false;

const playBtn = document.getElementById('synth-play-btn');
const waveContainer = document.getElementById('visual-wave');
const statusBadge = document.getElementById('binaural-status-badge');

function toggleAuditoryShield() {
    if (!isSynthesizerActive) {
        // Initialize context on user click trigger (required by browser policies)
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }

        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        // OSC 1: Left ear tone (140 Hz)
        leftOscillator = audioCtx.createOscillator();
        leftOscillator.type = 'sine';
        leftOscillator.frequency.setValueAtTime(140, audioCtx.currentTime);

        // OSC 2: Right ear tone (144 Hz) -> Creates a 4Hz brain entrainment theta beat
        rightOscillator = audioCtx.createOscillator();
        rightOscillator.type = 'sine';
        rightOscillator.frequency.setValueAtTime(144, audioCtx.currentTime);

        // Stereo Panners to route offsets to correct ears
        pannerLeft = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null;
        pannerRight = audioCtx.createStereoPanner ? audioCtx.createStereoPanner() : null;

        // Simple Volume Gain Node
        const masterGain = audioCtx.createGain();
        masterGain.gain.setValueAtTime(0.08, audioCtx.currentTime); // Soft background level

        if (pannerLeft && pannerRight) {
            pannerLeft.pan.setValueAtTime(-1, audioCtx.currentTime);
            pannerRight.pan.setValueAtTime(1, audioCtx.currentTime);

            leftOscillator.connect(pannerLeft).connect(masterGain);
            rightOscillator.connect(pannerRight).connect(masterGain);
        } else {
            // Fallback if Panner is not supported on archaic browsers
            leftOscillator.connect(masterGain);
            rightOscillator.connect(masterGain);
        }

        masterGain.connect(audioCtx.destination);

        // Start Synthesis engines
        leftOscillator.start(0);
        rightOscillator.start(0);

        // UI adjustments
        isSynthesizerActive = true;
        playBtn.textContent = "Mute Auditory Focus Shield";
        playBtn.classList.add('active');
        waveContainer.classList.add('playing');
        statusBadge.textContent = "BINAURAL ISOLATION: ACTIVE SHIELD";
        statusBadge.style.borderColor = "var(--accent-pink)";
        statusBadge.style.color = "var(--accent-pink)";
        statusBadge.style.boxShadow = "var(--glow-pink)";

    } else {
        // Terminate sound generators
        if (leftOscillator) {
            leftOscillator.stop();
            leftOscillator.disconnect();
        }
        if (rightOscillator) {
            rightOscillator.stop();
            rightOscillator.disconnect();
        }

        isSynthesizerActive = false;
        playBtn.textContent = "Activate Deep Work Carrier Waves";
        playBtn.classList.remove('active');
        waveContainer.classList.remove('playing');
        statusBadge.textContent = "BINAURAL ISOLATION: SHIELD INACTIVE";
        statusBadge.style.borderColor = "var(--accent-cyan)";
        statusBadge.style.color = "var(--accent-cyan)";
        statusBadge.style.boxShadow = "var(--glow-cyan)";
    }
}


/* ==========================================
   4. Focus Prioritization Task Engine
   ========================================== */
const taskInput = document.getElementById('task-title');
const taskList = document.getElementById('active-task-list');
const emptyState = document.getElementById('empty-state');
const taskCountEl = document.getElementById('task-count');

let tasks = [
    { id: 101, title: "Optimize quantum storage latency buffers" },
    { id: 102, title: "Tune neuro-feedback oscillator profiles" },
    { id: 103, title: "Refactor cognitive telemetry logging endpoints" }
];

function renderTasks() {
    taskList.innerHTML = '';
    
    if (tasks.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = 'task-item';
            
            li.innerHTML = `
                <div class="task-details">
                    <span class="name">${escapeHTML(task.title)}</span>
                    <span class="badge">Node Weight Rank: #${index + 1}</span>
                </div>
                <button class="btn-complete" onclick="removeTask(${task.id})" title="Purge Priority">✔</button>
            `;
            taskList.appendChild(li);
        });
    }
    taskCountEl.textContent = tasks.length;
}

function addTask() {
    const titleValue = taskInput.value.trim();
    if (!titleValue) return;

    const newTask = {
        id: Date.now(),
        title: titleValue
    };

    tasks.push(newTask);
    taskInput.value = '';
    renderTasks();
}

function removeTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

// Safety utility to prevent layout breaks on raw code inputs
function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}

// Initialize Seeding Tasks
renderTasks();


/* ==========================================
   5. Gemini LLM Integration Engine
   ========================================== */
const apiKey = ""; // Set dynamically by the runtime environment

// Overlay controls for custom error reporting (no alert rules)
function showCustomAlert(title, message) {
    document.getElementById('alert-title').textContent = title;
    document.getElementById('alert-message').textContent = message;
    document.getElementById('custom-alert-overlay').classList.remove('hidden');
}

function closeCustomAlert() {
    document.getElementById('custom-alert-overlay').classList.add('hidden');
}

// Core Gemini API call handling with exponential backoff
async function queryGeminiAPI(prompt, systemInstruction = "") {
    const model = "gemini-2.5-flash-preview-09-2025";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    
    const payload = {
        contents: [{ parts: [{ text: prompt }] }]
    };
    if (systemInstruction) {
        payload.systemInstruction = { parts: [{ text: systemInstruction }] };
    }

    let delay = 1000;
    // Up to 5 retries with exponential backoff: 1s, 2s, 4s, 8s, 16s
    for (let attempt = 0; attempt < 5; attempt++) {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error status: ${response.status}`);
            }
            
            const result = await response.json();
            const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
            if (text) {
                return text;
            }
            throw new Error("Invalid response format received from LLM gateway.");
        } catch (error) {
            if (attempt === 4) {
                throw error;
            }
            await new Promise(resolve => setTimeout(resolve, delay));
            delay *= 2;
        }
    }
}

// Rich markdown parser rendering output to standard styling
function formatMarkdown(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code style="background: rgba(0,0,0,0.4); padding: 2px 4px; border-radius: 4px; color: var(--accent-cyan); font-family: monospace;">$1</code>')
        .replace(/\n/g, '<br>');
}

// Feature A: LLM-powered Micro-Prioritizer
async function optimizePrioritiesWithAI() {
    const loadIndicator = document.getElementById('ai-task-loading');
    const resultPanel = document.getElementById('ai-task-result');
    const resultContent = document.getElementById('ai-task-content');

    loadIndicator.classList.remove('hidden');
    resultPanel.classList.add('hidden');

    let prompt = "";
    if (tasks.length === 0) {
        prompt = "The operator currently has no tasks inside the Matrix queue. Act as the Chronos AI Scheduling Core. Generate 3 futuristic, high-value tasks related to a software engineer / designer aligning quantum cloud networks or cyber core setups. Break them down each with 2 actionable high-focus micro-steps and estimated focus time blocks.";
    } else {
        const taskTitles = tasks.map((t, idx) => `[Task ${idx+1}] ${t.title}`).join(", ");
        prompt = `Act as the Chronos AI Scheduling Core. Analyze these raw human focus objectives: ${taskTitles}. Re-order them based on cognitive performance value, estimate a required focus time block for each, and map out 2 optimized micro-steps for each task to lower work friction. Make your layout look clean and highly scientific.`;
    }

    const systemPrompt = "You are Chronos AI Scheduling Core, a futuristic time-optimization ecosystem modeled around cybernetic efficiency, peak productivity flow states, and atomic micro-steps. You speak in a highly sophisticated, clean, technical science tone.";

    try {
        const result = await queryGeminiAPI(prompt, systemPrompt);
        resultContent.innerHTML = formatMarkdown(result);
        resultPanel.classList.remove('hidden');
    } catch (err) {
        showCustomAlert("SYNC ERROR", "Could not synchronize with Gemini. Please verify connection credentials.");
        resultContent.innerHTML = `<span style="color: var(--accent-pink); font-family: monospace;">[CRITICAL ERROR] NEURAL SYNC LINK FAILED. Retries exceeded. Trace: ${err.message}</span>`;
        resultPanel.classList.remove('hidden');
    } finally {
        loadIndicator.classList.add('hidden');
    }
}

// Feature B: LLM-powered Cognitive Alignment Coach
async function consultCoachAI() {
    const inputVal = document.getElementById('coach-input').value.trim();
    const loadIndicator = document.getElementById('ai-coach-loading');
    const resultPanel = document.getElementById('ai-coach-result');
    const resultContent = document.getElementById('ai-coach-content');

    if (!inputVal) {
        showCustomAlert("INPUT SPECIFICATION REQUIRED", "Please specify a mental block or operational friction state in the text terminal.");
        return;
    }

    loadIndicator.classList.remove('hidden');
    resultPanel.classList.add('hidden');

    const prompt = `The human operator is facing this productivity obstacle/mindstate bottleneck: "${inputVal}". Act as the Chronos AI Cognitive Alignment Engine. Formulate a personalized, 3-step high-focus tactical intervention module to clear this mental friction. Use cutting-edge focus techniques (like timeboxing, mental context isolation, sensory calibration). Keep the response under 150 words, clean, and highly action-oriented.`;
    
    const systemPrompt = "You are the Chronos AI Cognitive Alignment Engine. You diagnose cognitive fatigue, writer's block, multi-tasking overwhelm, and context-switching bottlenecks using advanced neuroscience hacks mixed with futuristic cyberpunk aesthetics. Speak cleanly, elegantly, and authoritatively.";

    try {
        const result = await queryGeminiAPI(prompt, systemPrompt);
        resultContent.innerHTML = formatMarkdown(result);
        resultPanel.classList.remove('hidden');
        
        // Upgrade dashboard badge with custom indicator
        const statusBadge = document.getElementById('binaural-status-badge');
        statusBadge.textContent = "COGNITIVE RESTORATION ACTIVE";
        statusBadge.style.color = "var(--accent-purple)";
        statusBadge.style.borderColor = "var(--accent-purple)";
        statusBadge.style.boxShadow = "0 0 15px rgba(157, 78, 221, 0.4)";
    } catch (err) {
        showCustomAlert("SYNC ERROR", "Uplink parameters rejected by Cognitive Alignment Server. Trace logged.");
        resultContent.innerHTML = `<span style="color: var(--accent-pink); font-family: monospace;">[CRITICAL ERROR] NEURAL INTERVENE PORT FAILURE. Trace: ${err.message}</span>`;
        resultPanel.classList.remove('hidden');
    } finally {
        loadIndicator.classList.add('hidden');
    }
}