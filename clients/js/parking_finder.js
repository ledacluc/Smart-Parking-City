// Parking_Finder page script extracted from inline <script>
function applyFilters() {
    const search = document.getElementById('searchInput').value;
    const distance = document.getElementById('distance').value;
    const price = document.getElementById('priceRange').value;
    const type = document.getElementById('lotType').value;

    showToast('Đang tìm kiếm bãi xe...', 'info');
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('distance').value = 'Tất Cả';
    document.getElementById('priceRange').value = 'Tất Cả Mức Giá';
    document.getElementById('lotType').value = 'Tất Cả Loại';
    showToast('Đã làm mới bộ lọc', 'success');
}

function viewDetails(lotId) {
    showToast(`Xem chi tiết bãi xe #${lotId}`, 'info');
    // TODO: Implement detail modal/page
}

function bookParking(lotId) {
    // Get lot data from the card
    const card = document.querySelector(`.lot-card[data-id="${lotId}"]`);
    if (!card) {
        showToast('Không tìm thấy bãi xe', 'error');
        return;
    }

    const lotName = card.querySelector('.lot-name')?.textContent || 'Bãi đỗ';
    const address = card.querySelector('.lot-location')?.textContent || '';
    const priceText = card.querySelector('.price-value')?.textContent || '15.000/giờ';
    const pricePerHour = parseInt(priceText.replace(/\D/g, '')) || 15000;
    const statsItems = card.querySelectorAll('.stat-value');
    const available = statsItems[0]?.textContent || '0';
    const total = statsItems[1]?.textContent || '0';

    // Save pending reservation to localStorage
    const pending = {
        lotId,
        lotName,
        address,
        pricePerHour,
        free: available,
        total: total
    };
    localStorage.setItem('pendingReservation', JSON.stringify(pending));

    showToast(`Đang chuyển đến trang đặt chỗ bãi "${lotName}"...`, 'success');
    setTimeout(() => {
        window.location.href = '../reservation/index.html';
    }, 800);
}

function toggleView(btn, view) {
    document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    showToast(`Chế độ xem: ${view === 'grid' ? 'Grid' : 'Danh sách'}`, 'info');
}