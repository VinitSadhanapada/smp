import { Button, Typography, Box, TextField, Grow } from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import SaveIcon from '@mui/icons-material/Save';

import { FullSizeCentered } from '@/components/styled';

import { Table, TableContainer, TableBody, TableHead, TableRow, TableCell } from '@mui/material';

import { useState, useEffect, use } from 'react';

interface gateway_master_gis {
  gateway_id : string | number, 
  gateway_identifier: string,
  gateway_macadd: string,
  gateway_name: string,
  gateway_ip: string,
  gateway_app_version: string,
  location_name: string,
  latitude: string,
  longitude: string,
  installation_date: string,
  geom: {}
}

function Page1() {

  const [gats, setGats] = useState<gateway_master_gis[]>([]);
  const [filteredRows, setFilteredRows] = useState<gateway_master_gis[]>([]);
  const [searchValue, setSearchValue] = useState<string>("");
  const [newGatewayCheck, setNewGatewayCheck] = useState<boolean>(false);
  const [newGateway, setNewGateway] = useState<gateway_master_gis>();
  const [newGatewayToSave, setNewGatewayToSave] = useState<gateway_master_gis>();
  const [reload, setReload] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("http://localhost:8000/psq");
      const gat = await res.json();
      setGats(gat);
      setFilteredRows(gat);
      //return [{ gateway_id, gateway_identifier, gateway_macadd,  gateway_name, gateway_ip , gateway_app_version, location_name, latitude, longitude, installation_date, geom}];
      //1, 'rpi4_drishti_1', '24:FB:E3:40:08:77', 'rpi4_drishti', '192.168.112.107', '2', 'Drishti', '10.981210', '76.733467',  Date.UTC(2025, 10, 31), {}
    }
    fetchData();
  }, [reload])

  useEffect(() => {
    if(searchValue) {
      const res = gats.filter((item) => item.gateway_name.toLowerCase().includes(searchValue.toLowerCase()) ||
        item.gateway_identifier.toLowerCase().includes(searchValue.toLowerCase()) ||
        item.gateway_ip.toLowerCase().includes(searchValue.toLowerCase())
      )
      setFilteredRows(res);
    }
    else {
      setFilteredRows(gats);
    }
  }, [searchValue, gats])

  useEffect(() => {
    async function saveData() {
      if(newGatewayToSave) {
      try {
        const res = await fetch("http://localhost:8000/ngs/", {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newGatewayToSave),
        })
        if(!res.ok) {
          throw new Error(`${res.status}`);
        }
      }
      catch(e) {
        console.log(e);
      }
      }
    }
    saveData();
    setReload(null);
  }, [newGatewayToSave])

  return (
    <>
      <meta name="title" content="Page 1" />
      <>
        <Typography variant="h2">Gateways RPIs</Typography>
        <Box component="section">
          <TextField label="search by name,ip" variant='standard' value={searchValue} onChange={(e) => {setSearchValue(e.target.value);}}/>
          <Button disabled={newGatewayCheck} variant='contained' startIcon={<AddIcon />} onClick={() => {setNewGatewayCheck(true); }}> Add new gateway </Button>
          <Button disabled={!newGatewayCheck} variant='contained' startIcon={<SaveIcon />} onClick={() => { setNewGatewayToSave(newGateway) }}> Save </Button>
        </Box>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>
                  gateway_id
                </TableCell>
                <TableCell>
                  gateway_identifier
                </TableCell>
                <TableCell>
                  gateway_macadd
                </TableCell>
                <TableCell>
                  gateway_name
                </TableCell>
                <TableCell>
                  gateway_ip
                </TableCell>
                <TableCell>
                  gateway_app_version
                </TableCell>
                <TableCell>
                  location_name
                </TableCell>
                <TableCell>
                  latitude
                </TableCell>
                <TableCell>
                  longitude
                </TableCell> 
                <TableCell>
                  installation_date
                </TableCell>
                <TableCell>
                  geom
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRows.map((row, x) => (
                <TableRow key={x}>
                <TableCell>{row.gateway_id}</TableCell>
                <TableCell>{row.gateway_identifier}</TableCell>
                <TableCell>{row.gateway_macadd}</TableCell>
                <TableCell>{row.gateway_name}</TableCell>
                <TableCell>{row.gateway_ip}</TableCell>
                <TableCell>{row.gateway_app_version}</TableCell>
                <TableCell>{row.location_name}</TableCell>
                <TableCell>{row.latitude}</TableCell>
                <TableCell>{row.longitude}</TableCell>
                <TableCell>{row.installation_date}</TableCell>
                <TableCell>{""}</TableCell>
              </TableRow>
              ))}
            <Grow in={newGatewayCheck}>
              <TableRow>
                  <TableCell><TextField variant='standard' disabled value={newGateway?.gateway_id} onChange={(e) => { setNewGateway(prevState => ({...prevState, gateway_id: e.target.value}) )}}/></TableCell>
                  <TableCell><TextField variant='standard' required value={newGateway?.gateway_identifier} onChange={(e) => { setNewGateway(prevState => ({...prevState, gateway_identifier: e.target.value}) )}}/></TableCell>
                  <TableCell><TextField variant='standard' required value={newGateway?.gateway_macadd} onChange={(e) => { setNewGateway(prevState => ({...prevState, gateway_macadd: e.target.value}) )}}/></TableCell>
                  <TableCell>{"row.gateway_name"}</TableCell>
                  <TableCell>{"row.gateway_ip"}</TableCell>
                  <TableCell>{"gateway_app_version"}</TableCell>
                  <TableCell>{"location_name"}</TableCell>
                  <TableCell>{"longitude"}</TableCell>
                  <TableCell>{"latitude"}</TableCell>
                  <TableCell>{"installation_date"}</TableCell>
                  <TableCell>{"geom"}</TableCell>
                </TableRow>
            </Grow>
            </TableBody>
          </Table>
        </TableContainer>
        <Button>

        </Button>
        
      </>
    </>
  );
}

export default Page1;
