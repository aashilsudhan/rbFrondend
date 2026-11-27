import { TextField } from '@mui/material'
import React, { useEffect } from 'react'
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import SearchIcon from '@mui/icons-material/Search';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import {Link} from 'react-router-dom';
import { displayResumeAPI, deleteResumeAPI } from '../services/apiServices';
import { useState } from 'react';   
import Button from '@mui/material/Button';


export default function Saved() {
  const [allResume,setallResume]=useState([])
  const getAllResume = async()=>{
    try {
      
      const response = await displayResumeAPI()
      console.log(response);
      setallResume(response.data)


    } catch (err) 
    {
      console.log(err);
       
    }
  }

  const deleteResume=async(id)=>{
      try {
        const response= await deleteResumeAPI(id)
        console.log(response);
        if (response.status==200) {
          alert("delete successfull")
        }
        getAllResume()
      } catch (error) {
        console.log(error);
        
      }
  }



  useEffect(()=>{
    getAllResume()
  },[])


  return (
    <div>
      <Container>

        <Typography variant='h3' sx={{textAlign:'center', mt:'40px',mb:'20'}}>
        All Saved Resumes
      </Typography>
      <Typography variant='p' sx={{textAlign:'center'}}>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloribus numquam omnis iure id pariatur amet aliquid. Sunt, suscipit harum. Sit ad repellendus odit reprehenderit nobis laboriosam fugit! Corrupti, perspiciatis assumenda.
        Hic tempora aspernatur amet explicabo tempore deserunt blanditiis enim reiciendis voluptas laudantium facilis quos maxime assumenda consequatur sapiente labore
      </Typography>
      <br />

      <TextField placeholder='Enter Job Title' sx={{width:'100%',my:'10px'}} size='small'/>
      <SearchIcon sx={{position:'absolute',right:'200px',top:'240px'}}/>

      <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell align="right">Resume</TableCell>
            <TableCell align="right">Job Role</TableCell>
            <TableCell align="right">...</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {/*rows.map((row) => (*/}
           
          {/*))}*/}
        </TableBody>
      </Table>

      {
        allResume.length>0?
        allResume.map(item=>(
             <TableRow
              key={item.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {item.id}
              </TableCell>
              <TableCell align="right"> <Link to={'/resume/${item.id}'}>{item.name} </Link></TableCell>
              <TableCell align="right">{item.jobTitle}</TableCell>
              <TableCell align="right"><Button onClick={()=>deleteResume(item.id)}>Delete</Button></TableCell>
            </TableRow>
        ))
        :'No data'
      }
    </TableContainer>
      </Container>
    </div>
  )
}