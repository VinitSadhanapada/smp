CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TABLE IF NOT EXISTS gateway_master_gis (
    gateway_id SERIAL PRIMARY KEY,
    gateway_identifier VARCHAR(50) UNIQUE NOT NULL,
    gateway_macadd VARCHAR(100),
    gateway_name VARCHAR(100),
    gateway_ip INET,
    gateway_app_version VARCHAR(20),
    location_name VARCHAR(100),
    latitude DECIMAL(9, 6),
    longitude DECIMAL(9, 6),
    installation_date DATE,
    geom GEOGRAPHY(POINT, 4326)
);

-- Optional: Create a GiST index for fast spatial queries
-- CREATE INDEX IF NOT EXISTS idx_meter_locations_geom ON gateway_master_gis USING GIST(geom);

INSERT INTO gateway_master_gis 
(
    gateway_identifier, gateway_macadd,  gateway_name, gateway_ip , gateway_app_version, location_name, latitude, longitude, installation_date
)
VALUES
('rpi4_drishti_1', '24:FB:E3:40:08:77', 'rpi4_drishti', '192.168.112.107', '2', 'Drishti', '10.981210', '76.733467', '31-10-2025'),
('rpi_addt_1', '24:FB:E3:40:08:77', 'rpi4_addt', '192.168.112.108', '2', 'AdiyogiDDT', '10.9722884', '76.7405901', '31-10-2025'),
('rpi4_aya_1', '24:FB:E3:40:08:77', 'rpi4_aya', '192.168.112.109', '2', 'AYA', '10.9786147', '76.7374082', '31-10-2025')