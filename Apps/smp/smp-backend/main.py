from contextlib import contextmanager
from fastapi import Depends, FastAPI
import psycopg
import psycopg_pool
from psycopg.rows import dict_row

from fastapi.middleware.cors import CORSMiddleware
from models import gateway_master_gis

app = FastAPI()

origins=[
    "http://localhost:5173"
]
app.add_middleware(
    CORSMiddleware,
    allow_origins= origins,
    allow_methods=['*'],
    allow_headers=['*']
)

# @contextmanager
# def get_db_connection():
#     with psycopg.connect(
        
#         ) as con:
#         try:
#             yield con
#         finally:
#             con.close()
db_url = "postgresql://mfmuser:devi@localhost:5432/mfmdb"
# psycopgpool = psycopg_pool.ConnectionPool(conninfo=db_url, min_size=2, max_size=4)
pool = psycopg_pool.AsyncConnectionPool(db_url, min_size=2, max_size=5)

async def get_db_conn():
    async with pool.connection() as conn:
         yield conn
    # with psycopgpool.getconn() as conn:
    #         with conn.cursor(row_factory=dict_row) as cur:
    #             try:
    #                  yield cur
    #                  conn.commit()
    #             finally:
    #                  psycopgpool.putconn(conn)

@app.get("/")
def read_root():
    return {"Hello"}

@app.get("/psq")
async def read_db(con:psycopg.AsyncConnection = Depends(get_db_conn)):
    try:
        query = "SELECT * from gateway_master_gis;"
        async with con.cursor(row_factory=dict_row) as cur:
            await cur.execute(query)
            return await cur.fetchall()
    except psycopg.Error as e:
        print({e})

@app.post("/ngs")
async def save_gateway(data: gateway_master_gis, con:psycopg.Connection = Depends(get_db_conn)):
    try:
        query = '''
                INSERT INTO gateway_master_gis (gateway_identifier, gateway_macadd,  gateway_name, gateway_ip , gateway_app_version, location_name, latitude, longitude, installation_date)
                VALUES (%(gateway_identifier)s, %(gateway_macadd)s, %(gateway_name)s, %(gateway_ip)s, %(gateway_app_version)s, %(location_name)s, %(latitude)s, %(longitude)s, %(installation_date)s)
            '''
        print(data.model_dump())
        async with con.cursor(row_factory=dict_row) as cur:
            await cur.execute(query, data.model_dump())
            await con.commit()
            print(data)
    except psycopg.Error as e:
        print({e})
    # finally:
    #     if cur:
    #         cur.close()
    #     if con:
    #         con.close()
    #     print("Cur and con closed")
