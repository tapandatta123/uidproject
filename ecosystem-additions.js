/* ========================================
   ScholarSync - Ecosystem Additions
   Note-Folder System Interactions
   ======================================== */

// ========================================
// View Navigation
// ========================================
let currentView = 'folders'; // 'folders', 'folder-detail', or 'note-editor'
let currentFolder = null;
let currentNote = null;

// Navigate from folder grid to folder contents
function openFolder(folderName) {
    currentFolder = folderName;
    currentView = 'folder-detail';
    
    const folderGrid = document.getElementById('folder-grid-view');
    const folderDetail = document.getElementById('folder-detail-view');
    const noteEditor = document.getElementById('note-editor-view');
    const breadcrumb = document.getElementById('breadcrumb');
    
    // Fade out folder grid
    if (folderGrid) {
        folderGrid.classList.add('fade-out');
        folderGrid.classList.remove('fade-in');
    }
    
    // Update breadcrumb
    if (breadcrumb) {
        breadcrumb.innerHTML = `
            <span class="breadcrumb-item" onclick="goToRoot()">
                <span>📂</span>
                <span>Ecosystem</span>
            </span>
            <span class="breadcrumb-separator">/</span>
            <span class="breadcrumb-current">${folderName}</span>
        `;
    }
    
    // Delayed transition to folder detail
    setTimeout(() => {
        if (folderGrid) folderGrid.classList.add('hidden');
        if (folderDetail) {
            folderDetail.classList.remove('hidden');
            folderDetail.classList.add('note-list-enter');
        }
        
        // Update folder detail title
        const folderTitle = document.getElementById('current-folder-title');
        if (folderTitle) folderTitle.textContent = folderName;
        
    }, 300);
}

// Go back to folder grid (root)
function goToRoot() {
    currentView = 'folders';
    currentFolder = null;
    
    const folderGrid = document.getElementById('folder-grid-view');
    const folderDetail = document.getElementById('folder-detail-view');
    const breadcrumb = document.getElementById('breadcrumb');
    
    // Fade out detail view
    if (folderDetail) {
        folderDetail.classList.add('fade-out');
    }
    
    // Update breadcrumb
    if (breadcrumb) {
        breadcrumb.innerHTML = `
            <span class="breadcrumb-current">Ecosystem</span>
        `;
    }
    
    setTimeout(() => {
        if (folderDetail) {
            folderDetail.classList.add('hidden');
            folderDetail.classList.remove('note-list-enter');
        }
        if (folderGrid) {
            folderGrid.classList.remove('hidden');
            folderGrid.classList.remove('fade-out');
            folderGrid.classList.add('fade-in');
        }
    }, 300);
}

// Back to folder detail from note editor
function backToFolderDetail() {
    currentView = 'folder-detail';
    currentNote = null;
    
    const folderDetail = document.getElementById('folder-detail-view');
    const noteEditor = document.getElementById('note-editor-view');
    
    if (noteEditor) {
        noteEditor.classList.add('fade-out');
    }
    
    setTimeout(() => {
        if (noteEditor) noteEditor.classList.add('hidden');
        if (folderDetail) {
            folderDetail.classList.remove('hidden');
            folderDetail.classList.add('note-list-enter');
        }
    }, 300);
}

// Open a note for viewing/editing
function openNote(noteTitle) {
    currentNote = noteTitle;
    currentView = 'note-editor';
    
    const folderDetail = document.getElementById('folder-detail-view');
    const noteEditor = document.getElementById('note-editor-view');
    const breadcrumb = document.getElementById('breadcrumb');
    
    // Get content to display (placeholder - in real app this would be fetched)
    const noteContent = getNoteContent(noteTitle);
    
    // Fade out detail
    if (folderDetail) folderDetail.classList.add('fade-out');
    
    // Update breadcrumb
    if (breadcrumb) {
        breadcrumb.innerHTML = `
            <span class="breadcrumb-item" onclick="goToRoot()">
                <span>📂</span>
                <span>Ecosystem</span>
            </span>
            <span class="breadcrumb-separator">/</span>
            <span class="breadcrumb-item" onclick="backToFolderDetail()">
                <span>${currentFolder}</span>
            </span>
            <span class="breadcrumb-separator">/</span>
            <span class="breadcrumb-current">${noteTitle}</span>
        `;
    }
    
    // Set note content
    const editorTitle = document.getElementById('note-editor-title');
    const editorContent = document.getElementById('note-content-area');
    
    if (editorTitle) editorTitle.textContent = noteTitle;
    if (editorContent) editorContent.value = noteContent;
    
    setTimeout(() => {
        if (folderDetail) folderDetail.classList.add('hidden');
        if (noteEditor) {
            noteEditor.classList.remove('hidden');
            noteEditor.classList.add('note-list-enter');
        }
        
        // Focus the content area
        if (editorContent) editorContent.focus();
    }, 300);
}

