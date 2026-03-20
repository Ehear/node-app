<?php
require_once __DIR__ . '/../config/db.php';

if (!isset($_SESSION['user_id'])) {
    jsonResponse(['error' => 'กรุณาเข้าสู่ระบบ'], 401);
}

$data = json_decode(file_get_contents('php://input'), true);

if (!$data || !isset($data['table_id'], $data['date'], $data['time'], $data['people'])) {
    jsonResponse(['error' => 'กรุณากรอกข้อมูลให้ครบ'], 400);
}

$userId = $_SESSION['user_id'];
$tableId = (int)$data['table_id'];
$date = $data['date'];
$time = $data['time'];
$people = (int)$data['people'];
$note = isset($data['note']) ? trim($data['note']) : null;

// Validate date is not in the past
if (strtotime($date) < strtotime(date('Y-m-d'))) {
    jsonResponse(['error' => 'ไม่สามารถจองวันที่ผ่านมาแล้ว'], 400);
}

// Check table exists
$stmt = $pdo->prepare("SELECT * FROM `tables` WHERE id = ?");
$stmt->execute([$tableId]);
$table = $stmt->fetch();
if (!$table) {
    jsonResponse(['error' => 'ไม่พบโต๊ะ'], 404);
}

// Check capacity
if ($people > $table['capacity']) {
    jsonResponse(['error' => 'จำนวนคนเกินความจุของโต๊ะ (สูงสุด ' . $table['capacity'] . ' คน)'], 400);
}

// Check if table is already reserved for this date/time
$stmt = $pdo->prepare("
    SELECT id FROM reservations 
    WHERE table_id = ? AND date = ? AND time = ? AND status IN ('pending', 'approved')
");
$stmt->execute([$tableId, $date, $time]);
if ($stmt->fetch()) {
    jsonResponse(['error' => 'โต๊ะนี้ถูกจองในช่วงเวลานี้แล้ว'], 409);
}

// Create reservation
$stmt = $pdo->prepare("INSERT INTO reservations (user_id, table_id, date, time, people, note) VALUES (?, ?, ?, ?, ?, ?)");
$stmt->execute([$userId, $tableId, $date, $time, $people, $note]);

jsonResponse([
    'message' => 'จองโต๊ะสำเร็จ รอการยืนยันจากแอดมิน',
    'reservation' => [
        'id' => $pdo->lastInsertId(),
        'table_id' => $tableId,
        'table_number' => $table['table_number'],
        'date' => $date,
        'time' => $time,
        'people' => $people,
        'status' => 'pending'
    ]
], 201);
