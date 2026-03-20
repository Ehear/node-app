-- =============================================
-- BBQ Table Reservation System (หมูกระทะจองโต๊ะ)
-- Database: bbq_reservation
-- =============================================

CREATE DATABASE IF NOT EXISTS `bbq_reservation` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `bbq_reservation`;

-- =============================================
-- Users Table
-- =============================================
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(20) DEFAULT NULL,
  `role` ENUM('user','admin') DEFAULT 'user',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- Admins Table
-- =============================================
CREATE TABLE IF NOT EXISTS `admins` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- Tables Table (Restaurant Tables)
-- =============================================
CREATE TABLE IF NOT EXISTS `tables` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `table_number` VARCHAR(10) NOT NULL UNIQUE,
  `capacity` INT NOT NULL DEFAULT 4,
  `status` ENUM('available','reserved','maintenance') DEFAULT 'available',
  `zone` VARCHAR(50) DEFAULT 'Main',
  `description` VARCHAR(255) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- Reservations Table
-- =============================================
CREATE TABLE IF NOT EXISTS `reservations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `table_id` INT NOT NULL,
  `date` DATE NOT NULL,
  `time` TIME NOT NULL,
  `people` INT NOT NULL DEFAULT 1,
  `status` ENUM('pending','approved','rejected','completed','cancelled') DEFAULT 'pending',
  `note` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`table_id`) REFERENCES `tables`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- Messages Table (Chat)
-- =============================================
CREATE TABLE IF NOT EXISTS `messages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `sender_id` INT NOT NULL,
  `receiver_id` INT NOT NULL,
  `sender_type` ENUM('user','admin') DEFAULT 'user',
  `message` TEXT NOT NULL,
  `is_read` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- Seed Data
-- =============================================

-- Default Admin (password: admin123)
INSERT INTO `admins` (`username`, `password`) VALUES
('admin', '$2y$10$7sikqvOgVnl70Rho1Fw40OAPnpt2p6gkf0IW3qJqFQaiwbsqCAZtW');

-- Sample Tables
INSERT INTO `tables` (`table_number`, `capacity`, `status`, `zone`, `description`) VALUES
('A1', 2, 'available', 'Indoor', 'Cozy corner table for couples'),
('A2', 4, 'available', 'Indoor', 'Standard indoor table'),
('A3', 4, 'available', 'Indoor', 'Near window with garden view'),
('A4', 6, 'available', 'Indoor', 'Large family table'),
('B1', 4, 'available', 'Outdoor', 'Garden patio table'),
('B2', 4, 'available', 'Outdoor', 'Shaded outdoor seating'),
('B3', 6, 'available', 'Outdoor', 'Large outdoor table'),
('B4', 8, 'available', 'Outdoor', 'Party table with BBQ grill'),
('C1', 8, 'available', 'VIP', 'Private VIP room'),
('C2', 10, 'available', 'VIP', 'Premium VIP room with karaoke');
