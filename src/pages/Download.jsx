  import React, { useEffect, useState } from 'react'
  import { Button, Stack, Typography } from '@mui/material'
  import Box from '@mui/material/Box';
  import Paper from '@mui/material/Paper';
  import Divider from '@mui/material/Divider';
  import { displayDownloadAPI } from '../services/apiServices';
import Modal from '@mui/material/Modal';
import Charts from '../components/Charts';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};


  export default function Download() {

      const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


    const [downloadData,setdownloadData]=useState([])
    console.log(downloadData);
    
    const getAllhistory=async()=>{
      try {
        const response=await displayDownloadAPI()
        console.log(response);
        setdownloadData(response.data)
        
      } catch (error) {
        console.log(error);
        
      }
    }

    
    useEffect(()=>{getAllhistory()},[])
    return (
      
        <Stack>
        
  <h1>All Download Resume Details</h1>
<Button onClick={handleOpen} sx={{     backgroundColor: '#5D4037',
                  color:'white',
                  width:'150px',
                  height:'50px' }}>
  View in chart
    
</Button>
<Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <Charts/>
          </Typography>
        </Box>
      </Modal>
  <p>Total download from resume is <span style= {{color:'red',fontSize:'25px'}}>10</span></p>



    <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            p:5,
            width: 370,
            
          },
        }}
      >


{
 
  downloadData.length>0?
 downloadData.map(item=>(
  <div>
    <p>Date:{item?.formattedDate}</p>
  <Paper id='pdf'>
    <Typography variant="h5" fontWeight="bold">
    {item.name}
    </Typography>

    <Typography>
      Review at: {item.date}
    </Typography>
<Divider />
    <Typography variant="h6">
      Personal Details
    </Typography>

    <Typography>
      Name:{item.name}
    </Typography>
    <Typography>
      Email:{item.email}
    </Typography>
    <Typography>
      Location:{item.location}
    </Typography>
    <Typography>
     LinkedIn: {item.linkedIn}
    </Typography>
    <Typography>
      GitHub:{item.github}
    </Typography>
<Divider />
    <Typography variant="h6">
      Professional Summary
    </Typography>

    <Typography>
      Node.js developer experienced in building scalable backend
      services and REST APIs. Skilled in server-side development,
      database integration, and performance optimization.
    </Typography>
<Divider />
    <Typography variant="h6">
      Technical Skills
    </Typography>

    <Typography>
      Node.js, Express.js, REST APIs, MongoDB, Authentication,
      Middleware, Server-side Logic, API Security,
      Database Integration, Git.
    </Typography>
<Divider />
    <Typography variant="h6" >
      Education
    </Typography>

    <Typography>
      Degree: B.Tech in Computer Science
    </Typography>
    <Typography>
      College: SRM Institute of Science and Technology
    </Typography>
    <Typography>
      Graduation Year: 2021
    </Typography>
  </Paper>
  </div> ))
:"no data"  
}
 
      </Box>
         
        </Stack>

    )
  }
