/* ========================================
   ScholarSync - Modular UI Interactions
   ======================================== */

// ========================================
// Theme Toggle
// ========================================
function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    const icon = document.getElementById('theme-icon');
    
    if (icon) {
        icon.style.transform = 'rotate(360deg)';
        icon.style.opacity = '0';
        
        setTimeout(() => {
            icon.textContent = next === 'dark' ? '☀️' : '🌙';
            icon.style.transform = 'rotate(0deg)';
            icon.style.opacity = '1';
        }, 150);
    }
    
    html.setAttribute('data-theme', next);
}

// ========================================
// Mobile Sidebar
// ========================================
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    
    if (sidebar && overlay) {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('open');
    }
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    
    if (sidebar && overlay) {
        sidebar.classList.remove('open');
        overlay.classList.remove('open');
    }
}

// ========================================
// Pomodoro Timer
// ========================================
let pomoInterval = null;
let pomoSeconds = 1500;
const POMODORO_DURATION = 1500;

function startPomodoro() {
    if (pomoInterval) return;
    
    const widget = document.getElementById('pomodoro-widget');
    if (widget) widget.classList.add('running');
    
    pomoInterval = setInterval(() => {
        pomoSeconds--;
        updatePomodoroDisplay();
        
        if (pomoSeconds <= 0) {
            clearInterval(pomoInterval);
            pomoInterval = null;
            pomoSeconds = POMODORO_DURATION;
            if (widget) widget.classList.remove('running');
            updatePomodoroDisplay();
        }
    }, 1000);
}

function updatePomodoroDisplay() {
    const display = document.getElementById('pomodoro-display');
    if (display) {
        const min = Math.floor(pomoSeconds / 60);
        const sec = pomoSeconds % 60;
        display.textContent = `${min}:${sec < 10 ? '0' : ''}${sec}`;
    }
}

// ========================================
// Tool Tabs
// ========================================
function showToolTab(index) {
    const tabs = document.querySelectorAll('.tool-content');
    const tabButtons = document.querySelectorAll('.tool-tab');
    
    tabs.forEach((tab, i) => {
        tab.classList.toggle('hidden', i !== index);
    });
    
    tabButtons.forEach((tab, i) => {
        if (i === index) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
}

// ========================================
// Modal Functions
// ========================================
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('open');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('open');
    }
}

function showAddTaskModal() {
    openModal('add-task-modal');
}

function hideAddTaskModal() {
    closeModal('add-task-modal');
    clearTaskInputs();
}

function clearTaskInputs() {
    const inputs = ['task-title', 'task-desc', 'task-subject'];
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
}

function showAddGroupModal() {
    openModal('add-group-modal');
}

function hideAddGroupModal() {
    closeModal('add-group-modal');
    const el = document.getElementById('new-group-name');
    if (el) el.value = '';
}

function showAddNoteModal() {
    openModal('add-note-modal');
}

function hideAddNoteModal() {
    closeModal('add-note-modal');
    ['note-context', 'note-overview'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
}

// ========================================
// Create Task (Dummy)
// ========================================
function createTask() {
    const title = document.getElementById('task-title');
    if (!title.value.trim()) {
        title.focus();
        return;
    }
    
    const btn = document.querySelector('#add-task-modal .neu-btn-primary');
    if (btn) {
        const originalText = btn.textContent;
        btn.textContent = '✓ Created!';
        setTimeout(() => {
            btn.textContent = originalText;
            hideAddTaskModal();
        }, 1000);
    }
}

// ========================================
// Create Group (Dummy)
// ========================================
function createGroup() {
    const name = document.getElementById('new-group-name');
    if (!name.value.trim()) return;
    
    const btn = document.querySelector('#add-group-modal .neu-btn-primary');
    if (btn) {
        btn.textContent = '✓ Created!';
        setTimeout(() => {
            btn.textContent = 'Create';
            hideAddGroupModal();
        }, 1000);
    }
}

// ========================================
// Create Note (Dummy)
// ========================================
function createNote() {
    const context = document.getElementById('note-context');
    if (!context.value.trim()) return;
    
    const btn = document.querySelector('#add-note-modal .neu-btn-primary');
    if (btn) {
        btn.textContent = '✓ Saved!';
        setTimeout(() => {
            btn.textContent = 'Save Note';
            hideAddNoteModal();
        }, 1000);
    }
}

// ========================================
// Auth Toggle
// ========================================
function switchAuth(tab) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const loginTab = document.getElementById('tab-login');
    const signupTab = document.getElementById('tab-signup');
    const errorDiv = document.getElementById('auth-error');
    
    if (errorDiv) errorDiv.classList.add('hidden');
    
    if (tab === 'login') {
        if (loginForm) loginForm.classList.remove('hidden');
        if (signupForm) signupForm.classList.add('hidden');
        if (loginTab) loginTab.classList.add('active');
        if (signupTab) signupTab.classList.remove('active');
    } else {
        if (loginForm) loginForm.classList.add('hidden');
        if (signupForm) signupForm.classList.remove('hidden');
        if (loginTab) loginTab.classList.remove('active');
        if (signupTab) signupTab.classList.add('active');
    }
}

