document.addEventListener('DOMContentLoaded', function() {
    const userDisplay = document.getElementById('userDisplay');
    if (userDisplay) userDisplay.textContent = getCurrentUser();
    renderCustomers(SAMPLE_DATA.customers);
});

let currentCustomers = SAMPLE_DATA.customers;

function renderCustomers(customers) {
    const tbody = document.getElementById('customersTableBody');
    if (!tbody) return;
    
    const totalCount = document.getElementById('totalCount');
    const visibleCount = document.getElementById('visibleCount');
    
    if (totalCount) totalCount.textContent = customers.length;
    if (visibleCount) visibleCount.textContent = customers.length;
    
    if (!customers || customers.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;padding:40px;color:#6b7f99;">No customers found</td></tr>`;
        return;
    }
    
    tbody.innerHTML = customers.map(c => `
        <tr>
            <td><strong>${c.name}</strong></td>
            <td>${c.id}</td>
            <td>${c.vlan || '1841'}</td>
            <td>PKR ${(c.monthly || 0).toLocaleString()}</td>
            <td>${c.pendingDues ? 'PKR ' + c.pendingDues.toLocaleString() : '—'}</td>
            <td>${getStatusBadge(c.status)}</td>
            <td>${getStatusBadge(c.payment)}</td>
            <td>
                <button style="background:none;border:none;color:#2a7de1;cursor:pointer;"><i class="fas fa-edit"></i></button>
                <button style="background:none;border:none;color:#6b7f99;cursor:pointer;"><i class="fas fa-eye"></i></button>
            </td>
        </tr>
    `).join('');
}

function filterCustomers() {
    const search = document.getElementById('customerSearch');
    const statusFilter = document.getElementById('statusFilter');
    if (!search || !statusFilter) return;
    
    const searchVal = search.value.toLowerCase();
    const statusVal = statusFilter.value;
    
    let filtered = SAMPLE_DATA.customers.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(searchVal) || c.id.toLowerCase().includes(searchVal);
        const matchesStatus = statusVal === 'all' || c.status === statusVal;
        return matchesSearch && matchesStatus;
    });
    
    currentCustomers = filtered;
    renderCustomers(filtered);
    const visibleCount = document.getElementById('visibleCount');
    if (visibleCount) visibleCount.textContent = filtered.length;
}