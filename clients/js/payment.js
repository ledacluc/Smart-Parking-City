// Payment page script extracted from inline <script>
function selectPaymentMethod(method, element) {
    // Hide all forms
    document.querySelectorAll('.card-form').forEach(form => {
        form.classList.remove('active');
    });

    // Show relevant form
    if (method === 'card' || method === 'debit') {
        document.getElementById('cardForm').classList.add('active');
    }
}

function processPayment() {
    const method = document.querySelector('input[name="paymentMethod"]:checked').value;
    const methodNames = {
        card: 'Thẻ Tín Dụng',
        debit: 'Thẻ Ghi Nợ',
        ewallet: 'Ví Điện Tử',
        transfer: 'Chuyển Khoản',
        cash: 'Tiền Mặt'
    };

    showToast(`Đang xử lý thanh toán bằng ${methodNames[method]}...`, 'info');

    // Get reservation ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const reservationId = urlParams.get('reservationId');

    // Get user from localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.user_id || 0;

    // Get reservation from localStorage to get amount
    const reservations = JSON.parse(localStorage.getItem('reservations') || '[]');
    const reservation = reservations.find(r => r.id === reservationId);
    const amount = reservation?.total || 0;

    setTimeout(() => {
        // Try to send payment to server if user is logged in
        if (userId > 0 && reservationId && amount > 0) {
            const formData = new FormData();
            formData.append('reservation_id', reservationId.replace('res_', ''));
            formData.append('user_id', userId);
            formData.append('amount', amount);
            formData.append('payment_method', method);

            fetch('/demo-parking-smart/server/api/payments.php', {
                method: 'POST',
                body: formData
            }).then(r => r.json()).catch(err => console.log('Server payment save failed:', err));
        }

        // Update reservation status locally
        if (reservation) {
            reservation.status = 'paid';
            const idx = reservations.findIndex(r => r.id === reservationId);
            if (idx >= 0) {
                reservations[idx] = reservation;
                localStorage.setItem('reservations', JSON.stringify(reservations));
            }
        }

        showToast('✅ Thanh toán thành công! Hãy giữ biên nhận.', 'success');

        // Redirect to main page
        setTimeout(() => {
            window.location.href = '../main/index.html';
        }, 1200);
    }, 1500);
}

function goBack() {
    window.history.back();
}