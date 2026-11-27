
import React, { useEffect } from 'react'
import Preview from '../components/Preview';
import DownloadIcon from '@mui/icons-material/Download';
import UndoIcon from '@mui/icons-material/Undo';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Edit from '../components/Edit';
import { downloadResumeAPI, uploadToCloudinary, viewResumeAPI } from '../services/apiServices';
import { useParams } from 'react-router-dom';
import { useState } from 'react';   
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import Paper from '@mui/material/Paper';   
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';   


export default function View() {
  const [resumeDetails,setresumeDetails]=useState({
    })
  const {id}=useParams()
  console.log(id);
  

  const downloadCv=async()=>{
    try {
      const response=await downloadResumeAPI(resumeDetails)
      console.log(response);
      if (response.status==201) {
        alert("resume downloaded....")
      }
    } catch (error) {
      
    }
  }
  const getAResume=async(id)=>{
        try {
          const response=await viewResumeAPI(id)
          console.log(response);
          setresumeDetails(response.data)
          console.log(resumeDetails);
          
          
        } catch (error) {
          console.log(error);
        }
  }

  const downloadPDF=async()=>{
        const canvas=await html2canvas(document.getElementById('pdf'),{scale:3})
        console.log(canvas);
          const imageURL=canvas.toDataURL("image/png")
  console.log(imageURL);
  // creating pdf formate
    const pdf =new jsPDF("p","mm","a4")

    //define width and height
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth)/canvas.width;

    //add image to pdf
    pdf.addImage(imageURL,'PNG',0,0,pdfWidth,pdfHeight);

    //save the pdf
    pdf.save('resume.pdf')

    const timeZone=new Date()
    console.log(timeZone);

    const formattedDate=`${timeZone.toLocaleDateString()},${timeZone.toLocaleTimeString()}`
    console.log(formattedDate);
    
    try {
      const response=await uploadToCloudinary(imageURL)
      console.log(response);
      const result=await downloadResumeAPI({resumeDetails,
        id:Date.now(),
        resumeId:resumeDetails.id,
        formattedDate,
        imageURL:response.secure_url
      })
      console.log(result);
      
    } catch (error) {
      console.log(error);
      
    }
      }
  useEffect(()=>{getAResume(id)},[id])

  return (
    <div>
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>

        <Button variant="text" sx={{color:'#7B3F32'}} onClick={downloadCv}>
          <DownloadIcon sx={{mr:1}} />
          Download CV
        </Button>
        <Button onClick={downloadPDF}>pdf</Button>
        <Edit resumeDetails={resumeDetails} setresumeDetails={setresumeDetails}/>

        <Button variant="text" sx={{color:'#7B3F32'}}>
          <UndoIcon sx={{mr:1}} />
          Home
        </Button>

      </Box>

      <Box sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <Paper  id="pdf"
           sx={{
    width: 450,
    mt:'40px',
    padding: 4,
    borderRadius: 3,
    boxShadow: 4,
    
    
}}>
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
      Name:  {resumeDetails?.name}
    </Typography>
    <Typography>
      Email:  {resumeDetails?.email}
    </Typography>
    <Typography>
      Location: {resumeDetails?.location}
    </Typography>
    <Typography>
      LinkedIn:  {resumeDetails?.linkedin}
    </Typography>
    <Typography>
      GitHub: {resumeDetails?.github}
    </Typography>
<Divider />
    <Typography variant="h6">
      Professional Summary
    </Typography>

    <Typography>
      
      {
        resumeDetails?.summary
      }
    </Typography>
<Divider />
    <Typography variant="h6">
      Technical Skills
    </Typography>
{
  resumeDetails?.skills?.map(item=>(
 <Button key={item}> {item}
    </Button>
  ))
}
   
<Divider />
    <Typography variant="h6" >
      Education
    </Typography>

    <Typography>
      Degree: {resumeDetails?.degree}
    </Typography>
    <Typography>
      College:  {resumeDetails?.college}
    </Typography>
    <Typography>
      Graduation Year:  {resumeDetails?.year}
    </Typography>
      </Paper>

      </Box>
    </div>
  )
}
