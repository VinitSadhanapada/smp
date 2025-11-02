from typing import Optional
from fastapi import FastAPI
import psycopg2, psycopg2.extras

from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

origins=[
    "http://localhost:5174"
]
app.add_middleware(
    CORSMiddleware,
    allow_origins= origins,
    allow_methods=['*'],
    allow_headers=['*']
)

con = psycopg2.connect(
    host="localhost",
    database="mfmdb",
    user="mfmuser",
    password="devi",
    port=5432
    )
cur = con.cursor(cursor_factory=psycopg2.extras.RealDictCursor)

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

@app.get("/")
def read_root():
    return {"Hello"}

@app.get("/psq")
def read_db():
    try:
        query = "SELECT * from gateway_master_gis;"
        cur.execute(query)
        return cur.fetchall()
    except psycopg2.Error as e:
        print({e})

@app.post("/ngs")
async def save_gateway(data: gateway_master_gis):
    try:
        print(data)
    except:
        print("error")
    # finally:
    #     if cur:
    #         cur.close()
    #     if con:
    #         con.close()
    #     print("Cur and con closed")
