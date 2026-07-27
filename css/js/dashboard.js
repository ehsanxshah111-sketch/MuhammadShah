document.addEventListener('DOMContentLoaded', function() {
    const userDisplay = document.getElementById('userDisplay');
    if (userDisplay) userDisplay.textContent = getCurrentUser();
    
    const stats = calculateStats();
    renderStats(stats);
    renderCharts(stats);
    renderRecentCustomers();
});

function renderStats(stats) {
    const container = document.getElementById('statsGrid');
    if (!container) return;
    
    const cards = [
        { label: 'Total Customers', value: stats.total, icon: 'fa-users' },
        { label: 'Active', value: stats.active, icon: 'fa-check-circle' },
        { label: 'Cut Off', value: stats.cutOff, icon: 'fa-exclamation-circle' },
        { label: 'Paid Users', value: stats.paid, icon: 'fa-check-double' },
        { label: 'Unpaid Users', value: stats.unpaid, icon: 'fa-times-circle' },
        { label: 'Monthly Revenue', value: 'PKR ' + stats.totalMonthly.toLocaleString(), icon: 'fa-money-bill-wave' },
    ];
    
    container.innerHTML = cards.map(card => `
        <div class="stat-card">
            <div class="stat-content">
                <div class="label">${card.label}</div>
                <div class="value">${card.value}</div>
            </div>
        </div>
    `).join('');
}

function renderCharts(stats) {
    const paymentContainer = document.getElementById('paymentChart');
    if (paymentContainer) {
        const total = stats.paid + stats.unpaid || 1;
        paymentContainer.innerHTML = `
            <div class="chart-item">
                <div class="number" style="color:#28a745;">${stats.paid}</div>
                <div class="label">Paid (${Math.round(stats.paid/total*100)}%)</div>
            </div>
            <div class="chart-item">
                <div class="number" style="color:#dc3545;">${stats.unpaid}</div>
                <div class="label">Unpaid (${Math.round(stats.unpaid/total*100)}%)</div>
            </div>
        `;
    }
    
    const statusContainer = document.getElementById('statusChart');
    if (statusContainer) {
        const total = stats.active + stats.cutOff || 1;
        statusContainer.innerHTML = `
            <div class="chart-item">
                <div class="number" style="color:#28a745;">${stats.active}</div>
                <div class="label">Active (${Math.round(stats.active/total*100)}%)</div>
            </div>
            <div class="chart-item">
                <div class="number" style="color:#dc3545;">${stats.cutOff}</div>
                <div class="label">Cut Off (${Math.round(stats.cutOff/total*100)}%)</div>
            </div>
        `;
    }
}

function renderRecentCustomers() {
    const tbody = document.getElementById('recentCustomers');
    if (!tbody) return;
    
    const customers = SAMPLE_DATA.customers.slice(0, 10);
    tbody.innerHTML = customers.map(c => `
        <tr>
            <td><strong>${c.name}</strong></td>
            <td>${c.id}</td>
            <td>PKR ${c.monthly.toLocaleString()}</td>
            <td>${getStatusBadge(c.status)}</td>
            <td>${getStatusBadge(c.payment)}</td>
        </tr>
    `).join('');
}