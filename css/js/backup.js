// =============================================
// GITHUB DATA SYNC - SHARED ACROSS ALL DEVICES
// =============================================

const GITHUB_USERNAME = 'ehsanshah111-skech';
const GITHUB_REPO = 'isp-manager';
const GITHUB_BRANCH = 'main';

// GitHub raw URLs for data files
const CUSTOMERS_URL = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${GITHUB_REPO}/${GITHUB_BRANCH}/data/customers.json`;
const EXPENSES_URL = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${GITHUB_REPO}/${GITHUB_BRANCH}/data/expenses.json`;
const USERS_URL = `https://raw.githubusercontent.com/${GITHUB_USERNAME}/${GITHUB_REPO}/${GITHUB_BRANCH}/data/users.json`;

// =============================================
// LOAD DATA FROM GITHUB ON PAGE LOAD
// =============================================

async function loadAllDataFromGitHub() {
    console.log('📥 Loading data from GitHub...');
    let loaded = false;

    try {
        // Load customers
        const customersResponse = await fetch(CUSTOMERS_URL);
        if (customersResponse.ok) {
            const customers = await customersResponse.json();
            if (Array.isArray(customers) && customers.length > 0) {
                localStorage.setItem('customersData', JSON.stringify(customers));
                console.log('✅ Loaded ' + customers.length + ' customers from GitHub');
                loaded = true;
            }
        }

        // Load expenses
        const expensesResponse = await fetch(EXPENSES_URL);
        if (expensesResponse.ok) {
            const expenses = await expensesResponse.json();
            if (Array.isArray(expenses)) {
                localStorage.setItem('expensesData', JSON.stringify(expenses));
                console.log('✅ Loaded ' + expenses.length + ' expenses from GitHub');
                loaded = true;
            }
        }

        if (loaded) {
            console.log('✅ All data loaded from GitHub successfully!');
            showToast('✅ Data loaded from GitHub!');
            // Reload page to show data
            setTimeout(() => location.reload(), 500);
        } else {
            console.log('⚠️ No data found on GitHub');
        }
    } catch (e) {
        console.log('⚠️ Could not load from GitHub:', e.message);
    }
}

// =============================================
// CHECK AND LOAD ON PAGE START
// =============================================

// Run when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Check if data exists in localStorage
    const localCustomers = JSON.parse(localStorage.getItem('customersData') || '[]');
    if (localCustomers.length === 0) {
        // If no local data, load from GitHub
        setTimeout(loadAllDataFromGitHub, 500);
    } else {
        console.log('📦 Using local data: ' + localCustomers.length + ' customers');
    }
});

// =============================================
// MANUAL LOAD FUNCTION (for button click)
// =============================================

function loadCustomersFromGitHub() {
    loadAllDataFromGitHub();
}

// =============================================
// EXPOSE FUNCTIONS
// =============================================

window.loadAllDataFromGitHub = loadAllDataFromGitHub;
window.loadCustomersFromGitHub = loadCustomersFromGitHub;

// =============================================
// ACTIVITY LOG FUNCTIONS
// =============================================

function getActivityLog() {
    try {
        const data = localStorage.getItem('activityLog');
        if (data) {
            const parsed = JSON.parse(data);
            if (Array.isArray(parsed)) { return parsed; }
        }
    } catch(e) {}
    return [];
}

function logActivity(action, details = '') {
    const logs = getActivityLog();
    const user = localStorage.getItem('username') || 'admin';
    const now = new Date();
    const timestamp = now.toISOString();
    
    logs.unshift({
        id: Date.now(),
        timestamp: timestamp,
        user: user,
        action: action,
        details: details,
        date: now.toLocaleDateString('en-PK'),
        time: now.toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' })
    });
    
    if (logs.length > 500) { logs.length = 500; }
    localStorage.setItem('activityLog', JSON.stringify(logs));
    window.dispatchEvent(new Event('storage'));
    console.log(`📝 Activity Logged: ${action} - ${details}`);
    return true;
}

function clearActivityLog() {
    if (confirm('Are you sure you want to clear all activity logs?')) {
        localStorage.setItem('activityLog', JSON.stringify([]));
        showToast('Activity log cleared!');
        window.dispatchEvent(new Event('storage'));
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
// EXPOSE ACTIVITY LOG FUNCTIONS
// =============================================

window.getActivityLog = getActivityLog;
window.logActivity = logActivity;
window.clearActivityLog = clearActivityLog;
window.showToast = showToast;
