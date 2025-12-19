# Demo Parking Smart - Ứng dụng đỗ xe thông minh

Một ứng dụng web hiện đại giúp tìm kiếm, đặt chỗ và thanh toán phí đỗ xe với giao diện đẹp và responsive.

## 🎯 Tính năng chính

- ✅ **Đăng nhập / Đăng ký** — Quản lý tài khoản người dùng
- ✅ **Tìm kiếm bãi xe** — Xem danh sách bãi xe và tình trạng chỗ trống
- ✅ **Đặt chỗ** — Chọn bãi, ô đỗ xe và biển số
- ✅ **Thanh toán** — Tính phí, chọn phương thức thanh toán
- ✅ **Quản lý thông báo** — Xem thông báo từ hệ thống
- ✅ **Responsive Design** — Tương thích desktop, tablet, mobile
- ✅ **Giao diện modern** — Xanh ánh dương (#0d6efd), toast thông báo, animation

---

## 📋 Yêu cầu

- **PHP** 7.4+
- **MySQL** 5.7+
- **Apache** (qua XAMPP)
- **Browser** hiện đại (Chrome, Firefox, Edge, Safari)

---

## 🚀 Cách cài đặt & chạy

### 1. **Chuẩn bị XAMPP**

```bash
# Tải XAMPP từ: https://www.apachefriends.org/
# Sau khi cài đặt, khởi động:
# - Apache
# - MySQL
```

### 2. **Tạo Database**

Mở **phpMyAdmin** (http://localhost/phpmyadmin) và chạy SQL sau:

```sql
CREATE DATABASE parking_smart CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE parking_smart;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  user_name VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### 3. **Đặt dự án vào đúng vị trí**

Dự án nằm tại: `C:\xampp\htdocs\demo-parking-smart\`

### 4. **Chạy trên localhost**

#### **Trang đăng nhập:**
```
http://localhost/demo-parking-smart/clients/login_UI/login/login.html
```

#### **Trang đăng ký:**
```
http://localhost/demo-parking-smart/clients/login_UI/sign_up_UI/sign_up.html
```

#### **Trang chính (sau login):**
```
http://localhost/demo-parking-smart/clients/Main_UI/main.html
```

---

## 🔐 Thông tin đăng nhập

Sau khi tạo tài khoản qua trang **Đăng ký**, bạn có thể:
1. Nhập **Tên đăng nhập**, **Email**, **Mật khẩu** (6+ ký tự)
2. Nhấn **Đăng ký**
3. Đăng nhập bằng tên đăng nhập và mật khẩu vừa tạo

---

## 📱 Tính năng Responsive

Dự án hỗ trợ tốt trên:
- 📺 **Desktop** (1024px+)
- 📱 **Tablet** (768px - 1024px)
- 📞 **Mobile** (< 768px)

---

## 🎨 Kiến trúc giao diện

### **Màu sắc chủ đạo**
- **Xanh ánh dương**: `#0d6efd` (accent)
- **Xanh đậm**: `#0b5ed7` (accent-dark)  
- **Xanh nhạt**: `#eef4ff` (accent-light)

### **Thư mục CSS & JS chung**
```
clients/shared/css/style.css  — CSS biến toàn cục, utility, toast
clients/shared/js/app.js      — Helper postForm(), showToast()
```

---

## 🛠️ Troubleshooting

| Lỗi | Nguyên nhân | Giải pháp |
|-----|----------|----------|
| "Không thể kết nối server" | Apache/MySQL chưa chạy | Bật XAMPP → Apache + MySQL |
| "Email đã tồn tại" | Email/username trùng | Dùng email/username khác |
| CSS không load | Đường dẫn sai | Kiểm tra href="/demo-parking-smart/..." |
| 404 Not Found | File không tồn tại | Kiểm tra cấu trúc thư mục |

---

## 📚 Cấu trúc dự án

```
demo-parking-smart/
├── clients/              # Frontend
│   ├── login_UI/        # Đăng nhập, đăng ký
│   ├── Main_UI/         # Trang chính
│   ├── Parking_Finder/  # Tìm bãi
│   ├── Reservation/     # Đặt chỗ
│   ├── payment/         # Thanh toán
│   ├── Notification/    # Thông báo
│   └── shared/          # Shared CSS & JS
├── server/              # Backend API
│   ├── auth/           # Login, Register
│   ├── config/         # DB config
│   └── utils/          # Response helper
└── README.md
```

---

✨ **Version:** 1.0 MVP | **Ngày:** 19/12/2025