<?php
require_once __DIR__ . '/../config/db.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['username'], $data['password'])) {
    jsonResponse(['error' => 'กรุณากรอก Username และ Password'], 400);
}

$username = trim($data['username']);
$password = $data['password'];

$stmt = $pdo->prepare("SELECT * FROM admins WHERE username = ?");
$stmt->execute([$username]);
$admin = $stmt->fetch();

if (!$admin || !password_verify($password, $admin['password'])) {
    jsonResponse(['error' => 'Username หรือ Password ไม่ถูกต้อง'], 401);
}

// Clear user session if any
unset($_SESSION['user_id'], $_SESSION['user_role']);

$_SESSION['admin_id'] = $admin['id'];
$_SESSION['admin_username'] = $admin['username'];

jsonResponse([
    'message' => 'เข้าสู่ระบบแอดมินสำเร็จ',
    'admin' => [
        'id' => $admin['id'],
        'username' => $admin['username']
    ]
]);
