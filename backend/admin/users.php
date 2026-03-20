<?php
require_once __DIR__ . '/../config/db.php';

if (!isset($_SESSION['admin_id'])) {
    jsonResponse(['error' => 'ไม่มีสิทธิ์เข้าถึง'], 403);
}

$stmt = $pdo->query("SELECT id, name, email, phone, role, created_at FROM users ORDER BY created_at DESC");
$users = $stmt->fetchAll();

jsonResponse(['users' => $users]);
