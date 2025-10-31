CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE IF NOT EXISTS meter_master_gis (
    meter_id SERIAL PRIMARY KEY,
    meter_identifier VARCHAR(50) UNIQUE NOT NULL,
    location_name VARCHAR(100),
    latitude DECIMAL(9, 6),
    longitude DECIMAL(9, 6),
    gateway_name VARCHAR(100),
    gateway_ip INET,
    installation_date DATE,
    geom GEOGRAPHY(POINT, 4326)
);

-- Optional: Create a GiST index for fast spatial queries
-- CREATE INDEX IF NOT EXISTS idx_meter_master_geom ON meter_master_gis USING GIST(geom);

INSERT INTO meter_master_gis 
(
    meter_identifier, location_name, latitude, longitude, gateway_name, gateway_ip, installation_date
)
VALUES
('elm_serial_no_1', 'Drishti', '10.981210', '76.733467', 'rpi4_drishti_1', '192.168.112.107', '31-10-2025'),
('elm_serial_no_2', 'AdiyogiDDT', '10.9722884', '76.7405901', 'rpi_addt_1', '192.168.112.108', '31-10-2025'),
('elm_serial_no_3', 'AYA', '10.9786147', '76.7374082', 'rpi4_aya_1', '192.168.112.109', '31-10-2025')