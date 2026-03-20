<?php
require_once __DIR__ . '/../config/db.php';

// Admin only
if (!isset($_SESSION['admin_id'])) {
    jsonResponse(['error' => 'ไม่มีสิทธิ์เข้าถึง'], 403);
}

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['table_number'], $data['capacity'])) {
    jsonResponse(['error' => 'กรุณากรอกข้อมูลให้ครบ'], 400);
}

$tableNumber = trim($data['table_number']);
$capacity = (int)$data['capacity'];
$zone = isset($data['zone']) ? trim($data['zone']) : 'Main';
$description = isset($data['description']) ? trim($data['description']) : null;

// Check duplicate
$stmt = $pdo->prepare("SELECT id FROM `tables` WHERE table_number = ?");
$stmt->execute([$tableNumber]);
if ($stmt->fetch()) {
    jsonResponse(['error' => 'หมายเลขโต๊ะนี้มีอยู่แล้ว'], 409);
}

$stmt = $pdo->prepare("INSERT INTO `tables` (table_number, capacity, zone, description) VALUES (?, ?, ?, ?)");
$stmt->execute([$tableNumber, $capacity, $zone, $description]);

jsonResponse([
    'message' => 'เพิ่มโต๊ะสำเร็จ',
    'table' => [
        'id' => $pdo->lastInsertId(),
        'table_number' => $tableNumber,
        'capacity' => $capacity,
        'zone' => $zone,
        'description' => $description,
        'status' => 'available'
    ]
], 201);
