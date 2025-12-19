# Parking Smart - Server API Documentation

## Base URL
```
http://localhost/demo-parking-smart/server
```

## Authentication
Currently using client-side localStorage for session management. Future versions should implement JWT.

---

## API Endpoints

### 1. Authentication

#### Register User
**Endpoint:** `POST /auth/register.php`

**Request:**
```
POST /auth/register.php
Content-Type: application/x-www-form-urlencoded

full_name=Nguyen Van A
username=nguyenvana
email=nguyenvana@email.com
password=password123
phone=0901234567
```

**Response (Success):**
```json
{
  "status": "success",
  "message": "Đăng ký thành công",
  "data": null
}
```

**Response (Error):**
```json
{
  "status": "error",
  "message": "Email đã tồn tại",
  "data": null
}
```

#### Login User
**Endpoint:** `POST /auth/login.php`

**Request:**
```
POST /auth/login.php
Content-Type: application/x-www-form-urlencoded

user_name=nguyenvana
password=password123
```

**Response (Success):**
```json
{
  "status": "success",
  "message": "Đăng nhập thành công",
  "data": {
    "user_id": 1,
    "full_name": "Nguyen Van A",
    "user_name": "nguyenvana"
  }
}
```

---

### 2. Parking Lots

#### Get All Parking Lots
**Endpoint:** `GET /api/parking_lots.php?action=list`

**Response:**
```json
{
  "status": "success",
  "message": "Danh sách bãi xe",
  "data": [
    {
      "id": 1,
      "name": "Bãi Trung Tâm Sài Gòn",
      "address": "123 Lê Lợi, Quận 1",
      "total_slots": 200,
      "available_slots": 45,
      "price_per_hour": 15000,
      "rating": 4.0
    }
  ]
}
```

#### Get Parking Lot Detail
**Endpoint:** `GET /api/parking_lots.php?action=detail&id=1`

**Response:**
```json
{
  "status": "success",
  "message": "Chi tiết bãi xe",
  "data": {
    "id": 1,
    "name": "Bãi Trung Tâm Sài Gòn",
    "address": "123 Lê Lợi, Quận 1",
    "total_slots": 200,
    "available_slots": 45,
    "price_per_hour": 15000,
    "rating": 4.0
  }
}
```

---

### 3. Reservations

#### Create Reservation
**Endpoint:** `POST /api/reservations.php`

**Request:**
```
POST /api/reservations.php
Content-Type: application/x-www-form-urlencoded

user_id=1
lot_id=1
slot_number=A1
vehicle_name=Honda Civic
license_plate=51A-12345
vehicle_type=Ô Tô 4 Chỗ
check_in=2025-12-20 09:00:00
check_out=2025-12-20 12:00:00
total_price=47250
```

**Response (Success):**
```json
{
  "status": "success",
  "message": "Đặt chỗ thành công",
  "data": {
    "reservation_id": 1
  }
}
```

#### Get Reservation Details
**Endpoint:** `GET /api/reservations.php?id=1`

**Response:**
```json
{
  "status": "success",
  "message": "Lấy thông tin đặt chỗ",
  "data": {
    "id": 1,
    "user_id": 1,
    "lot_id": 1,
    "slot_number": "A1",
    "vehicle_name": "Honda Civic",
    "license_plate": "51A-12345",
    "check_in": "2025-12-20 09:00:00",
    "check_out": "2025-12-20 12:00:00",
    "total_price": 47250,
    "status": "confirmed"
  }
}
```

---

### 4. Payments

#### Create Payment
**Endpoint:** `POST /api/payments.php`

**Request:**
```
POST /api/payments.php
Content-Type: application/x-www-form-urlencoded

reservation_id=1
user_id=1
amount=47250
payment_method=card
```

**Response (Success):**
```json
{
  "status": "success",
  "message": "Thanh toán thành công",
  "data": {
    "transaction_id": "TRX_20251220120530_1234",
    "reservation_id": 1
  }
}
```

#### Get Payment Details
**Endpoint:** `GET /api/payments.php?reservation_id=1`

