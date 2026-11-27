import React from 'react'
import Stack from '@mui/material/Stack';
import Box from '@mui/material/Box';
import Resumeinput from '../components/Resumeinput';
import Preview from '../components/Preview';
import { useState } from 'react'; 



export default function Info() {

    const [resumeDetails,setresumeDetails]=useState({

    name:"",
    location:"",
    jobTitle:"",
    email:"",
    contactNumber:"",
    linkedIn:"",
    github:"",
    degree:"",
    college:"",
    year:"",
    skills:[],
    summary:""
  })
  console.log(resumeDetails);
  return (
    <div>
      <Stack sx={{display: 'flex',
         flexDirection: 'row' ,
     flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    alignItems: 'center'}}>
        <Box>
          <Resumeinput resumeDetails={resumeDetails} setresumeDetails={setresumeDetails}/>
        </Box>
        <Box>
          <Preview resumeDetails={resumeDetails}/>
        </Box>
      </Stack>
    </div>
  )
}

