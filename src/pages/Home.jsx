import React from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';
  
import './Home.css'



export default function Home() {
  return (
    <div>
      <div>
        <section 
         className="img"
        style=
        {{backgroundImage: "url('/i.jpeg')"
        }}>

          <div className="hero">
            <h1>Designed To Get Hired.<br/>Your Next Job – All In One.<br/></h1>

            <Link to={'/resume'}>
            <Button>Make resume with AI</Button>
            </Link>
          </div>
          </section>

          
      </div>

    

          
<div className="secpage">

  <h2>What's AI rBuilder</h2>

  <div className="about-content">

    <div className="text">
      <p>
        An AI rBuilder is a web application that helps users
        create professional resumes quickly and efficiently
        using artificial intelligence. Traditional resume
        creation can be time-consuming and difficult,
        especially for freshers who may not know the correct
        format or keywords required for modern recruitment
        systems.
      </p>

      <p>
        The system can suggest job-specific keywords,
        professional summaries, and skill recommendations
        to make the resume more effective and ATS
        (Applicant Tracking System) friendly.
      </p>

      <p>
        The main goal of the AI rBuilder is to simplify
        the resume creation process and help job seekers
        build professional, well-structured resumes in a
        few minutes. Users can edit content, preview their
        resume, and download it in formats such as PDF.
      </p>

      <p>
        This type of system is especially useful for students
        & fresh graduates, who want to create high-quality
        resumes that increase their chances of getting
        shortlisted for job interviews.
      </p>
    </div>

    <div className="contenting">
      <img src="https://imgs.search.brave.com/Ev8xqrELIOFqz7lE9PcuW8bn7nH2l6twcw2678f05iA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMuam9ic2Nhbi5j/by9ibG9nL3VwbG9h/ZHMvcGVyc29uLWJ1/aWxkaW5nLXJlc3Vt/ZS5qcGc" alt="" />
    </div>

  </div>

</div>

<div >
  <img src="./22.png" alt="" className="img2"/>
</div>






          </div>

        
    )
}
