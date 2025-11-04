import { Button, Typography, Box, TextField, Grow } from '@mui/material';

import AddIcon from '@mui/icons-material/Add';

import SaveIcon from '@mui/icons-material/Save';

import { FullSizeCentered } from '@/components/styled';

import { Table, TableContainer, TableBody, TableHead, TableRow, TableCell } from '@mui/material';

import { useState, useEffect } from 'react';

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
  // const [newGatewayToSave, setNewGatewayToSave] = useState<gateway_master_gis>();
  // const [reload, setReload] = useState<boolean>();

  const fetchData = async () => {
      setGats([]);
      const res = await fetch("http://127.0.0.1:8000/psq");
      const data = await res.json();
      setGats(data);
      //return [{ gateway_id, gateway_identifier, gateway_macadd,  gateway_name, gateway_ip , gateway_app_version, location_name, latitude, longitude, installation_date, geom}];
      //1, 'rpi4_drishti_1', '24:FB:E3:40:08:77', 'rpi4_drishti', '192.168.112.107', '2', 'Drishti', '10.981210', '76.733467',  Date.UTC(2025, 10, 31), {}
  }
  
  useEffect(() => {
    fetchData();
  }, [])

  return (
    <>
      <meta name="title" content="Page 1" />
      <FullSizeCentered sx={{ p: 2}}>
        <Typography variant="h2">Gateways RPIs</Typography>
        <br/>
        {gats.length === 0 ? 
        <p> Loading... </p>
        :
        <GatewayTable data={gats} reload={fetchData}></GatewayTable>
        }
       
        
      </FullSizeCentered>
    </>
  );
}

function GatewayTable({data, reload}: {
    data: gateway_master_gis[];
    reload: () => {};
    
}) {
  const [filteredRows, setFilteredRows] = useState<gateway_master_gis[]>(data);
  const [searchValue, setSearchValue] = useState<string>("");
  const [newGatewayCheck, setNewGatewayCheck] = useState<boolean>(false);
  const [newGateway, setNewGateway] = useState<gateway_master_gis>();

  const saveData = async (newGatewayToSave: gateway_master_gis) => {
    if (newGatewayToSave) {
      try {
        const res = await fetch("http://localhost:8000/ngs/", {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newGatewayToSave),
        })
        if (!res.ok) {
          throw new Error(`${res.status}`);
        }
        else {
          setNewGatewayCheck(false);
          //setNewGateway();
          setFilteredRows(prevItems => [...prevItems, newGatewayToSave]);
        }
      }
      catch (e) {
        console.log(e);
      }
    }
  }

  // useEffect(() => {
  //   setFilteredRows(data);
  // }, [])

    useEffect(() => {
    if(searchValue) {
      const res = data.filter((item) => item.gateway_name.toLowerCase().includes(searchValue.toLowerCase()) ||
        item.gateway_identifier.toLowerCase().includes(searchValue.toLowerCase()) ||
        item.gateway_ip.toLowerCase().includes(searchValue.toLowerCase())
      )
      setFilteredRows(res);
    }
    else {
      setFilteredRows(data);
    }
  }, [])

  return (
    <>
    <Box component="section" sx={{ display:'flex', justifyContent:'space-between', width:'100%' }}>
          <div>
            <TextField label="search by name,ip" variant='standard' value={searchValue} onChange={(e) => {setSearchValue(e.target.value);}} sx={{ alignSelf:'start', pr:2, display:'flex', width:300}}/>
          </div>
            <Box component="div" sx={{ display:'inline-flex', justifyContent:'flex-end', gap:2}}>
              <Button disabled={newGatewayCheck} variant='contained' startIcon={<AddIcon />} onClick={() => {setNewGatewayCheck(true); }}> Add new gateway </Button>
              <Button disabled={!newGatewayCheck} variant='contained' startIcon={<SaveIcon />} onClick={async () => { saveData(newGateway!); reload(); }}> Save </Button>
            </Box>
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
                {/* <TableCell>
                  geom
                </TableCell> */}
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
                {/* <TableCell>{""}</TableCell> */}
              </TableRow>
              ))}
            <Grow in={newGatewayCheck}>
              <TableRow>
                  <TableCell><TextField variant='standard' value='<auto assigned>' disabled/></TableCell>
                  <TableCell><TextField variant='standard' required value={newGateway?.gateway_identifier} onChange={(e) => { setNewGateway(prevState => ({...prevState!, gateway_identifier: e.target.value}) )}}/></TableCell>
                  <TableCell><TextField variant='standard' required value={newGateway?.gateway_macadd} onChange={(e) => { setNewGateway(prevState => ({...prevState!, gateway_macadd: e.target.value}) )}}/></TableCell>
                  <TableCell><TextField variant='standard' required value={newGateway?.gateway_name} onChange={(e) => { setNewGateway(prevState => ({...prevState!, gateway_name: e.target.value}) )}}/></TableCell>
                  <TableCell><TextField variant='standard' required value={newGateway?.gateway_ip} onChange={(e) => { setNewGateway(prevState => ({...prevState!, gateway_ip: e.target.value}) )}}/></TableCell>
                  <TableCell><TextField variant='standard' required value={newGateway?.gateway_app_version} onChange={(e) => { setNewGateway(prevState => ({...prevState!, gateway_app_version: e.target.value}) )}}/></TableCell>
                  <TableCell><TextField variant='standard' required value={newGateway?.location_name} onChange={(e) => { setNewGateway(prevState => ({...prevState!, location_name: e.target.value}) )}}/></TableCell>
                  <TableCell><TextField variant='standard' required value={newGateway?.longitude} onChange={(e) => { setNewGateway(prevState => ({...prevState!, longitude: e.target.value}) )}}/></TableCell>
                  <TableCell><TextField variant='standard' required value={newGateway?.latitude} onChange={(e) => { setNewGateway(prevState => ({...prevState!, latitude: e.target.value}) )}}/></TableCell>
                  <TableCell><TextField variant='standard' required value={newGateway?.installation_date} onChange={(e) => { setNewGateway(prevState => ({...prevState!, installation_date: e.target.value}) )}}/></TableCell>
                  <TableCell><TextField variant='standard' required value={newGateway?.geom} onChange={(e) => { setNewGateway(prevState => ({...prevState!, geom: e.target.value}) )}}/></TableCell>
                </TableRow>
            </Grow>
            </TableBody>
          </Table>
        </TableContainer>
    </>
   
  )
}

export default Page1;
