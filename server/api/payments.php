<?php
header("Content-Type: application/json; charset=UTF-8");

include "../config/db.php";
include "../utils/response.php";

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    // Create payment
    $reservation_id = intval($_POST['reservation_id'] ?? 0);
    $user_id = intval($_POST['user_id'] ?? 0);
    $amount = intval($_POST['amount'] ?? 0);
    $payment_method = trim($_POST['payment_method'] ?? '');

    if (!$reservation_id || !$user_id || !$amount || !$payment_method) {
        jsonResponse("error", "Thiếu thông tin bắt buộc");
    }

    // Generate transaction ID
    $transaction_id = "TRX_" . date("YmdHis") . "_" . rand(1000, 9999);

    $stmt = $conn->prepare("INSERT INTO payments (reservation_id, user_id, amount, payment_method, transaction_id, status) VALUES (?, ?, ?, ?, ?, 'completed')");
    
    if (!$stmt) {
        jsonResponse("error", "Lỗi: " . $conn->error);
    }

    $stmt->bind_param("iisss", $reservation_id, $user_id, $amount, $payment_method, $transaction_id);

    if ($stmt->execute()) {
        // Update reservation status to paid
        $update = $conn->prepare("UPDATE reservations SET status = 'paid' WHERE id = ?");
        $update->bind_param("i", $reservation_id);
        $update->execute();

        jsonResponse("success", "Thanh toán thành công", [
            "transaction_id" => $transaction_id,
            "reservation_id" => $reservation_id
        ]);
    } else {
        jsonResponse("error", "Lỗi khi lưu: " . $stmt->error);
    }
} 
else if ($method === 'GET') {
    // Get payment by reservation ID
    $res_id = intval($_GET['reservation_id'] ?? 0);
    
    if (!$res_id) {
        jsonResponse("error", "Thiếu ID đặt chỗ");
    }

    $stmt = $conn->prepare("SELECT * FROM payments WHERE reservation_id = ?");
    $stmt->bind_param("i", $res_id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        jsonResponse("success", "Lấy thông tin thanh toán", $result->fetch_assoc());
    } else {
        jsonResponse("error", "Không tìm thấy thanh toán");
    }
}
else {
    jsonResponse("error", "Phương thức không được hỗ trợ");
}
?>
