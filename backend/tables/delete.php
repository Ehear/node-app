<?php
require_once __DIR__ . '/../config/db.php';

if (!isset($_SESSION['admin_id'])) {
    jsonResponse(['error' => 'ไม่มีสิทธิ์เข้าถึง'], 403);
}

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['id'])) {
    jsonResponse(['error' => 'กรุณาระบุ ID โต๊ะ'], 400);
}

$id = (int)$data['id'];

// Check if table has active reservations
$stmt = $pdo->prepare("SELECT COUNT(*) FROM reservations WHERE table_id = ? AND status IN ('pending','approved')");
$stmt->execute([$id]);
if ($stmt->fetchColumn() > 0) {
    jsonResponse(['error' => 'ไม่สามารถลบโต๊ะที่มีการจองอยู่'], 400);
}

$stmt = $pdo->prepare("DELETE FROM `tables` WHERE id = ?");
$stmt->execute([$id]);

if ($stmt->rowCount() === 0) {
    jsonResponse(['error' => 'ไม่พบโต๊ะ'], 404);
}

jsonResponse(['message' => 'ลบโต๊ะสำเร็จ']);
