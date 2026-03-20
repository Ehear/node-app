<?php
require_once __DIR__ . '/../config/db.php';

if (!isset($_SESSION['admin_id'])) {
    jsonResponse(['error' => 'ไม่มีสิทธิ์เข้าถึง'], 403);
}

if (isset($_SESSION['admin_id'])) {
    jsonResponse([
        'admin' => [
            'id' => $_SESSION['admin_id'],
            'username' => $_SESSION['admin_username'] ?? 'admin'
        ]
    ]);
}

jsonResponse(['error' => 'ไม่ได้เข้าสู่ระบบ'], 401);
