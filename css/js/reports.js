// ===== Reports Page Script =====

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('userDisplay').textContent = getCurrentUser();
    renderUnpaidCustomers();
});

function renderUnpaidCustomers() {
    const tbody = document.getElementById('unpaidTableBody');
    const unpaid = SAMPLE_DATA.customers.filter(c => 
        c.payment === 'Unpaid' || c.payment === 'unpaid'
    );
    
    if (unpaid.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:30px;color:#6b7f99;">All customers are paid! 🎉</td></tr>`;
        return;
    }
    
    tbody.innerHTML = unpaid.map(c => `
        <tr>
            <td><strong>${c.name}</strong></td>
            <td>${c.id}</td>
            <td>PKR ${(c.monthly || 0).toLocaleString()}</td>
            <td style="color:#dc3545;font-weight:600;">${c.pendingDues ? 'PKR ' + c.pendingDues.toLocaleString() : 'PKR ' + (c.monthly || 0).toLocaleString()}</td>
            <td>${getStatusBadge(c.status)}</td>
        </tr>
    `).join('');
}