function handleLogin(e) {
    e.preventDefault();
    window.location.href = 'index.html';
}

function handleSignup(e) {
    e.preventDefault();
    const email = document.getElementById('signup-email');
    const terms = document.getElementById('terms-checkbox');
    const errorDiv = document.getElementById('auth-error');
    
    if (!email.value.endsWith('@gmail.com')) {
        if (errorDiv) {
            errorDiv.textContent = '✉ Please use a valid @gmail.com address';
            errorDiv.classList.remove('hidden');
        }
        return;
    }
    
    if (!terms.checked) {
        if (errorDiv) {
            errorDiv.textContent = '📋 Please accept the Terms & Conditions';
            errorDiv.classList.remove('hidden');
        }
        return;
    }
    
    window.location.href = 'index.html';
}

// ========================================
// Ecosystem Navigation
// ========================================
function openFolder(folderName) {
    const grid = document.getElementById('folder-grid');
    const detail = document.getElementById('folder-detail');
    const breadcrumb = document.getElementById('breadcrumb');
    const title = document.getElementById('current-folder-title');
    
    if (grid) {
        grid.classList.add('hidden');
    }
    if (detail) {
        detail.classList.remove('hidden');
    }
    if (title) title.textContent = folderName;
    if (breadcrumb) {
        breadcrumb.innerHTML = `
            <span class="cursor-pointer hover:text-cyan-400" onclick="goToRoot()">Ecosystem</span>
            <span class="text-muted"> / </span>
            <span>${folderName}</span>
        `;
    }
}

function goToRoot() {
    const grid = document.getElementById('folder-grid');
    const detail = document.getElementById('folder-detail');
    const breadcrumb = document.getElementById('breadcrumb');
    
    if (grid) grid.classList.remove('hidden');
    if (detail) detail.classList.add('hidden');
    if (breadcrumb) {
        breadcrumb.innerHTML = '<span>Ecosystem</span>';
    }
}

function openNote(noteTitle) {
    const detail = document.getElementById('folder-detail');
    const editor = document.getElementById('note-editor');
    const breadcrumb = document.getElementById('breadcrumb');
    const editorTitle = document.getElementById('note-editor-title');
    const editorContent = document.getElementById('note-content');
    
    const noteContents = {
        'Kinematics': 'Kinematics - Study of motion without considering forces.\n\nKey Concepts:\n• Displacement (Δx)\n• Velocity (v)\n• Acceleration (a)',
        'Newton Laws': "Newton's Laws of Motion\n\n1st: Inertia\n2nd: F = ma\n3rd: Action-Reaction",
        'Vectors': 'Vector vs Scalar\n\nScalars: magnitude only\nVectors: magnitude + direction'
    };
    
    if (detail) detail.classList.add('hidden');
    if (editor) editor.classList.remove('hidden');
    if (editorTitle) editorTitle.textContent = noteTitle;
    if (editorContent) editorContent.value = noteContents[noteTitle] || 'No content available.';
    if (breadcrumb) {
        breadcrumb.innerHTML = `
            <span class="cursor-pointer hover:text-cyan-400" onclick="goToRoot()">Ecosystem</span>
            <span class="text-muted"> / </span>
            <span class="cursor-pointer hover:text-cyan-400" onclick="openFolder('Physics')">Physics</span>
            <span class="text-muted"> / </span>
            <span>${noteTitle}</span>
        `;
    }
}

function backToDetail() {
    openFolder('Physics'); // Simplified - would track previous folder
}

function saveNote() {
    const btn = document.querySelector('.btn-save');
    if (btn) {
        btn.textContent = '✓ Saved!';
        setTimeout(() => {
            btn.textContent = '💾 Save';
        }, 1500);
    }
}

// ========================================
// Initialize
// ========================================
function setCurrentDate() {
    const el = document.getElementById('current-date');
    if (el) {
        const now = new Date();
        el.textContent = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    }
}

function initProgressRing() {
    const ring = document.getElementById('progress-ring-fill');
    if (ring) {
        setTimeout(() => {
            ring.classList.add('animated');
        }, 300);
    }
}

function initializeApp() {
    setCurrentDate();
    initProgressRing();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}