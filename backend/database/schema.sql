DROP DATABASE IF EXISTS warehouse_db;
CREATE DATABASE warehouse_db;
USE warehouse_db;

CREATE TABLE warehouses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  location VARCHAR(200) NOT NULL,
  capacity INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE stocks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  warehouse_id INT NOT NULL,
  product_name VARCHAR(150) NOT NULL,
  SKU VARCHAR(80) NOT NULL,
  quantity INT NOT NULL DEFAULT 0,
  minimum_threshold INT NOT NULL DEFAULT 0,
  bin_location VARCHAR(80),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_sku_wh (SKU, warehouse_id),
  FOREIGN KEY (warehouse_id) REFERENCES warehouses(id) ON DELETE CASCADE
);

CREATE TABLE stock_movements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  stock_id INT NOT NULL,
  source_warehouse_id INT,
  destination_warehouse_id INT,
  quantity INT NOT NULL,
  movement_type ENUM('IN','OUT','TRANSFER') NOT NULL,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (stock_id) REFERENCES stocks(id) ON DELETE CASCADE,
  FOREIGN KEY (source_warehouse_id) REFERENCES warehouses(id) ON DELETE SET NULL,
  FOREIGN KEY (destination_warehouse_id) REFERENCES warehouses(id) ON DELETE SET NULL
);

-- Seed
INSERT INTO warehouses (name, location, capacity) VALUES
('Central Hub', 'New York, USA', 5000),
('West Depot',  'Los Angeles, USA', 3000),
('EU Distribution', 'Berlin, Germany', 4000);

INSERT INTO stocks (warehouse_id, product_name, SKU, quantity, minimum_threshold, bin_location) VALUES
(1, 'Wireless Mouse', 'SKU-WM-001', 320, 50, 'A1-04'),
(1, 'USB-C Cable',    'SKU-UC-010', 18,  40, 'A2-11'),
(2, 'Mechanical Keyboard', 'SKU-MK-220', 75, 25, 'B1-02'),
(3, 'Laptop Stand',   'SKU-LS-330', 12, 20, 'C3-09'),
(3, '4K Monitor',     'SKU-MN-440', 60, 15, 'C1-01');
