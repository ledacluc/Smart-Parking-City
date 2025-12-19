// Reservation page script extracted and organized
let selectedSlot = null;
let pricePerHour = 15000;

const today = new Date().toISOString().split('T')[0];

function formatCurrency(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' ₫';
}

function parseDateTime(dateStr, timeStr) {
    if (!dateStr || !timeStr) return null;
    const parts = dateStr.split('-');
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    const [hh, mm] = timeStr.split(':').map(Number);
    dt.setHours(hh, mm, 0, 0);
    return dt;
}

function calculateHours(checkInDate, checkInTime, checkOutDate, checkOutTime) {
    const start = parseDateTime(checkInDate, checkInTime);
    const end = parseDateTime(checkOutDate, checkOutTime);
    if (!start || !end || end <= start) return 1;
    const diff = (end - start) / (1000 * 60 * 60);
    return Math.max(1, Math.ceil(diff));
}

function updatePrice() {
    const checkInDate = document.getElementById('checkInDate').value;
    const checkInTime = document.getElementById('checkInTime').value;
    const checkOutDate = document.getElementById('checkOutDate').value;
    const checkOutTime = document.getElementById('checkOutTime').value;

    const hours = calculateHours(checkInDate, checkInTime, checkOutDate, checkOutTime);
    const fee = Math.round(pricePerHour * hours * 0.05);
    const total = pricePerHour * hours + fee;

    document.getElementById('priceDuration').textContent = `${hours} giờ`;
    document.getElementById('pricePerHour').innerHTML = `<strong>${formatCurrency(pricePerHour)}</strong>`;
    document.getElementById('priceFee').innerHTML = `<strong>${formatCurrency(fee)}</strong>`;
    document.getElementById('priceTotal').textContent = formatCurrency(total);
}

function loadPending() {
    const pending = localStorage.getItem('pendingReservation');
    if (!pending) return;
    try {
        const p = JSON.parse(pending);
        pricePerHour = p.pricePerHour || pricePerHour;

        const lotNameEl = document.querySelector('.lot-name');
        if (lotNameEl) lotNameEl.textContent = p.lotName || 'Bãi đỗ';

        const lotLocEl = document.querySelector('.lot-location');
        if (lotLocEl) lotLocEl.textContent = `📍 ${p.address || ''}`;

        const statValues = document.querySelectorAll('.lot-stats-row .stat .stat-value');
        if (statValues && statValues.length > 0) {
            statValues[0].textContent = `${p.free||'--'}/${p.total||'--'}`;
            if (statValues.length > 1) statValues[1].textContent = formatCurrency(pricePerHour);
        }

        updatePrice();
    } catch (e) {
        console.error('loadPending parse error', e);
    }
}

function selectSlot(element, slotId) {
    if (selectedSlot) selectedSlot.classList.remove('selected');
    element.classList.add('selected');
    selectedSlot = element;
    document.getElementById('selectedSlot').textContent = `Chỗ đỗ: ${slotId}`;
    showToast(`Đã chọn chỗ ${slotId}`, 'success');
    updatePrice();
}

function submitReservation(event) {
    event.preventDefault();

    if (!selectedSlot) {
        showToast('Vui lòng chọn chỗ đỗ xe', 'error');
        return;
    }

    const carName = document.getElementById('carName').value;
    const plate = document.getElementById('licensePlate').value;
    const type = document.getElementById('vehicleType').value;
    const checkInDate = document.getElementById('checkInDate').value;
    const checkInTime = document.getElementById('checkInTime').value;
    const checkOutDate = document.getElementById('checkOutDate').value;
    const checkOutTime = document.getElementById('checkOutTime').value;

    const pendingReservation = JSON.parse(localStorage.getItem('pendingReservation') || '{}');
    const lotId = pendingReservation.lotId || null;
    const lotName = pendingReservation.lotName || document.querySelector('.lot-name').textContent;

    const hours = calculateHours(checkInDate, checkInTime, checkOutDate, checkOutTime);
    const fee = Math.round(pricePerHour * hours * 0.05);
    const total = pricePerHour * hours + fee;

    const slotNumber = document.getElementById('selectedSlot').textContent.replace('Chỗ đỗ: ', '') || null;

    // Get current user from localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userId = user.user_id || 0;

    // First save locally for offline support
    const reservation = {
        id: 'res_' + Date.now(),
        lotId,
        lotName,
        slot: slotNumber,
        carName,
        plate,
        type,
        checkIn: checkInDate + ' ' + checkInTime,
        checkOut: checkOutDate + ' ' + checkOutTime,
        total,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    const existing = JSON.parse(localStorage.getItem('reservations') || '[]');
    existing.unshift(reservation);
    localStorage.setItem('reservations', JSON.stringify(existing));

    // Try to send to server if user is logged in
    if (userId > 0) {
        const formData = new FormData();
        formData.append('user_id', userId);
        formData.append('lot_id', lotId);
        formData.append('slot_number', slotNumber);
        formData.append('vehicle_name', carName);
        formData.append('license_plate', plate);
        formData.append('vehicle_type', type);
        formData.append('check_in', checkInDate + ' ' + checkInTime);
        formData.append('check_out', checkOutDate + ' ' + checkOutTime);
        formData.append('total_price', total);

        fetch('/demo-parking-smart/server/api/reservations.php', {
            method: 'POST',
            body: formData
        }).then(r => r.json()).catch(err => console.log('Server save failed:', err));
    }

    // Create notification
    const notif = {
        id: 'n_' + Date.now(),
        type: 'booking',
        title: '✅ Đặt Chỗ Thành Công',
        message: `Bạn đã đặt chỗ tại bãi "${lotName}" - ${slotNumber}. Tổng: ${formatCurrency(total)}`,
        time: new Date().toISOString(),
        read: false
    };
    const notifs = JSON.parse(localStorage.getItem('notifications') || '[]');
    notifs.unshift(notif);
    localStorage.setItem('notifications', JSON.stringify(notifs));

    localStorage.removeItem('pendingReservation');

    showToast('Đặt chỗ thành công — chuyển tới thanh toán...', 'success');

    setTimeout(() => {
        window.location.href = `../payment/index.html?reservationId=${reservation.id}`;
    }, 900);
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('checkInDate').setAttribute('min', today);
    document.getElementById('checkOutDate').setAttribute('min', today);
    document.getElementById('checkInDate').value = today;
    document.getElementById('checkOutDate').value = today;

    document.getElementById('checkInDate').addEventListener('change', updatePrice);
    document.getElementById('checkInTime').addEventListener('change', updatePrice);
    document.getElementById('checkOutDate').addEventListener('change', updatePrice);
    document.getElementById('checkOutTime').addEventListener('change', updatePrice);

    // Attach click listeners to slots instead of using onclick
    document.querySelectorAll('.slot').forEach(slot => {
        slot.addEventListener('click', () => {
            if (!slot.classList.contains('occupied')) {
                selectSlot(slot, slot.textContent.trim());
            }
        });
    });

    const form = document.getElementById('reservationForm');
    if (form) form.addEventListener('submit', submitReservation);

    loadPending();
});

// Expose for backward compatibility with any inline onclick (though we're removing them)
window.selectSlot = selectSlot;