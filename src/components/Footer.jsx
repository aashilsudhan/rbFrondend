import React from 'react'
import { Box, Typography } from '@mui/material'
import EmailIcon from '@mui/icons-material/Email';
import CallIcon from '@mui/icons-material/Call';
import InstagramIcon from '@mui/icons-material/Instagram';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

export default function Footer() {
  return (
    <div>
      <Box
      sx={{
      backgroundColor: 'black',
        color: 'white',
        padding: 3,
        display: 'flex',
        justifyContent: 'space-between',
         
      }}
      >
      <Box>
        <Typography variant='h6'>
          AI rBuilder
        </Typography>
        <Typography sx={{ maxWidth: '650px', textAlign: 'justify', mt: 1 }}>
           An AI Resume Builder suggests job-specific keywords,
  professional summaries, and skill recommendations to
  make your resume more effective and ATS (Applicant
  Tracking System) friendly. The main goal of the AI Powered
  Resume Builder is to simplify the resume creation process
  and help job seekers build professional, well-structured
  resumes in a few minutes.
        </Typography>
      </Box>
      <Box sx={{mr:'50px'}}>
        <Typography variant="h6" fontWeight="bold">
          Contact US
        </Typography>
        <Typography sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
         <EmailIcon sx={{ fontSize: 20 }}></ EmailIcon>
         aashil@gmail.com
        </Typography>
        <Typography sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 0.5 }}>
         <CallIcon sx={{ fontSize: 20 }}></CallIcon>
         1234567890
        </Typography>
        <Typography variant='h6'>
         Connect With US
        </Typography>
        <Typography>
         <InstagramIcon sx={{ fontSize: 20,margin:'4px' }}></ InstagramIcon>
         <WhatsAppIcon sx={{ fontSize: 20 ,margin:'4px'}}></ WhatsAppIcon>
         <LinkedInIcon sx={{ fontSize: 20,margin:'4px' }}></LinkedInIcon>
        </Typography>

      </Box>
      </Box>
    </div>
  )
}
