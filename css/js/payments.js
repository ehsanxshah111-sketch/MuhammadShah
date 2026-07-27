// ===== Payments Page Script =====

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('userDisplay').textContent = getCurrentUser();
    
    // Calculate payment stats from customer data
    const customers = SAMPLE_DATA.customers;
    const totalMonthly = customers.reduce((sum, c) => sum + (c.monthly || 0), 0);
    const unpaid = customers.filter(c => c.payment === 'Unpaid').length;
    const unpaidAmount = customers.filter(c => c.payment === 'Unpaid')
                                 .reduce((sum, c) => sum + (c.monthly || 0), 0);
    
    document.querySelector('#paymentStats .stat-card:nth-child(1) .value').textContent = 'PKR 0';
    document.querySelector('#paymentStats .stat-card:nth-child(2) .value').textContent = 'PKR ' + unpaidAmount.toLocaleString();
    document.querySelector('#paymentStats .stat-card:nth-child(3) .value').textContent = 'PKR ' + totalMonthly.toLocaleString();
});