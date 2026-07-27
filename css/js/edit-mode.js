// =============================================
// EDIT MODE - Inline Content Editor
// =============================================

let isEditMode = false;

// =============================================
// TOGGLE EDIT MODE
// =============================================

function toggleEditMode() {
    isEditMode = !isEditMode;
    const btn = document.getElementById('editModeBtn');
    const indicator = document.getElementById('editModeIndicator');
    
    if (isEditMode) {
        btn.innerHTML = '<i class="fas fa-save"></i> Save Changes';
        btn.style.background = '#28a745';
        btn.style.borderColor = '#28a745';
        if (indicator) {
            indicator.style.display = 'inline-block';
            indicator.innerHTML = '🔴 Edit Mode Active';
            indicator.style.color = '#dc3545';
            indicator.style.fontWeight = 'bold';
        }
        enableEditing();
        showToast('Edit Mode Activated! Click any text to edit.', 'warning');
    } else {
        btn.innerHTML = '<i class="fas fa-edit"></i> Edit Mode';
        btn.style.background = '#fd7e14';
        btn.style.borderColor = '#fd7e14';
        if (indicator) {
            indicator.style.display = 'none';
        }
        disableEditing();
        saveAllChanges();
        showToast('Changes saved successfully! ✅', 'success');
    }
}

// =============================================
// ENABLE EDITING
// =============================================

function enableEditing() {
    // Make all editable elements contentEditable
    document.querySelectorAll('.editable').forEach(el => {
        el.contentEditable = true;
        el.style.outline = '2px dashed #2a7de1';
        el.style.outlineOffset = '4px';
        el.style.cursor = 'text';
        el.style.borderRadius = '4px';
        el.style.transition = 'all 0.2s';
        el.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(42,125,225,0.05)';
        });
        el.addEventListener('mouseleave', function() {
            this.style.background = 'transparent';
        });
    });
    
    // Show edit hints
    document.querySelectorAll('.editable').forEach(el => {
        if (!el.dataset.hintShown) {
            el.dataset.hintShown = 'true';
            const hint = document.createElement('span');
            hint.className = 'edit-hint';
            hint.textContent = '✏️ Click to edit';
            hint.style.cssText = `
                position: absolute;
                top: -24px;
                right: 0;
                font-size: 11px;
                color: #2a7de1;
                background: white;
                padding: 2px 10px;
                border-radius: 4px;
                border: 1px solid #2a7de1;
                opacity: 0.8;
                pointer-events: none;
            `;
            el.style.position = 'relative';
            el.appendChild(hint);
        }
    });
}

// =============================================
// DISABLE EDITING
// =============================================

function disableEditing() {
    document.querySelectorAll('.editable').forEach(el => {
        el.contentEditable = false;
        el.style.outline = 'none';
        el.style.outlineOffset = '0';
        el.style.cursor = 'default';
        el.style.background = 'transparent';
        // Remove hints
        el.querySelectorAll('.edit-hint').forEach(hint => hint.remove());
    });
}

// =============================================
// SAVE ALL CHANGES
// =============================================

function saveAllChanges() {
    const changes = {};
    document.querySelectorAll('.editable').forEach(el => {
        const key = el.dataset.key || el.id || el.className.split(' ').filter(c => c !== 'editable').join('_');
        changes[key] = el.innerHTML;
    });
    
    // Save to localStorage
    localStorage.setItem('editableContent', JSON.stringify(changes));
}

// =============================================
// LOAD ALL CHANGES
// =============================================

function loadAllChanges() {
    try {
        const data = localStorage.getItem('editableContent');
        if (data) {
            const changes = JSON.parse(data);
            document.querySelectorAll('.editable').forEach(el => {
                const key = el.dataset.key || el.id || el.className.split(' ').filter(c => c !== 'editable').join('_');
                if (changes[key]) {
                    el.innerHTML = changes[key];
                }
            });
        }
    } catch(e) {}
}

// =============================================
// TOAST NOTIFICATION
// =============================================

function showToast(message, type = 'success') {
    let toast = document.getElementById('editToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'editToast';
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: #0b2b4a;
            color: white;
            padding: 14px 28px;
            border-radius: 12px;
            font-weight: 500;
            box-shadow: 0 8px 30px rgba(0,0,0,0.2);
            z-index: 9999;
            transition: all 0.3s ease;
            opacity: 0;
            transform: translateX(-50%) translateY(100px);
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        document.body.appendChild(toast);
    }
    
    toast.innerHTML = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    
    if (type === 'warning') {
        toast.style.background = '#fd7e14';
    } else if (type === 'error') {
        toast.style.background = '#dc3545';
    } else {
        toast.style.background = '#28a745';
    }
    
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(100px)';
    }, 3000);
}

// =============================================
// ADD EDIT MODE BUTTON TO ALL PAGES
// =============================================

function addEditModeButton() {
    // Check if button already exists
    if (document.getElementById('editModeBtn')) return;
    
    const topBar = document.querySelector('.top-bar > div:last-child');
    if (topBar) {
        const btn = document.createElement('button');
        btn.id = 'editModeBtn';
        btn.className = 'theme-toggle';
        btn.innerHTML = '<i class="fas fa-edit"></i> Edit Mode';
        btn.style.background = '#fd7e14';
        btn.style.color = 'white';
        btn.style.borderColor = '#fd7e14';
        btn.onclick = toggleEditMode;
        
        // Insert before the first child (user badge)
        topBar.insertBefore(btn, topBar.firstChild);
        
        // Add edit mode indicator
        const indicator = document.createElement('span');
        indicator.id = 'editModeIndicator';
        indicator.style.display = 'none';
        indicator.style.marginLeft = '10px';
        indicator.style.fontSize = '14px';
        indicator.style.fontWeight = 'bold';
        topBar.appendChild(indicator);
    }
}

