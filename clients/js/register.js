// Password strength indicator
document.getElementById('password').addEventListener('input', function() {
    const password = this.value;
    const strengthBars = document.querySelectorAll('.strength-bar');
    const strength = calculatePasswordStrength(password);

    strengthBars.forEach((bar, index) => {
        bar.classList.remove('weak', 'medium', 'strong');
        if (index < strength) {
            bar.classList.add(strength === 1 ? 'weak' : strength === 2 ? 'medium' : 'strong');
        }
    });
});

function calculatePasswordStrength(password) {
    if (password.length < 6) return 1;
    if (password.length < 10) return 2;
    return 3;
}

// Form submission
document.getElementById('registerForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const password = this.password.value;
    const passwordConfirm = this.password_confirm.value;

    if (password !== passwordConfirm) {
        showToast('Mật khẩu xác nhận không khớp', 'error');
        return;
    }

    if (password.length < 6) {
        showToast('Mật khẩu phải có ít nhất 6 ký tự', 'error');
        return;
    }

    const formData = new FormData();
    formData.append('full_name', this.full_name.value);
    formData.append('username', this.username.value);
    formData.append('email', this.email.value);
    formData.append('phone', this.phone.value);
    formData.append('password', password);

    try {
        const response = await fetch('/demo-parking-smart/server/auth/register.php', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (data.status === 'success') {
            showToast('Đăng ký thành công! Chuyển hướng...', 'success');
            setTimeout(() => {
                window.location.href = '../login/index.html';
            }, 1500);
        } else {
            showToast(data.message || 'Đăng ký thất bại', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showToast('Lỗi kết nối server', 'error');
    }
});