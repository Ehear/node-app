<?php
require_once __DIR__ . '/../config/db.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['email'], $data['password'])) {
    jsonResponse(['error' => 'กรุณากรอก Email และ Password'], 400);
}

$email = trim($data['email']);
$password = $data['password'];

$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password'])) {
    jsonResponse(['error' => 'Email หรือ Password ไม่ถูกต้อง'], 401);
}

// Clear admin session if any
unset($_SESSION['admin_id'], $_SESSION['admin_username']);

$_SESSION['user_id'] = $user['id'];
$_SESSION['user_role'] = $user['role'];

jsonResponse([
    'message' => 'เข้าสู่ระบบสำเร็จ',
    'user' => [
        'id' => $user['id'],
        'name' => $user['name'],
        'email' => $user['email'],
        'role' => $user['role']
    ]
]);
