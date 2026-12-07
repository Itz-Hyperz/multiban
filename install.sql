CREATE DATABASE IF NOT EXISTS multiban;
USE multiban;

CREATE TABLE syncedowners (
    ownerid TEXT,
    guildids TEXT,
    roleids TEXT
);

-- Conversions
ALTER DATABASE multiban CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_520_ci;
ALTER TABLE syncedowners CONVERT TO CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_520_ci;