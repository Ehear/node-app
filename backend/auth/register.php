<?php
require_once __DIR__ . '/../config/db.php';

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['name'], $data['email'], $data['password'])) {
    jsonResponse(['error' => 'กรุณากรอกข้อมูลให้ครบ (Name, Email, Password)'], 400);
}

$name = trim($data['name']);
$email = trim($data['email']);
$password = $data['password'];
$phone = isset($data['phone']) ? trim($data['phone']) : null;

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    jsonResponse(['error' => 'Email ไม่ถูกต้อง'], 400);
}

// Check if email exists
$stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$stmt->execute([$email]);
if ($stmt->fetch()) {
    jsonResponse(['error' => 'Email นี้ถูกใช้งานแล้ว'], 409);
}

// Hash password
$hashedPassword = password_hash($password, PASSWORD_BCRYPT);

// Insert user
$stmt = $pdo->prepare("INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)");
$stmt->execute([$name, $email, $hashedPassword, $phone]);

$userId = $pdo->lastInsertId();

// Clear admin session if any
unset($_SESSION['admin_id'], $_SESSION['admin_username']);

$_SESSION['user_id'] = $userId;
$_SESSION['user_role'] = 'user';

jsonResponse([
    'message' => 'สมัครสมาชิกสำเร็จ',
    'user' => [
        'id' => $userId,
        'name' => $name,
        'email' => $email,
        'role' => 'user'
    ]
], 201);
