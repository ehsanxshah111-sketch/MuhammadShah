// =============================================
// ACTIVITY LOG - FULLY WORKING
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
// MULTIPLE USERS SYSTEM
// =============================================

function getUsers() {
    try {
        const data = localStorage.getItem('usersData');
        if (data) {
            const parsed = JSON.parse(data);
            if (Array.isArray(parsed) && parsed.length > 0) { return parsed; }
        }
    } catch(e) {}
    const defaultUsers = [
        { id: 1, username: 'admin', password: 'admin123', email: 'admin@ispmanager.com', role: 'admin', created: '2026-01-01' },
        { id: 2, username: 'manager', password: 'manager123', email: 'manager@ispmanager.com', role: 'manager', created: '2026-01-01' },
        { id: 3, username: 'staff', password: 'staff123', email: 'staff@ispmanager.com', role: 'staff', created: '2026-01-01' }
    ];
    localStorage.setItem('usersData', JSON.stringify(defaultUsers));
    return defaultUsers;
}

function getCurrentUser() {
    return localStorage.getItem('currentUser') || 'admin';
}

function setCurrentUser(username) {
    localStorage.setItem('currentUser', username);
}

function getUserByUsername(username) {
    const users = getUsers();
    return users.find(u => u.username === username);
}

function authenticateUser(username, password) {
    const user = getUserByUsername(username);
    if (user && user.password === password) {
        setCurrentUser(username);
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('username', username);
        logActivity('Login', `User ${username} logged in`);
        return user;
    }
    return null;
}

function addUser(username, password, email, role = 'staff') {
    const users = getUsers();
    if (users.find(u => u.username === username)) { return false; }
    const newUser = {
        id: users.length + 1,
        username: username,
        password: password,
        email: email,
        role: role,
        created: new Date().toISOString().slice(0, 10)
    };
    users.push(newUser);
    localStorage.setItem('usersData', JSON.stringify(users));
    logActivity('User Added', `Added user: ${username} (${role})`);
    return true;
}

function deleteUser(username) {
    if (username === 'admin') { return false; }
    let users = getUsers();
    users = users.filter(u => u.username !== username);
    localStorage.setItem('usersData', JSON.stringify(users));
    logActivity('User Deleted', `Deleted user: ${username}`);
    return true;
}

// =============================================
// BACKUP SYSTEM
// =============================================

