// =============================================
// GITHUB DATA SYNC - SIMPLE VERSION
// =============================================

// =============================================
// LOAD DATA FROM GITHUB - MANUAL
// =============================================

async function loadDataFromGitHub() {
    console.log('📥 Loading data from GitHub...');
    
    try {
        // Load customers from GitHub raw URL
        const response = await fetch('https://raw.githubusercontent.com/ehsanshah111-skech/isp-manager/main/data/customers.json');
        
        if (response.ok) {
            const customers = await response.json();
            if (Array.isArray(customers) && customers.length > 0) {
                localStorage.setItem('customersData', JSON.stringify(customers));
                console.log('✅ Loaded ' + customers.length + ' customers from GitHub');
                showToast('✅ Loaded ' + customers.length + ' customers from GitHub!');
                location.reload();
                return true;
            }
        } else {
            console.log('❌ Failed to load from GitHub. Status:', response.status);
            showToast('❌ Failed to load data from GitHub. Check console.', 'error');
            return false;
        }
    } catch (e) {
        console.log('❌ Error loading from GitHub:', e.message);
        showToast('❌ Error loading data: ' + e.message, 'error');
        return false;
    }
}

// =============================================
// LOAD CUSTOMERS FROM LOCALSTORAGE
// =============================================

function getCustomers() {
    try {
        const data = localStorage.getItem('customersData');
        if (data) {
            const parsed = JSON.parse(data);
            if (Array.isArray(parsed) && parsed.length > 0) {
                return parsed;
            }
        }
    } catch(e) {}
    return [];
}

// =============================================
// SAVE CUSTOMERS TO LOCALSTORAGE
// =============================================

function saveCustomers(data) {
    localStorage.setItem('customersData', JSON.stringify(data));
    window.dispatchEvent(new Event('storage'));
}

// =============================================
// ACTIVITY LOG
// =============================================

function getActivityLog() {
    try {
        const data = localStorage.getItem('activityLog');
        if (data) {
            return JSON.parse(data);
        }
    } catch(e) {}
    return [];
}

function logActivity(action, details = '') {
    const logs = getActivityLog();
    const user = localStorage.getItem('username') || 'admin';
    const now = new Date();
    
    logs.unshift({
        id: Date.now(),
        timestamp: now.toISOString(),
        user: user,
        action: action,
        details: details,
        date: now.toLocaleDateString('en-PK'),
        time: now.toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' })
    });
    
    if (logs.length > 500) { logs.length = 500; }
    localStorage.setItem('activityLog', JSON.stringify(logs));
    window.dispatchEvent(new Event('storage'));
}

function clearActivityLog() {
    if (confirm('Clear all activity logs?')) {
        localStorage.setItem('activityLog', JSON.stringify([]));
        showToast('Activity log cleared!');
    }
}

// =============================================
// TOAST NOTIFICATION
// =============================================

function showToast(message, type = 'success') {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: #28a745;
            color: white;
            padding: 14px 28px;
            border-radius: 12px;
            font-weight: 500;
            box-shadow: 0 8px 30px rgba(0,0,0,0.2);
            z-index: 9999;
            transform: translateY(100px);
            opacity: 0;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 10px;
            max-width: 400px;
        `;
        document.body.appendChild(toast);
    }
    const icon = toast.querySelector('i') || document.createElement('i');
    if (!toast.querySelector('i')) {
        icon.className = 'fas fa-check-circle';
        toast.prepend(icon);
    }
    const msg = toast.querySelector('span') || document.createElement('span');
    if (!toast.querySelector('span')) {
        toast.appendChild(msg);
    }
    msg.textContent = message;
    toast.className = 'show';
    if (type === 'error') { toast.style.background = '#dc3545'; }
    else if (type === 'warning') { toast.style.background = '#fd7e14'; }
    else { toast.style.background = '#28a745'; }
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => { toast.className = ''; }, 3500);
}

// =============================================
// EXPOSE FUNCTIONS
// =============================================

window.loadDataFromGitHub = loadDataFromGitHub;
window.getCustomers = getCustomers;
window.saveCustomers = saveCustomers;
window.getActivityLog = getActivityLog;
window.logActivity = logActivity;
window.clearActivityLog = clearActivityLog;
window.showToast = showToast;

// =============================================
// AUTO-LOAD ON PAGE START
// =============================================

document.addEventListener('DOMContentLoaded', function() {
    const customers = getCustomers();
    if (customers.length === 0) {
        console.log('📦 No local data found. Please click "Load Data from GitHub"');
    } else {
        console.log('📦 Local data found: ' + customers.length + ' customers');
    }
});
