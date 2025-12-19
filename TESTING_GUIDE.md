# Testing Guide - Parking Smart Application

## Prerequisites

- XAMPP running (Apache + MySQL)
- Browser with localStorage enabled
- Access to `http://localhost/demo-parking-smart/`

---

## Test Scenarios

### **Scenario 1: User Registration**

1. Navigate to: `http://localhost/demo-parking-smart/clients/auth/register/index.html`
2. Fill in the form:
   - Full Name: `Nguyễn Văn A`
   - Username: `nguyenvana`
   - Email: `nguyenvana@example.com`
   - Phone: `0901234567`
   - Password: `password123`
   - Confirm: `password123`
3. Click "Đăng Ký"
4. **Expected**: Success message → Redirect to login page

---

### **Scenario 2: User Login**

1. On login page, enter credentials:
   - Username: `nguyenvana`
   - Password: `password123`
2. Click "Đăng Nhập"
3. **Expected**: 
   - Success toast
   - Redirect to main page
   - User data saved in `localStorage['user']`

---

### **Scenario 3: Browse Parking Lots**

1. From main page, click "🔍 Tìm Bãi"
2. Or navigate to: `http://localhost/demo-parking-smart/clients/parking_finder/index.html`
3. View the parking lots list
4. **Expected**: See 3 sample lots:
   - Bãi Trung Tâm Sài Gòn (15.000/giờ)
   - Bãi Bệnh Viện 115 (10.000/giờ)
   - Bãi Trường Chinh (12.000/giờ)

---

### **Scenario 4: Complete Booking**

#### Step 1: Select Parking Lot
1. Click "Đặt Chỗ" on any lot card
2. **Expected**:
   - Toast: "Đang chuyển đến trang đặt chỗ..."
   - Redirects to Reservation page
   - Lot details populated

#### Step 2: Make Reservation
1. On reservation page:
   - Select a parking slot (A1, A2, B1, etc.)
   - Enter Car Name: `Honda Civic`
   - Enter License Plate: `51A-12345`
   - Select Vehicle Type: `Ô Tô 4 Chỗ`
   - Set Check-in Date/Time: Today, 09:00
   - Set Check-out Date/Time: Today, 12:00
2. Click "Xác Nhận Đặt Chỗ"
3. **Expected**:
   - Success toast
   - Notification created
   - Redirects to payment page with `?reservationId=...`

#### Step 3: Process Payment
1. On payment page:
   - Select payment method (any option)
   - Click "Thanh Toán Ngay"
2. **Expected**:
   - "Processing..." toast
   - Success toast after 1.5s
   - Redirects to main page

#### Step 4: View Notification
1. Click "🔔 Thông Báo" from main page
2. **Expected**: See booking confirmation notification

---

## Browser DevTools Testing

### Check localStorage

Open browser DevTools (F12) → Application → Storage → Local Storage

**Should contain:**
```json
{
  "user": {
    "user_id": 1,
    "full_name": "Nguyễn Văn A",
    "user_name": "nguyenvana"
  },
  "reservations": [
    {
      "id": "res_1702978800000",
      "lotId": 1,
      "lotName": "Bãi Trung Tâm Sài Gòn",
      "slot": "A1",
      "carName": "Honda Civic",
      "plate": "51A-12345",
      "type": "Ô Tó 4 Chỗ",
      "checkIn": "2025-12-20 09:00:00",
      "checkOut": "2025-12-20 12:00:00",
      "total": 47250,
      "status": "paid",
      "createdAt": "2025-12-20T17:00:00.000Z"
    }
  ],
  "notifications": [
    {
      "id": "n_1702978800000",
      "type": "booking",
      "title": "✅ Đặt Chỗ Thành Công",
      "message": "Bạn đã đặt chỗ tại bãi 'Bãi Trung Tâm Sài Gòn' - A1. Tổng: 47.250 ₫",
      "time": "2025-12-20T17:00:00.000Z",
      "read": false
    }
  ]
}
```

---

## API Testing with curl

### Get Parking Lots
```bash
curl "http://localhost/demo-parking-smart/server/api/parking_lots.php?action=list"
```

### Register User
```bash
curl -X POST "http://localhost/demo-parking-smart/server/auth/register.php" \
  -d "full_name=Test User&username=testuser&email=test@example.com&password=pass123&phone=0901234567"
```

### Login
```bash
curl -X POST "http://localhost/demo-parking-smart/server/auth/login.php" \
  -d "user_name=testuser&password=pass123"
```

### Create Reservation
```bash
curl -X POST "http://localhost/demo-parking-smart/server/api/reservations.php" \
  -d "user_id=1&lot_id=1&slot_number=A1&vehicle_name=Honda&license_plate=51A-12345&vehicle_type=Car&check_in=2025-12-20 09:00:00&check_out=2025-12-20 12:00:00&total_price=47250"
```

### Create Payment
```bash
curl -X POST "http://localhost/demo-parking-smart/server/api/payments.php" \
  -d "reservation_id=1&user_id=1&amount=47250&payment_method=card"
```

---

## Database Verification

### Check Users Table
```sql
SELECT * FROM users;
```

### Check Reservations
```sql
SELECT * FROM reservations;
```

### Check Payments
```sql
SELECT * FROM payments;
```

### Check Notifications
```sql
SELECT * FROM notifications;
```

---

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| 403 Forbidden | Check XAMPP is running, correct folder permissions |
| Blank page | Check browser console (F12) for JS errors |
| localStorage not saving | Check browser privacy settings, not in incognito |
| Payment not saving to DB | Check user is logged in (user_id > 0 in localStorage) |
| Images not loading | Check image paths and that files exist in `clients/assets/img/` |
| Redirect not working | Check relative paths and that target page exists |

---

## Performance Checklist

- [ ] Page loads in < 2 seconds
- [ ] No console errors
- [ ] Responsive on mobile (375px)
- [ ] Responsive on tablet (768px)
- [ ] Responsive on desktop (1920px)
- [ ] Animations are smooth
- [ ] Toast notifications display correctly
- [ ] Form validation works
- [ ] Navigation links work

---

## Security Testing

- [x] Password is hashed (use `password_verify()`)
- [x] SQL queries use prepared statements
- [x] User input is sanitized with `trim()` and `intval()`
- [x] Email format validated on server
- [x] Phone number format validated
- [x] No sensitive data exposed in console

---

## End-to-End Flow Summary

```
START → Register/Login → Main Page → Parking Finder → 
Select Lot → Reservation Form → Select Slot → 
Payment → Success → Notification → END
```

All steps should work seamlessly with data persisting in both localStorage and database.

---

**Test Date**: 2025-12-19
**Status**: ✅ Ready for Testing
