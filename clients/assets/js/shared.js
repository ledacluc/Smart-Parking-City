/* Shared JavaScript Utilities */

function showToast(message, type = 'info', duration = 1000) {
    let container = document.querySelector('.toast-container');

    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle',
        warning: 'fas fa-exclamation-triangle'
    };

    toast.innerHTML = `
        <i class="${icons[type] || icons.info}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => toast.remove(), 100);
    }, duration);
}

function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price);
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);

    if (seconds < 60) return 'Vừa xong';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} phút trước`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} giờ trước`;
    return `${Math.floor(seconds / 86400)} ngày trước`;
}

// Logout function
function logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('pendingReservation');
    showToast('Đã đăng xuất thành công!', 'success');
    setTimeout(() => {
        window.location.href = '../auth/login/index.html';
    }, 800);
}

// Initialize logout buttons on all pages
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href*="login/index.html"]').forEach(link => {
        link.addEventListener('click', (e) => {
            // Check if user is logged in
            const user = localStorage.getItem('user');
            if (user) {
                e.preventDefault();
                logout();
            }
        });
    });
});