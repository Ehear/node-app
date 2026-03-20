<?php
require_once __DIR__ . '/../config/db.php';

$_SESSION = array();
session_destroy();

jsonResponse(['message' => 'ออกจากระบบแอดมินสำเร็จ']);
