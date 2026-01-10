-- Create database
CREATE DATABASE IF NOT EXISTS todoapp;

-- Use database
USE todoapp;

-- Create todos table
CREATE TABLE todos (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    priority INT DEFAULT 0,
    due_date TIMESTAMP NULL
);