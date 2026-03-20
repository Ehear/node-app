<?php
require_once __DIR__ . '/../config/db.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['message'])) {
    jsonResponse(['error' => 'กรุณาพิมพ์ข้อความ'], 400);
}

$message = trim($data['message']);

if (empty($message)) {
    jsonResponse(['error' => 'ข้อความไม่สามารถว่างได้'], 400);
}

if (isset($_SESSION['admin_id'])) {
    $senderId = $_SESSION['admin_id'];
    $senderType = 'admin';
    $receiverId = isset($data['receiver_id']) ? (int)$data['receiver_id'] : 0;
} elseif (isset($_SESSION['user_id'])) {
    $senderId = $_SESSION['user_id'];
    $senderType = 'user';
    $receiverId = 0; // Admin (0 = broadcast to admin)
} else {
    jsonResponse(['error' => 'กรุณาเข้าสู่ระบบ'], 401);
}

$stmt = $pdo->prepare("INSERT INTO messages (sender_id, receiver_id, sender_type, message) VALUES (?, ?, ?, ?)");
$stmt->execute([$senderId, $receiverId, $senderType, $message]);

jsonResponse([
    'message' => 'ส่งข้อความสำเร็จ',
    'data' => [
        'id' => $pdo->lastInsertId(),
        'sender_id' => $senderId,
        'sender_type' => $senderType,
        'message' => $message,
        'created_at' => date('Y-m-d H:i:s')
    ]
], 201);
