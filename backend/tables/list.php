<?php
require_once __DIR__ . '/../config/db.php';

$date = isset($_GET['date']) ? $_GET['date'] : null;

if ($date) {
    // Get tables that are NOT reserved for this date (approved reservations only)
    $stmt = $pdo->prepare("
        SELECT t.*, 
            CASE WHEN r.id IS NOT NULL THEN 'reserved' ELSE t.status END as current_status
        FROM `tables` t
        LEFT JOIN reservations r ON t.id = r.table_id 
            AND r.date = ? 
            AND r.status IN ('approved', 'pending')
        ORDER BY t.table_number
    ");
    $stmt->execute([$date]);
} else {
    $stmt = $pdo->query("SELECT * FROM `tables` ORDER BY table_number");
}

$tables = $stmt->fetchAll();
jsonResponse(['tables' => $tables]);
