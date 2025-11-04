from typing import Optional
from pydantic import BaseModel

class gateway_master_gis(BaseModel):
    gateway_id : Optional[str] = None
    gateway_identifier: str 
    gateway_macadd: Optional[str] = None
    gateway_name: Optional[str] = None
    gateway_ip: Optional[str] = None
    gateway_app_version: Optional[str] = None
    location_name: Optional[str] = None
    latitude: Optional[str] = None
    longitude: Optional[str] = None
    installation_date: Optional[str] = None
    geom: Optional[str] = None