<?php
header("Content-Type: application/json; charset=UTF-8");

include "../config/db.php";
include "../utils/response.php";

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $action = trim($_GET['action'] ?? '');

    if ($action === 'list') {
        // Get all parking lots
        $stmt = $conn->prepare("SELECT * FROM parking_lots ORDER BY name");
        $stmt->execute();
        $result = $stmt->get_result();
        $lots = [];
        
        while ($row = $result->fetch_assoc()) {
            $lots[] = $row;
        }
        
        jsonResponse("success", "Danh sách bãi xe", $lots);
    }
    else if ($action === 'detail') {
        $lot_id = intval($_GET['id'] ?? 0);
        
        if (!$lot_id) {
            jsonResponse("error", "Thiếu ID bãi xe");
        }

        $stmt = $conn->prepare("SELECT * FROM parking_lots WHERE id = ?");
        $stmt->bind_param("i", $lot_id);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result->num_rows > 0) {
            jsonResponse("success", "Chi tiết bãi xe", $result->fetch_assoc());
        } else {
            jsonResponse("error", "Không tìm thấy bãi xe");
        }
    }
    else {
        jsonResponse("error", "Action không hợp lệ");
    }
}
else {
    jsonResponse("error", "Chỉ chấp nhận phương thức GET");
}
?>
