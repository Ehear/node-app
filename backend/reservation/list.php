<?php
require_once __DIR__ . '/../config/db.php';

// If admin - show all, if user - show own
if (isset($_SESSION['admin_id'])) {
    $status = isset($_GET['status']) ? $_GET['status'] : null;
    
    $sql = "SELECT r.*, u.name as user_name, u.email as user_email, t.table_number, t.zone, t.capacity
            FROM reservations r
            JOIN users u ON r.user_id = u.id
            JOIN `tables` t ON r.table_id = t.id";
    
    if ($status) {
        $sql .= " WHERE r.status = ?";
        $stmt = $pdo->prepare($sql . " ORDER BY r.created_at DESC");
        $stmt->execute([$status]);
    } else {
        $stmt = $pdo->query($sql . " ORDER BY r.created_at DESC");
    }
} elseif (isset($_SESSION['user_id'])) {
    $stmt = $pdo->prepare("
        SELECT r.*, t.table_number, t.zone, t.capacity
        FROM reservations r
        JOIN `tables` t ON r.table_id = t.id
        WHERE r.user_id = ?
        ORDER BY r.created_at DESC
    ");
    $stmt->execute([$_SESSION['user_id']]);
} else {
    jsonResponse(['error' => 'กรุณาเข้าสู่ระบบ'], 401);
}

$reservations = $stmt->fetchAll();
jsonResponse(['reservations' => $reservations]);
