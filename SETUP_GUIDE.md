# Parking Smart - Installation & Setup Guide

## System Requirements

- Windows/Mac/Linux with XAMPP installed
- PHP 7.4+
- MySQL 5.7+
- Modern web browser (Chrome, Firefox, Edge, Safari)

---

## Installation Steps

### 1. Extract Project

Extract `demo-parking-smart.zip` to:
```
C:\xampp\htdocs\demo-parking-smart\
```

### 2. Start XAMPP Services

**Windows:**
- Open XAMPP Control Panel
- Start **Apache** (port 80)
- Start **MySQL** (port 3306)

**Mac/Linux:**
```bash
sudo /Applications/XAMPP/xamppfiles/bin/mysql.server start
sudo /Applications/XAMPP/xamppfiles/bin/apache_ctl start
```

### 3. Create Database

Open phpMyAdmin: `http://localhost/phpmyadmin/`

1. Create new database: `parking_smart`
2. Select the database
3. Go to **Import** tab
4. Upload: `server/database/schema.sql`
5. Click **Go**

**Or via MySQL CLI:**
```bash
mysql -u root -p parking_smart < server/database/schema.sql
```

### 4. Verify Installation

Open browser and navigate to:
```
http://localhost/demo-parking-smart/clients/main/index.html
```

You should see the Parking Smart homepage.

---

## Folder Structure

```
demo-parking-smart/
├── clients/              # Frontend (HTML, CSS, JS)
│   ├── assets/
│   ├── css/
│   ├── js/
│   ├── auth/
│   ├── main/
│   ├── parking_finder/
│   ├── reservation/
│   ├── payment/
│   └── notification/
│
├── server/              # Backend (PHP, Database)
│   ├── auth/
│   ├── api/
│   ├── config/
│   ├── utils/
│   ├── database/
│   └── API_DOCUMENTATION.md
│
└── Docs/
    ├── PROJECT_SUMMARY.md
    ├── TESTING_GUIDE.md
    └── README.md
```

---

## Configuration

### Database Connection (server/config/db.php)

Default settings:
```php
$host = "localhost";
$user = "root";
$pass = "";              // Change if you have MySQL password
$dbname = "parking_smart";
```

If you have a MySQL password, edit this file:
```php
$pass = "your_password";
```

---

## First Time Setup Checklist

- [ ] XAMPP started (Apache + MySQL)
- [ ] Database created (`parking_smart`)
- [ ] Schema imported (tables created)
- [ ] Can access main page without errors
- [ ] Parking lots visible in parking_finder page
- [ ] Able to complete booking flow
- [ ] localStorage working (check DevTools)
- [ ] API endpoints responding

---

## Quick Start

### 1. Test Register & Login

1. Go to: `http://localhost/demo-parking-smart/clients/auth/register/index.html`
2. Create an account with any email
3. Login with those credentials

### 2. Test Parking Booking

1. Click "🔍 Tìm Bãi" from main page
2. Click "Đặt Chỗ" on any parking lot
3. Select a slot and fill the form
4. Submit the reservation
5. Process the payment

### 3. View Results

- Check localStorage in DevTools (F12)
- Check MySQL database via phpMyAdmin
- View notifications on notification page

---

## Troubleshooting

### Apache Won't Start
```
Error: Port 80 already in use
Solution: 
  1. Stop other web servers (IIS, nginx, etc.)
  2. Or change Apache port in httpd.conf
```

### MySQL Connection Failed
```
Error: "Connection refused"
Solution:
  1. Check MySQL is running
  2. Check username/password in db.php
  3. Restart MySQL service
```

### Pages Not Loading
```
Error: 404 Not Found
Solution:
  1. Check URL path is correct
  2. Check files exist in correct folder
  3. Clear browser cache (Ctrl+Shift+Del)
```

### JavaScript Errors
```
Error: Console shows red errors
Solution:
  1. Check browser console (F12)
  2. Check all script files are linked
  3. Check for syntax errors in JS files
```

### localStorage Not Working
```
Error: Data not persisting
Solution:
  1. Check browser privacy settings
  2. Not using Incognito mode
  3. Clear cookies and cache
  4. Disable browser extensions blocking storage
```

---

## Database Management

### Access phpMyAdmin

```
http://localhost/phpmyadmin/
Username: root
Password: (leave blank)
```

### View Data

After testing, check:
1. **users** - Registered users
2. **parking_lots** - Parking locations
3. **reservations** - Booking history
4. **payments** - Payment records
5. **notifications** - User notifications

### Reset Data

To start fresh:
```sql
-- Delete all reservations
DELETE FROM reservations;

-- Delete all payments
DELETE FROM payments;

-- Delete all notifications
DELETE FROM notifications;

-- Delete all users (except defaults)
DELETE FROM users WHERE id > 3;

-- Reset auto-increment
ALTER TABLE users AUTO_INCREMENT = 4;
ALTER TABLE reservations AUTO_INCREMENT = 1;
ALTER TABLE payments AUTO_INCREMENT = 1;
ALTER TABLE notifications AUTO_INCREMENT = 1;
```

---

## Development Tips

### Enable Debug Mode

Edit `server/api/reservations.php` and other files to add:
```php
error_log("Debug info: " . print_r($variable, true));
```

Check Apache error log:
```
C:\xampp\apache\logs\error.log
```

### Test API Directly

Use Postman or cURL:
```bash
curl -X GET "http://localhost/demo-parking-smart/server/api/parking_lots.php?action=list"
```

### Monitor Database Changes

```bash
# Monitor MySQL in real-time
mysql -u root parking_smart -e "WATCH SELECT * FROM reservations;"
```

---

## Deployment Checklist

Before going live:

- [ ] Change MySQL password
- [ ] Update `db.php` with production credentials
- [ ] Update API URLs to production domain
- [ ] Enable HTTPS
- [ ] Set up SSL certificate
- [ ] Configure CORS headers if needed
- [ ] Add rate limiting
- [ ] Enable logging
- [ ] Test on production server
- [ ] Set up backup procedure
- [ ] Document deployment process

---

## Support & Resources

- PHP Documentation: `https://www.php.net/docs.php`
- MySQL Documentation: `https://dev.mysql.com/doc/`
- XAMPP Documentation: `https://www.apachefriends.org/`
- MDN Web Docs: `https://developer.mozilla.org/`

---

**Last Updated**: 2025-12-19  
**Status**: ✅ Ready for Setup & Testing
