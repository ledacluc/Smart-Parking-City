let slideIndex = 0;

function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    if (index >= slides.length) slideIndex = 0;
    if (index < 0) slideIndex = slides.length - 1;

    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
}

function currentSlide(index) {
    slideIndex = index;
    showSlide(slideIndex);
}

function nextSlide() {
    slideIndex++;
    showSlide(slideIndex);
}

// Auto-rotate slideshow every 1 second
setInterval(nextSlide, 1000);

function searchParking() {
    const keyword = document.getElementById('searchInput').value;
    if (keyword.trim()) {
        showToast(`Tìm kiếm: "${keyword}"`, 'info');
    }
}

function viewDetails(lotId) {
    showToast(`Xem chi tiết bãi xe #${lotId}`, 'info');
}

function book(lotId) {
    showToast(`Đặt chỗ tại bãi xe #${lotId}`, 'success');
}

// Logout functionality
function logout() {
    localStorage.removeItem('user');
    showToast('Đã đăng xuất thành công!', 'success');
    setTimeout(() => {
        window.location.href = '../auth/login/index.html';
    }, 800);
}

// Attach logout to all buttons with btn-logout class
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.btn-logout').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    });
});