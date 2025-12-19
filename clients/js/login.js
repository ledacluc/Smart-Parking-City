document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const username = this.user_name.value.trim();
    const password = this.password.value.trim();

    if (!username || !password) {
        showToast('Vui lòng điền đầy đủ thông tin', 'error');
        return;
    }

    const formData = new FormData();
    formData.append('user_name', username);
    formData.append('password', password);

    try {
        const response = await fetch('/demo-parking-smart/server/auth/login.php', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        if (data.status === 'success') {
            // Store user info in localStorage
            localStorage.setItem('user', JSON.stringify(data.data));
            showToast('Đăng nhập thành công! 🎉', 'success');
            setTimeout(() => window.location.href = '../../main/index.html', 900);
        } else {
            showToast(data.message || 'Đăng nhập thất bại', 'error');
        }
    } catch (err) {
        console.error(err);
        showToast('Lỗi kết nối server', 'error');
    }
});