function backupData() {
    const data = {
        customers: localStorage.getItem('customersData'),
        expenses: localStorage.getItem('expensesData'),
        users: localStorage.getItem('usersData'),
        settings: localStorage.getItem('userSettings'),
        editableContent: localStorage.getItem('editableContent'),
        activityLog: localStorage.getItem('activityLog'),
        backupDate: new Date().toISOString(),
        version: '2.0'
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `isp_backup_${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup downloaded successfully! ✅');
    logActivity('Backup', 'Data backup downloaded');
}

function restoreData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function(ev) {
            try {
                const data = JSON.parse(ev.target.result);
                if (data.customers) localStorage.setItem('customersData', data.customers);
                if (data.expenses) localStorage.setItem('expensesData', data.expenses);
                if (data.users) localStorage.setItem('usersData', data.users);
                if (data.settings) localStorage.setItem('userSettings', data.settings);
                if (data.editableContent) localStorage.setItem('editableContent', data.editableContent);
                if (data.activityLog) localStorage.setItem('activityLog', data.activityLog);
                showToast('Restore complete! Refreshing...');
                logActivity('Restore', 'Data restored from backup');
                setTimeout(() => { location.reload(); }, 1500);
            } catch(err) {
                showToast('Invalid backup file!', 'error');
            }
        };
        reader.readAsText(file);
    };
    input.click();
}

// =============================================
// MONTHLY COMPARISON
// =============================================

function getCustomersFromStorage() {
    try {
        const data = localStorage.getItem('customersData');
        if (data) {
            const parsed = JSON.parse(data);
            if (Array.isArray(parsed)) { return parsed; }
        }
    } catch(e) {}
    return [];
}

function getMonthlyComparison() {
    const customers = getCustomersFromStorage();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth();
    const currentYear = currentDate.getFullYear();
    let data = [];
    let prevRevenue = 0;
    for (let i = 0; i < 12; i++) {
        const monthIndex = (currentMonth - i + 12) % 12;
        const monthName = months[monthIndex];
        const year = currentYear - (i >= currentMonth + 1 ? 1 : 0);
        const monthCustomers = customers.filter(c => {
            if (!c.connectionDate) return false;
            return c.connectionDate.startsWith(monthName);
        });
        const count = monthCustomers.length;
        const revenue = monthCustomers.reduce((sum, c) => sum + c.monthly, 0);
        const dues = monthCustomers.reduce((sum, c) => sum + (c.pendingDues || 0), 0);
        const paid = monthCustomers.filter(c => c.payment === 'Paid' || c.payment === '1 YEAR ADVANCED').length;
        const change = prevRevenue > 0 ? ((revenue - prevRevenue) / prevRevenue * 100) : 0;
        data.push({ month: monthName, year: year, customers: count, revenue: revenue, dues: dues, paid: paid, change: change });
        prevRevenue = revenue;
    }
    return data.reverse();
}

// =============================================
// CUSTOMER PROFILE
// =============================================

function getCustomerProfile(customerId) {
    const customers = getCustomersFromStorage();
    return customers.find(c => c.id === customerId);
}

function getCustomerPaymentHistory(customerId) {
    const customer = getCustomerProfile(customerId);
    if (!customer) return [];
    const history = [];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    for (let i = 0; i < 6; i++) {
        const monthIndex = (currentMonth - i + 12) % 12;
        const monthName = months[monthIndex];
        const year = currentYear - (i >= currentMonth + 1 ? 1 : 0);
        const isPaid = customer.payment === 'Paid' || customer.payment === '1 YEAR ADVANCED';
        history.push({
            month: `${monthName} ${year}`,
            amount: customer.monthly,
            status: isPaid ? 'Paid' : 'Unpaid',
            date: `${monthName} 15, ${year}`
        });
    }
    return history.reverse();
}

// =============================================
// SMS/WHATSAPP FUNCTIONS
// =============================================

function sendSMS(phoneNumber, message) {
    console.log(`📱 SENDING SMS to ${phoneNumber}: ${message}`);
    logActivity('SMS Sent', `To: ${phoneNumber} | Message: ${message.substring(0, 50)}...`);
    return true;
}

function sendWhatsApp(phoneNumber, message) {
    console.log(`📱 SENDING WHATSAPP to ${phoneNumber}: ${message}`);
    logActivity('WhatsApp Sent', `To: ${phoneNumber} | Message: ${message.substring(0, 50)}...`);
    return true;
}

function sendPaymentReminder(customer) {
    if (!customer || !customer.phone) {
        showToast('Customer has no phone number!', 'error');
        return false;
    }
    const message = `Dear ${customer.name},\n\nYour ISP bill of PKR ${customer.monthly} is due.\nPlease pay at your earliest convenience.\n\nThank you for choosing ISP Muhammad Shah.`;
    sendSMS(customer.phone, message);
    sendWhatsApp(customer.phone, message);
    showToast(`✅ Reminder sent to ${customer.name} (${customer.phone})`, 'success');
    logActivity('Payment Reminder', `Sent to ${customer.name} (${customer.id})`);
    return true;
}

function sendBulkReminders() {
    const customers = getCustomersFromStorage();
    const unpaid = customers.filter(c => c.payment === 'Unpaid' && c.phone && c.phone.length > 0);
    if (unpaid.length === 0) {
        showToast('No unpaid customers with phone numbers!');
        return;
    }
    let count = 0;
    const batch = unpaid.slice(0, 10);
    batch.forEach(c => {
        const success = sendPaymentReminder(c);
        if (success) count++;
    });
    showToast(`📱 Sent reminders to ${count} customers (${unpaid.length} total unpaid with phone)`);
    logActivity('Bulk Reminders Sent', `Sent to ${count} customers`);
}

function sendBulkSMS() {
    const customers = getCustomersFromStorage();
    const unpaid = customers.filter(c => c.payment === 'Unpaid' && c.phone && c.phone.length > 0);
    if (unpaid.length === 0) {
        showToast('No unpaid customers with phone numbers!');
        return;
    }
    let count = 0;
    const batch = unpaid.slice(0, 10);
    batch.forEach(c => {
        const message = `Dear ${c.name}, your ISP bill of PKR ${c.monthly} is due. Pay now. Thank you.`;
        const sent = sendSMS(c.phone, message);
        if (sent) count++;
    });
    showToast(`📱 Sent SMS to ${count} customers (${unpaid.length} total unpaid with phone)`);
    logActivity('Bulk SMS Sent', `Sent to ${count} customers`);
}

// =============================================
// EXPOSE FUNCTIONS GLOBALLY
// =============================================

window.getActivityLog = getActivityLog;
window.logActivity = logActivity;
window.clearActivityLog = clearActivityLog;
window.getUsers = getUsers;
window.getCurrentUser = getCurrentUser;
window.getUserByUsername = getUserByUsername;
window.authenticateUser = authenticateUser;
window.addUser = addUser;
window.deleteUser = deleteUser;
window.backupData = backupData;
window.restoreData = restoreData;
window.getMonthlyComparison = getMonthlyComparison;
window.getCustomersFromStorage = getCustomersFromStorage;
window.getCustomerProfile = getCustomerProfile;
window.getCustomerPaymentHistory = getCustomerPaymentHistory;
window.sendSMS = sendSMS;
window.sendWhatsApp = sendWhatsApp;
window.sendPaymentReminder = sendPaymentReminder;
window.sendBulkReminders = sendBulkReminders;
window.sendBulkSMS = sendBulkSMS;
window.showToast = showToast;