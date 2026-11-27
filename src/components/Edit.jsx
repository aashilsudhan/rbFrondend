import React, { useState, useRef } from 'react'
import {Box , TextField , Stack} from '@mui/material';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';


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
  overflowY:'auto',
  maxHeight:'85vh',
};

export default function Edit({resumeDetails,setresumeDetails}) {

  console.log(resumeDetails);

  const skillRef = useRef() 
  
   const [open, setOpen] = useState(false);
   const handleOpen = () => setOpen(true);
   const handleClose = () => setOpen(false);

   const addSkill = (skills)=> {
    console.log(skills);
    if(skills){
      const result =resumeDetails?.skills?.some(item=>item.includes(skills))
      if(result){
        alert("skills already exists")
      }else{
        alert("added")
        setresumeDetails({...resumeDetails,skills:[...(resumeDetails?.skills ||[]),skills]})
      }
      skillRef.current.value=""
    }
    else{
      alert("invalid")
    }
   }

  return (
    <div>
      
      <Button onClick={handleOpen} sx={{ color: 'brown', minWidth: 0, px: 0.5, ml: -0.5 }}>
        Edit
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
        
      >
        <Box sx={style}>
          <Typography
          sx={{
            width:'100%',
            height:'30px',
            backgroundColor:'brown',
          }}
          >
            Edit Resume Details
          </Typography>
          <div>
            <h1>Personal Details</h1>
            <TextField  value={resumeDetails.name} onChange={(e)=>setresumeDetails({...resumeDetails,name:e.target.value})} sx={{width:'350px'}} id="outlined-basic" label="FullName" variant="standard" width='200px' /> <br />
            <TextField value={resumeDetails.location} onChange={(e)=>setresumeDetails({...resumeDetails,location:e.target.value})} sx={{width:'350px'}} id="filled-basic" label="Location" variant="standard" /> <br />
            <TextField  value={resumeDetails.jobTitle}
          onChange={(e)=>setresumeDetails({...resumeDetails,jobTitle:e.target.value})} sx={{width:'350px'}}  id="standard-basic" label="Job-Title" variant="standard" /> 
            
          </div>

          <div>
            <h1>Contact Details</h1>
            <TextField value={resumeDetails.email} onChange={(e)=>setresumeDetails({...resumeDetails,email:e.target.value})} sx={{width:'350px'}} id="outlined-basic" label="Email" variant="standard" width='200px' /> <br />
            <TextField value={resumeDetails.contactNumber} onChange={(e)=>setresumeDetails({...resumeDetails,contactNumber:e.target.value})} sx={{width:'350px'}} id="filled-basic" label="Contact Number" variant="standard" /> <br />
            <TextField value={resumeDetails.linkedin} onChange={(e)=>setresumeDetails({...resumeDetails,linkedin:e.target.value})} sx={{width:'350px'}}  id="standard-basic" label="Linkedin Link" variant="standard" />
            <TextField value={resumeDetails.github} onChange={(e)=>setresumeDetails({...resumeDetails,github:e.target.value})} sx={{width:'350px'}}  id="standard-basic" label="Github Link" variant="standard" />
          </div>

           <div>
              <h1>Education Details</h1>
              <TextField value={resumeDetails.degree} onChange={(e)=>setresumeDetails({...resumeDetails,degree:e.target.value})} sx={{width:'350px'}} id="outlined-basic" label="Bachelors Degree" variant="standard" width='200px' /> <br />
              <TextField value={resumeDetails.college} onChange={(e)=>setresumeDetails({...resumeDetails,college:e.target.value})} sx={{width:'350px'}} id="filled-basic" label="College/University Name" variant="standard" /> <br />
              <TextField value={resumeDetails.year} onChange={(e)=>setresumeDetails({...resumeDetails,year:e.target.value})} sx={{width:'350px'}}  id="standard-basic" label="Year Of Graduation" variant="standard" />
            </div>
          
          <div>
          <h2>Technical Skills</h2>

            <Stack direction="row" spacing={1} alignItems="center">
              <TextField inputRef={skillRef}  id='outlined-basic' size="small" sx={{width:"180px"}} />
              <Button onClick={() => addSkill(skillRef.current.value)} variant='outlined' size="small" sx={{minWidth:'52px', height:'36px', color:'brown'}}>Add</Button>
            </Stack>
            {
              resumeDetails?.skills?.map(item=>(
                <Button sx={{color:'black'}}>{item}</Button>
              ))
            }
          </div>

          <div>
            <h1>Summary</h1>
            <p>Creative graphic designer with expertise in visual communication,branding and digital design. Skilled in using modern design tools to create compelling visual content.</p>
          </div>

          <Button sx={{mx:'160px', mt:'10px', border:'1px solid brown', color:'white', backgroundColor:'brown'}}>SAVE</Button>


        </Box>
      </Modal>
    </div>
  )
}