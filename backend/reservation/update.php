<?php
require_once __DIR__ . '/../config/db.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['id'], $data['status'])) {
    jsonResponse(['error' => 'กรุณาระบุ ID และ สถานะ'], 400);
}

$id = (int)$data['id'];
$status = $data['status'];
$allowedStatuses = ['approved', 'rejected', 'completed', 'cancelled'];

if (!in_array($status, $allowedStatuses)) {
    jsonResponse(['error' => 'สถานะไม่ถูกต้อง'], 400);
}

// Admin can approve/reject/complete, User can cancel own
if (isset($_SESSION['admin_id'])) {
    $stmt = $pdo->prepare("UPDATE reservations SET status = ? WHERE id = ?");
    $stmt->execute([$status, $id]);
} elseif (isset($_SESSION['user_id'])) {
    if ($status !== 'cancelled') {
        jsonResponse(['error' => 'คุณสามารถยกเลิกการจองได้เท่านั้น'], 403);
    }
    $stmt = $pdo->prepare("UPDATE reservations SET status = ? WHERE id = ? AND user_id = ?");
    $stmt->execute([$status, $id, $_SESSION['user_id']]);
} else {
    jsonResponse(['error' => 'กรุณาเข้าสู่ระบบ'], 401);
}

if ($stmt->rowCount() === 0) {
    jsonResponse(['error' => 'ไม่พบการจอง หรือไม่มีสิทธิ์'], 404);
}

jsonResponse(['message' => 'อัพเดทสถานะสำเร็จ', 'status' => $status]);
