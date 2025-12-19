// Notification page script extracted from inline <script>
function renderNotifications() {
    const list = document.getElementById('notificationList');
    const notifs = JSON.parse(localStorage.getItem('notifications') || '[]');
    if (!notifs.length) {
        list.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">
                    <i class="fas fa-inbox"></i>
                </div>
                <div class="empty-text">Không có thông báo nào</div>
            </div>`;
        return;
    }
    list.innerHTML = '';
    notifs.forEach(n => {
        const item = document.createElement('div');
        item.className = 'notification-item ' + (n.read ? '' : 'unread');
        item.dataset.type = n.type || 'info';
        item.innerHTML = `
            <div class="notification-icon">${n.type==='payment'? '<i class="fas fa-credit-card"></i>' : (n.type==='booking'? '<i class="fas fa-check-circle"></i>' : '<i class="fas fa-info-circle"></i>')}</div>
            <div class="notification-content">
                <div class="notification-header-row">
                    <div class="notification-title">${n.title}</div>
                    <div class="notification-time">${timeAgo(new Date(n.time))}</div>
                </div>
                <div class="notification-message">${n.message}</div>
                <div class="notification-badge ${n.type==='booking'? 'success':''}">${n.type || 'Info'}</div>
            </div>
            ${n.read? '' : '<div class="unread-dot"></div>'}
        `;
        list.appendChild(item);
    });
}

function filterNotifications(type) {
    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');

    // Filter notifications
    const items = document.querySelectorAll('.notification-item');
    items.forEach(item => {
        if (type === 'all') {
            item.style.display = 'flex';
        } else if (type === 'unread') {
            item.style.display = item.classList.contains('unread') ? 'flex' : 'none';
        } else if (item.dataset.type === type) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });

    showToast(`Lọc: ${type}`, 'info');
}

function markAllAsRead() {
    const notifs = JSON.parse(localStorage.getItem('notifications') || '[]');
    notifs.forEach(n => n.read = true);
    localStorage.setItem('notifications', JSON.stringify(notifs));
    renderNotifications();
    showToast('✅ Đã đánh dấu tất cả là đã đọc', 'success');
}

function clearNotifications() {
    if (confirm('Bạn chắc chắn muốn xóa tất cả thông báo?')) {
        localStorage.removeItem('notifications');
        renderNotifications();
        showToast('✅ Đã xóa tất cả thông báo', 'success');
    }
}

function timeAgo(d) {
    const diff = Math.floor((Date.now() - d.getTime()) / 1000);
    if (diff < 60) return `${diff} giây trước`;
    if (diff < 3600) return `${Math.floor(diff/60)} phút trước`;
    if (diff < 86400) return `${Math.floor(diff/3600)} giờ trước`;
    return `${Math.floor(diff/86400)} ngày trước`;
}

document.addEventListener('DOMContentLoaded', renderNotifications);