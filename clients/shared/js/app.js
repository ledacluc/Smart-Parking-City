// Shared client JS helpers
// Shared client JS helpers
// POST form data (FormData) to server and parse JSON
async function postForm(url, formData) {
    const res = await fetch(url, {
        method: 'POST',
        body: formData
    });
    return res.json();
}

// Login helper used by pages that include <form data-role="login">
async function submitLogin(e) {
    e.preventDefault();
    const form = e.target;
    const fd = new FormData(form);
    try {
        const resp = await postForm('/demo-parking-smart/server/auth/login.php', fd);
        // server returns { status: 'success'|'error', message, data }
        if (resp && (resp.status === 'success' || resp.success === true)) {
            // redirect to main UI
            window.location.href = '/demo-parking-smart/clients/main/index.html';
        } else {
            showToast(resp.message || 'Đăng nhập thất bại', 'error');
        }
    } catch (err) {
        console.error(err);
        showToast('Lỗi mạng, không thể kết nối server', 'error');
    }
}

// Utility to attach to forms
function attachFormHandlers() {
    const loginForm = document.querySelector('form[data-role="login"]');
    if (loginForm) loginForm.addEventListener('submit', submitLogin);
}

// Toast helper
function showToast(message, type = 'success', timeout = 1000) {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }
    const t = document.createElement('div');
    t.className = 'toast ' + (type === 'error' ? 'error' : 'success');
    t.textContent = message;
    container.appendChild(t);
    setTimeout(() => {
        t.classList.add('hide');
        t.style.opacity = '0';
        setTimeout(() => t.remove(), 400);
    }, timeout);
}

document.addEventListener('DOMContentLoaded', attachFormHandlers);