  import React from 'react'
  import Button from '@mui/material/Button';
  import Box from '@mui/material/Box';
  import Paper from '@mui/material/Paper';
  import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';

  import Typography from '@mui/material/Typography';

    
    export default function Preview({resumeDetails}) {
      return (
        <div>
          <Paper 
           sx={{
    width: 450,
    mt:'40px',
    padding: 4,
    borderRadius: 3,
    boxShadow: 4,
    
}}
          >
            <Typography variant="h5" fontWeight="bold">
      
      {resumeDetails?.name}
    </Typography>

    <Typography>
      Review at: 8/14/2026, 11:12:05 AM
    </Typography>
<Divider />
    <Typography variant="h6">
      Personal Details
    </Typography>

    <Typography>
      Name: {resumeDetails?.name}
    </Typography>
    <Typography>
      Email: {resumeDetails?.email}
    </Typography>
    <Typography>
      Location: {resumeDetails?.location}
    </Typography>
    <Typography>
      LinkedIn: {resumeDetails?.linkedIn}
    </Typography>
    <Typography>
      GitHub: {resumeDetails?.github}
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
    <Stack>
    {
      resumeDetails?.skills.map(item=>(
        <Button>{item}</Button>
      ))
    }
    </Stack>
    {/* <Typography>
      Node.js, Express.js, REST APIs, MongoDB, Authentication,
      Middleware, Server-side Logic, API Security,
      Database Integration, Git.
    </Typography> */}
<Divider />
    <Typography variant="h6" >
      Education
    </Typography>

    <Typography>
      Degree: {resumeDetails?.degree}
    </Typography>
    <Typography>
      College: {resumeDetails?.college}
    </Typography>
    <Typography>
      Graduation Year: {resumeDetails?.year}
    </Typography>
  </Paper>
        </div>
      )
    }
    