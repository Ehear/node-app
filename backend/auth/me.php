<?php
require_once __DIR__ . '/../config/db.php';

if (!isset($_SESSION['user_id'])) {
    jsonResponse(['error' => 'กรุณาเข้าสู่ระบบ'], 401);
}

$stmt = $pdo->prepare("SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?");
$stmt->execute([$_SESSION['user_id']]);
$user = $stmt->fetch();

if (!$user) {
    jsonResponse(['error' => 'ไม่พบผู้ใช้'], 404);
}

jsonResponse(['user' => $user]);
