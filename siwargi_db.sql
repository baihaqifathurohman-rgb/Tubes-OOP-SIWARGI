-- --------------------------------------------------------
-- Host:                         127.0.0.1
-- Server version:               8.0.30 - MySQL Community Server - GPL
-- Server OS:                    Win64
-- HeidiSQL Version:             12.1.0.6537
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Dumping database structure for siwargi_db
DROP DATABASE IF EXISTS `siwargi_db`;
CREATE DATABASE IF NOT EXISTS `siwargi_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `siwargi_db`;

-- Dumping structure for table siwargi_db.berita
DROP TABLE IF EXISTS `berita`;
CREATE TABLE IF NOT EXISTS `berita` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `caption` text,
  `gambar_base64` longtext,
  `judul` varchar(255) DEFAULT NULL,
  `tanggal_posting` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Data exporting was unselected.

-- Dumping structure for table siwargi_db.layanan_administrasi
DROP TABLE IF EXISTS `layanan_administrasi`;
CREATE TABLE IF NOT EXISTS `layanan_administrasi` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `status` varchar(255) DEFAULT NULL,
  `tanggal_pengajuan` datetime(6) DEFAULT NULL,
  `jenis_surat` varchar(255) DEFAULT NULL,
  `keperluan` varchar(255) DEFAULT NULL,
  `warga_id` bigint NOT NULL,
  `alasan` text,
  PRIMARY KEY (`id`),
  KEY `FK9tumrgi5pc625xa5pouj09bt3` (`warga_id`),
  CONSTRAINT `FK9tumrgi5pc625xa5pouj09bt3` FOREIGN KEY (`warga_id`) REFERENCES `warga` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Data exporting was unselected.

-- Dumping structure for table siwargi_db.partisipasi_program
DROP TABLE IF EXISTS `partisipasi_program`;
CREATE TABLE IF NOT EXISTS `partisipasi_program` (
  `warga_id` bigint NOT NULL,
  `program_id` bigint NOT NULL,
  KEY `FKleu867osto0c4p0kbh8vd4d0o` (`program_id`),
  KEY `FK5obe8ku8n5m2o9rbghw6u7hlc` (`warga_id`),
  CONSTRAINT `FK5obe8ku8n5m2o9rbghw6u7hlc` FOREIGN KEY (`warga_id`) REFERENCES `warga` (`id`),
  CONSTRAINT `FKleu867osto0c4p0kbh8vd4d0o` FOREIGN KEY (`program_id`) REFERENCES `program_desa` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Data exporting was unselected.

-- Dumping structure for table siwargi_db.pengaduan
DROP TABLE IF EXISTS `pengaduan`;
CREATE TABLE IF NOT EXISTS `pengaduan` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `status` varchar(255) DEFAULT NULL,
  `tanggal_pengajuan` datetime(6) DEFAULT NULL,
  `deskripsi_keluhan` varchar(255) DEFAULT NULL,
  `kategori` varchar(255) DEFAULT NULL,
  `warga_id` bigint NOT NULL,
  `lokasi_kejadian` varchar(255) DEFAULT NULL,
  `alasan` text,
  PRIMARY KEY (`id`),
  KEY `FKilhqk6gmni1lqiaxr2h2ftsjy` (`warga_id`),
  CONSTRAINT `FKilhqk6gmni1lqiaxr2h2ftsjy` FOREIGN KEY (`warga_id`) REFERENCES `warga` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Data exporting was unselected.

-- Dumping structure for table siwargi_db.program_desa
DROP TABLE IF EXISTS `program_desa`;
CREATE TABLE IF NOT EXISTS `program_desa` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `deskripsi` varchar(255) DEFAULT NULL,
  `nama_program` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Data exporting was unselected.

-- Dumping structure for table siwargi_db.warga
DROP TABLE IF EXISTS `warga`;
CREATE TABLE IF NOT EXISTS `warga` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `nama_lengkap` varchar(255) DEFAULT NULL,
  `nik` varchar(255) DEFAULT NULL,
  `nomor_telepon` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `username` varchar(255) DEFAULT NULL,
  `role` enum('ADMIN','WARGA') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK673r9akb0h0q34ekn1h8jnoak` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Data exporting was unselected.

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