// Mock note content (in real app this would come from storage)
function getNoteContent(title) {
    const notes = {
        'Kinematics Notes': `Kinematics - Study of motion without considering forces.

Key Concepts:
• Displacement (Δx) - Change in position
• Velocity (v) - Rate of change of displacement
• Acceleration (a) - Rate of change of velocity

Equations of Motion:
1. v = v₀ + at
2. Δx = v₀t + ½at²
3. v² = v₀² + 2aΔx

Remember: All units must be in SI (meters, seconds)!`,

        'Newton Laws': `Newton's Laws of Motion

First Law (Inertia):
An object at rest stays at rest, and an object in motion stays in motion unless acted upon by a net force.

Second Law (F = ma):
The acceleration of an object is directly proportional to the net force and inversely proportional to its mass.

Third Law (Action-Reaction):
For every action, there is an equal and opposite reaction.`,

        'Vectors Summary': `Vector vs Scalar Quantities

Scalars: Only magnitude (mass, time, temperature)
Vectors: Magnitude + direction (force, velocity, acceleration)

Vector Operations:
• Addition: Head-to-tail method
• Subtraction: Add negative vector
• Dot product: A·B = |A||B|cosθ
• Cross product: Results in perpendicular vector`
    };
    
    return notes[title] || 'No content available for this note.';
}

// Save note (placeholder action)
function saveNote() {
    const editorContent = document.getElementById('note-content-area');
    if (editorContent) {
        // Visual feedback
        const saveBtn = document.querySelector('.save-note-btn');
        if (saveBtn) {
            const originalText = saveBtn.textContent;
            saveBtn.textContent = '✓ Saved!';
            saveBtn.style.background = 'linear-gradient(145deg, #48BB78, #38A169)';
            
            setTimeout(() => {
                saveBtn.textContent = originalText;
                saveBtn.style.background = '';
            }, 1500);
        }
    }
}

// ========================================
// Modals
// ========================================
function showAddFolderModal() {
    const modal = document.getElementById('add-folder-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        setTimeout(() => {
            document.getElementById('new-folder-name').focus();
        }, 100);
    }
}

function hideAddFolderModal() {
    const modal = document.getElementById('add-folder-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.getElementById('new-folder-name').value = '';
    }
}

function showAddNoteModal() {
    const modal = document.getElementById('add-note-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        setTimeout(() => {
            document.getElementById('new-note-title').focus();
        }, 100);
    }
}

function hideAddNoteModal() {
    const modal = document.getElementById('add-note-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.getElementById('new-note-title').value = '';
        document.getElementById('new-note-desc').value = '';
    }
}

// Create new folder (placeholder)
function createNewFolder() {
    const name = document.getElementById('new-folder-name').value.trim();
    if (name) {
        // Visual feedback
        const btn = document.querySelector('#add-folder-modal button[type="submit"]');
        if (btn) {
            btn.textContent = '✓ Created!';
            setTimeout(() => {
                btn.textContent = 'Create Folder';
                hideAddFolderModal();
                // Could add the new folder to the grid here
            }, 1000);
        }
    }
}

// Create new note (placeholder)
function createNewNote() {
    const title = document.getElementById('new-note-title').value.trim();
    const desc = document.getElementById('new-note-desc').value.trim();
    
    if (title) {
        const btn = document.querySelector('#add-note-modal button[type="submit"]');
        if (btn) {
            btn.textContent = '✓ Created!';
            setTimeout(() => {
                btn.textContent = 'Create Note';
                hideAddNoteModal();
                // Could add the note to the list here
            }, 1000);
        }
    }
}

// Close modal on backdrop click
function handleBackdropClick(event, modalId) {
    if (event.target.id === modalId) {
        const modal = document.getElementById(modalId);
        if (modal) modal.classList.add('hidden');
    }
}

// ========================================
// Initialize on page load
// ========================================
function initializeEcosystem() {
    // Set up close buttons
    const folderModal = document.getElementById('add-folder-modal');
    if (folderModal) {
        folderModal.addEventListener('click', (e) => handleBackdropClick(e, 'add-folder-modal'));
    }
    
    const noteModal = document.getElementById('add-note-modal');
    if (noteModal) {
        noteModal.addEventListener('click', (e) => handleBackdropClick(e, 'add-note-modal'));
    }
}

// Auto-init when DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeEcosystem);
} else {
    initializeEcosystem();
}