// =============================================
// INIT
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    // Load saved content
    loadAllChanges();
    
    // Add edit mode button
    setTimeout(addEditModeButton, 100);
});// =============================================
// EDIT MODE - Inline Content Editor
// =============================================

let isEditMode = false;

// =============================================
// TOGGLE EDIT MODE
// =============================================

function toggleEditMode() {
    isEditMode = !isEditMode;
    const btn = document.getElementById('editModeBtn');
    const indicator = document.getElementById('editModeIndicator');
    
    if (isEditMode) {
        btn.innerHTML = '<i class="fas fa-save"></i> Save Changes';
        btn.style.background = '#28a745';
        btn.style.borderColor = '#28a745';
        if (indicator) {
            indicator.style.display = 'inline-block';
            indicator.innerHTML = '🔴 Edit Mode Active';
            indicator.style.color = '#dc3545';
            indicator.style.fontWeight = 'bold';
        }
        enableEditing();
        showToast('Edit Mode Activated! Click any text to edit.', 'warning');
    } else {
        btn.innerHTML = '<i class="fas fa-edit"></i> Edit Mode';
        btn.style.background = '#fd7e14';
        btn.style.borderColor = '#fd7e14';
        if (indicator) {
            indicator.style.display = 'none';
        }
        disableEditing();
        saveAllChanges();
        showToast('Changes saved successfully! ✅', 'success');
    }
}

// =============================================
// ENABLE EDITING
// =============================================

function enableEditing() {
    document.querySelectorAll('.editable').forEach(el => {
        el.contentEditable = true;
        el.style.outline = '2px dashed #2a7de1';
        el.style.outlineOffset = '4px';
        el.style.cursor = 'text';
        el.style.borderRadius = '4px';
        el.style.transition = 'all 0.2s';
        el.style.padding = '4px 8px';
        el.style.margin = '-4px -8px';
        el.style.background = 'rgba(42,125,225,0.05)';
    });
}

// =============================================
// DISABLE EDITING
// =============================================

function disableEditing() {
    document.querySelectorAll('.editable').forEach(el => {
        el.contentEditable = false;
        el.style.outline = 'none';
        el.style.outlineOffset = '0';
        el.style.cursor = 'default';
        el.style.background = 'transparent';
        el.style.padding = '0';
        el.style.margin = '0';
    });
}

// =============================================
// SAVE ALL CHANGES
// =============================================

function saveAllChanges() {
    const changes = {};
    document.querySelectorAll('.editable').forEach(el => {
        const key = el.dataset.key || el.id || 'element_' + Math.random().toString(36).substr(2, 5);
        changes[key] = el.innerHTML;
    });
    localStorage.setItem('editableContent', JSON.stringify(changes));
}

// =============================================
// LOAD ALL CHANGES
// =============================================

function loadAllChanges() {
    try {
        const data = localStorage.getItem('editableContent');
        if (data) {
            const changes = JSON.parse(data);
            document.querySelectorAll('.editable').forEach(el => {
                const key = el.dataset.key || el.id || 'element_' + Math.random().toString(36).substr(2, 5);
                if (changes[key]) {
                    el.innerHTML = changes[key];
                }
            });
        }
    } catch(e) {}
}

// =============================================
// TOAST NOTIFICATION
// =============================================

function showToast(message, type = 'success') {
    let toast = document.getElementById('editToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'editToast';
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: #0b2b4a;
            color: white;
            padding: 14px 28px;
            border-radius: 12px;
            font-weight: 500;
            box-shadow: 0 8px 30px rgba(0,0,0,0.2);
            z-index: 9999;
            transition: all 0.3s ease;
            opacity: 0;
            transform: translateX(-50%) translateY(100px);
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        document.body.appendChild(toast);
    }
    
    toast.innerHTML = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    
    if (type === 'warning') {
        toast.style.background = '#fd7e14';
    } else if (type === 'error') {
        toast.style.background = '#dc3545';
    } else {
        toast.style.background = '#28a745';
    }
    
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(100px)';
    }, 3000);
}

// =============================================
// ADD EDIT MODE BUTTON TO ALL PAGES
// =============================================

function addEditModeButton() {
    if (document.getElementById('editModeBtn')) return;
    
    const topBar = document.querySelector('.top-bar > div:last-child');
    if (topBar) {
        const btn = document.createElement('button');
        btn.id = 'editModeBtn';
        btn.className = 'theme-toggle';
        btn.innerHTML = '<i class="fas fa-edit"></i> Edit Mode';
        btn.style.background = '#fd7e14';
        btn.style.color = 'white';
        btn.style.borderColor = '#fd7e14';
        btn.onclick = toggleEditMode;
        topBar.insertBefore(btn, topBar.firstChild);
        
        const indicator = document.createElement('span');
        indicator.id = 'editModeIndicator';
        indicator.style.display = 'none';
        indicator.style.marginLeft = '10px';
        indicator.style.fontSize = '14px';
        indicator.style.fontWeight = 'bold';
        topBar.appendChild(indicator);
    }
}

// =============================================
// INIT
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    loadAllChanges();
    setTimeout(addEditModeButton, 100);
});