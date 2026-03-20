<?php
require_once __DIR__ . '/../config/db.php';

if (!isset($_SESSION['admin_id'])) {
    jsonResponse(['error' => 'ไม่มีสิทธิ์เข้าถึง'], 403);
}

// Total users
$totalUsers = $pdo->query("SELECT COUNT(*) FROM users")->fetchColumn();

// Total tables
$totalTables = $pdo->query("SELECT COUNT(*) FROM `tables`")->fetchColumn();

// Available tables (exclude tables with any active pending/approved reservations)
$today = date('Y-m-d');
$availableTables = $pdo->query("
    SELECT COUNT(*) FROM `tables` t
    WHERE t.status = 'available'
    AND t.id NOT IN (
        SELECT DISTINCT r.table_id FROM reservations r
        WHERE r.status IN ('pending', 'approved')
    )
")->fetchColumn();

// Total reservations
$totalReservations = $pdo->query("SELECT COUNT(*) FROM reservations")->fetchColumn();

// Pending reservations
$pendingReservations = $pdo->query("SELECT COUNT(*) FROM reservations WHERE status = 'pending'")->fetchColumn();

// Approved reservations
$approvedReservations = $pdo->query("SELECT COUNT(*) FROM reservations WHERE status = 'approved'")->fetchColumn();

// Today's reservations
$stmt = $pdo->prepare("SELECT COUNT(*) FROM reservations WHERE date = ?");
$stmt->execute([$today]);
$todayReservations = $stmt->fetchColumn();

// Unread messages
$unreadMessages = $pdo->query("SELECT COUNT(*) FROM messages WHERE sender_type = 'user' AND is_read = 0")->fetchColumn();

// Recent reservations
$recentReservations = $pdo->query("
    SELECT r.*, u.name as user_name, t.table_number 
    FROM reservations r
    JOIN users u ON r.user_id = u.id
    JOIN `tables` t ON r.table_id = t.id
    ORDER BY r.created_at DESC LIMIT 5
")->fetchAll();

jsonResponse([
    'dashboard' => [
        'total_users' => (int)$totalUsers,
        'total_tables' => (int)$totalTables,
        'available_tables' => (int)$availableTables,
        'total_reservations' => (int)$totalReservations,
        'pending_reservations' => (int)$pendingReservations,
        'approved_reservations' => (int)$approvedReservations,
        'today_reservations' => (int)$todayReservations,
        'unread_messages' => (int)$unreadMessages,
        'recent_reservations' => $recentReservations
    ]
]);
