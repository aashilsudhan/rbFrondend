import React from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import EditDocumentIcon from '@mui/icons-material/EditDocument';
import SimCardDownloadIcon from '@mui/icons-material/SimCardDownload';
import { Button } from '@mui/material'
import { Link } from 'react-router-dom';



export default function Resume() {
  return (
    <div>
      <Typography sx={{padding:6}}>
        <h1 style={{ textAlign: 'center',}}>Craete an ATS Friendly Resume in Minutes with <span style={{color:'red'}}>AI</span></h1>
      </Typography>
      <Box
      sx={{
        display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
        '& > :not(style)': {
          m: 1,
          width: 350,
          height: 300,
        },
      }}
    >
      <Paper sx={{padding:3, 
      display: 'flex',
    flexWrap: 'wrap',
      flexDirection: 'column',

    justifyContent: 'center',
    alignItems: 'center'

      }}>
        <EditDocumentIcon sx={{ fontSize: 35,display: 'block',color:'green' }} ></EditDocumentIcon>
        
        <h1>Add your Details</h1>
        <p>Our AI will generate Skills & Summary</p>
        <h2>Step 1</h2>
      </Paper>
      <Paper sx={{padding:3,
       display: 'flex',
    flexWrap: 'wrap',
      flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'}}>
        <SimCardDownloadIcon sx={{ fontSize: 35,color:'red' }} ></SimCardDownloadIcon>
        <h1>Add your Details</h1>
        <p>Our AI will generate Skills & Summary</p>
        <h2>Step 1</h2>
      </Paper>
      

      
    </Box>
    <Link to={'/resume-details'}>
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
    <Button style={{ textAlign: 'center' }}
     sx={{ backgroundColor: '#5D4037',
                  color:'white',
                  width:'150px',
                  height:'50px',
                  top:'20px'
                   }} 
                   >
                    Let's Start
                    </Button>
                    
                    </Box>
                    </Link>
    </div>
  )
}
