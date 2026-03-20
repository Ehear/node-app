<?php
require_once __DIR__ . '/../config/db.php';

if (isset($_SESSION['admin_id'])) {
    // Admin: get messages for specific user or all
    $userId = isset($_GET['user_id']) ? (int)$_GET['user_id'] : null;
    
    if ($userId) {
        $stmt = $pdo->prepare("
            SELECT m.*, 
                CASE WHEN m.sender_type = 'user' THEN u.name ELSE 'Admin' END as sender_name
            FROM messages m
            LEFT JOIN users u ON m.sender_id = u.id AND m.sender_type = 'user'
            WHERE (m.sender_id = ? AND m.sender_type = 'user') 
               OR (m.receiver_id = ? AND m.sender_type = 'admin')
            ORDER BY m.created_at ASC
        ");
        $stmt->execute([$userId, $userId]);
        
        // Mark as read
        $update = $pdo->prepare("UPDATE messages SET is_read = 1 WHERE sender_id = ? AND sender_type = 'user' AND is_read = 0");
        $update->execute([$userId]);
    } else {
        // Get chat list (unique users who have chatted)
        $stmt = $pdo->query("
            SELECT DISTINCT u.id as user_id, u.name as user_name, u.email,
                (SELECT COUNT(*) FROM messages WHERE sender_id = u.id AND sender_type = 'user' AND is_read = 0) as unread_count,
                (SELECT message FROM messages WHERE (sender_id = u.id AND sender_type = 'user') OR (receiver_id = u.id AND sender_type = 'admin') ORDER BY created_at DESC LIMIT 1) as last_message,
                (SELECT created_at FROM messages WHERE (sender_id = u.id AND sender_type = 'user') OR (receiver_id = u.id AND sender_type = 'admin') ORDER BY created_at DESC LIMIT 1) as last_message_at
            FROM users u
            WHERE u.id IN (
                SELECT DISTINCT sender_id FROM messages WHERE sender_type = 'user'
                UNION
                SELECT DISTINCT receiver_id FROM messages WHERE sender_type = 'admin'
            )
            ORDER BY last_message_at DESC
        ");
    }
    
    if (isset($_GET['list'])) {
        $chats = $stmt->fetchAll();
        jsonResponse(['chats' => $chats]);
    } else {
        $messages = $stmt->fetchAll();
        jsonResponse(['messages' => $messages]);
    }

} elseif (isset($_SESSION['user_id'])) {
    // User: get own messages
    $userId = $_SESSION['user_id'];
    
    $stmt = $pdo->prepare("
        SELECT m.*,
            CASE WHEN m.sender_type = 'user' THEN u.name ELSE 'Admin' END as sender_name
        FROM messages m
        LEFT JOIN users u ON m.sender_id = u.id AND m.sender_type = 'user'
        WHERE (m.sender_id = ? AND m.sender_type = 'user') 
           OR (m.receiver_id = ? AND m.sender_type = 'admin')
        ORDER BY m.created_at ASC
    ");
    $stmt->execute([$userId, $userId]);
    
    // Mark admin messages as read
    $update = $pdo->prepare("UPDATE messages SET is_read = 1 WHERE receiver_id = ? AND sender_type = 'admin' AND is_read = 0");
    $update->execute([$userId]);
    
    $messages = $stmt->fetchAll();
    jsonResponse(['messages' => $messages]);
} else {
    jsonResponse(['error' => 'กรุณาเข้าสู่ระบบ'], 401);
}