**Response:**
```json
{
  "status": "success",
  "message": "Lấy thông tin thanh toán",
  "data": {
    "id": 1,
    "reservation_id": 1,
    "amount": 47250,
    "payment_method": "card",
    "transaction_id": "TRX_20251220120530_1234",
    "status": "completed"
  }
}
```

---

### 5. Notifications

#### Get User Notifications
**Endpoint:** `GET /api/notifications.php?action=list&user_id=1`

**Response:**
```json
{
  "status": "success",
  "message": "Lấy danh sách thông báo",
  "data": [
    {
      "id": 1,
      "user_id": 1,
      "type": "booking",
      "title": "✅ Đặt Chỗ Thành Công",
      "message": "Bạn đã đặt chỗ tại bãi 'Bãi Trung Tâm Sài Gòn'",
      "is_read": false,
      "created_at": "2025-12-20 12:30:00"
    }
  ]
}
```

#### Create Notification
**Endpoint:** `POST /api/notifications.php`

**Request:**
```
POST /api/notifications.php
Content-Type: application/x-www-form-urlencoded

user_id=1
type=booking
title=✅ Đặt Chỗ Thành Công
message=Bạn đã đặt chỗ tại bãi 'Bãi Trung Tâm Sài Gòn'
```

#### Mark Notification as Read
**Endpoint:** `GET /api/notifications.php?action=mark_read&user_id=1&notification_id=1`

**Response:**
```json
{
  "status": "success",
  "message": "Đánh dấu thông báo là đã đọc",
  "data": null
}
```

---

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    user_name VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL
);
```

### Parking Lots Table
```sql
CREATE TABLE parking_lots (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    total_slots INT DEFAULT 100,
    available_slots INT DEFAULT 100,
    price_per_hour INT DEFAULT 15000,
    rating FLOAT DEFAULT 0
);
```

### Reservations Table
```sql
CREATE TABLE reservations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    lot_id INT NOT NULL,
    slot_number VARCHAR(50),
    vehicle_name VARCHAR(255),
    license_plate VARCHAR(20),
    vehicle_type VARCHAR(100),
    check_in DATETIME NOT NULL,
    check_out DATETIME NOT NULL,
    total_price INT,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (lot_id) REFERENCES parking_lots(id)
);
```

### Payments Table
```sql
CREATE TABLE payments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reservation_id INT NOT NULL,
    user_id INT NOT NULL,
    amount INT NOT NULL,
    payment_method VARCHAR(50),
    transaction_id VARCHAR(255) UNIQUE,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reservation_id) REFERENCES reservations(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Notifications Table
```sql
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    type VARCHAR(50),
    title VARCHAR(255),
    message TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

---

## Error Responses

All error responses follow this format:
```json
{
  "status": "error",
  "message": "Error description",
  "data": null
}
```

Common error messages:
- `"Chỉ chấp nhận phương thức POST"` - Wrong HTTP method
- `"Vui lòng điền đầy đủ thông tin"` - Missing required fields
- `"Email đã tồn tại"` - Email already registered
- `"Tên đăng nhập không tồn tại"` - Username not found
- `"Mật khẩu không đúng"` - Wrong password

---

## Testing with cURL

Register a user:
```bash
curl -X POST http://localhost/demo-parking-smart/server/auth/register.php \
  -d "full_name=Test User&username=testuser&email=test@example.com&password=pass123&phone=0901234567"
```

Login:
```bash
curl -X POST http://localhost/demo-parking-smart/server/auth/login.php \
  -d "user_name=testuser&password=pass123"
```

Get parking lots:
```bash
curl http://localhost/demo-parking-smart/server/api/parking_lots.php?action=list
```

Create reservation:
```bash
curl -X POST http://localhost/demo-parking-smart/server/api/reservations.php \
  -d "user_id=1&lot_id=1&slot_number=A1&vehicle_name=Honda&license_plate=51A-12345&vehicle_type=Car&check_in=2025-12-20 09:00:00&check_out=2025-12-20 12:00:00&total_price=47250"
```
