<?php
header("Content-Type: application/json; charset=UTF-8");

include "../config/db.php";
include "../utils/response.php";

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    // Create notification
    $user_id = intval($_POST['user_id'] ?? 0);
    $type = trim($_POST['type'] ?? '');
    $title = trim($_POST['title'] ?? '');
    $message = trim($_POST['message'] ?? '');

    if (!$user_id || !$type || !$title || !$message) {
        jsonResponse("error", "Thiếu thông tin bắt buộc");
    }

    $stmt = $conn->prepare("INSERT INTO notifications (user_id, type, title, message, is_read) VALUES (?, ?, ?, ?, 0)");
    
    if (!$stmt) {
        jsonResponse("error", "Lỗi: " . $conn->error);
    }

    $stmt->bind_param("isss", $user_id, $type, $title, $message);

    if ($stmt->execute()) {
        jsonResponse("success", "Tạo thông báo thành công", ["notification_id" => $stmt->insert_id]);
    } else {
        jsonResponse("error", "Lỗi khi lưu: " . $stmt->error);
    }
} 
else if ($method === 'GET') {
    $action = trim($_GET['action'] ?? '');
    $user_id = intval($_GET['user_id'] ?? 0);

    if (!$user_id) {
        jsonResponse("error", "Thiếu user_id");
    }

    if ($action === 'list') {
        // Get all notifications
        $stmt = $conn->prepare("SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC");
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        $notifications = [];
        
        while ($row = $result->fetch_assoc()) {
            $notifications[] = $row;
        }
        
        jsonResponse("success", "Lấy danh sách thông báo", $notifications);
    } 
    else if ($action === 'mark_read') {
        $notif_id = intval($_GET['notification_id'] ?? 0);
        
        if (!$notif_id) {
            jsonResponse("error", "Thiếu notification_id");
        }

        $stmt = $conn->prepare("UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?");
        $stmt->bind_param("ii", $notif_id, $user_id);
        
        if ($stmt->execute()) {
            jsonResponse("success", "Đánh dấu thông báo là đã đọc");
        } else {
            jsonResponse("error", "Lỗi: " . $stmt->error);
        }
    }
    else {
        jsonResponse("error", "Action không hợp lệ");
    }
}
else {
    jsonResponse("error", "Phương thức không được hỗ trợ");
}
?>
