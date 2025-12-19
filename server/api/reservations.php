<?php
header("Content-Type: application/json; charset=UTF-8");

include "../config/db.php";
include "../utils/response.php";

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    // Create reservation
    $user_id = intval($_POST['user_id'] ?? 0);
    $lot_id = intval($_POST['lot_id'] ?? 0);
    $slot_number = trim($_POST['slot_number'] ?? '');
    $vehicle_name = trim($_POST['vehicle_name'] ?? '');
    $license_plate = trim($_POST['license_plate'] ?? '');
    $vehicle_type = trim($_POST['vehicle_type'] ?? '');
    $check_in = trim($_POST['check_in'] ?? '');
    $check_out = trim($_POST['check_out'] ?? '');
    $total_price = intval($_POST['total_price'] ?? 0);

    if (!$user_id || !$lot_id || !$slot_number || !$check_in || !$check_out || !$total_price) {
        jsonResponse("error", "Thiếu thông tin bắt buộc");
    }

    // Calculate duration
    $check_in_dt = new DateTime($check_in);
    $check_out_dt = new DateTime($check_out);
    $duration = intval($check_in_dt->diff($check_out_dt)->h);

    $stmt = $conn->prepare("INSERT INTO reservations (user_id, lot_id, slot_number, vehicle_name, license_plate, vehicle_type, check_in, check_out, duration_hours, total_price, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed')");
    
    if (!$stmt) {
        jsonResponse("error", "Lỗi: " . $conn->error);
    }

    $stmt->bind_param("iisssssii", $user_id, $lot_id, $slot_number, $vehicle_name, $license_plate, $vehicle_type, $check_in, $check_out, $duration, $total_price);

    if ($stmt->execute()) {
        $res_id = $stmt->insert_id;
        jsonResponse("success", "Đặt chỗ thành công", ["reservation_id" => $res_id]);
    } else {
        jsonResponse("error", "Lỗi khi lưu: " . $stmt->error);
    }
} 
else if ($method === 'GET') {
    // Get reservation by ID
    $res_id = intval($_GET['id'] ?? 0);
    
    if (!$res_id) {
        jsonResponse("error", "Thiếu ID đặt chỗ");
    }

    $stmt = $conn->prepare("SELECT * FROM reservations WHERE id = ?");
    $stmt->bind_param("i", $res_id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        jsonResponse("success", "Lấy thông tin đặt chỗ", $result->fetch_assoc());
    } else {
        jsonResponse("error", "Không tìm thấy đặt chỗ");
    }
}
else {
    jsonResponse("error", "Phương thức không được hỗ trợ");
}
?>
