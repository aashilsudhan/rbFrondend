import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

import { Link } from 'react-router-dom';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
export default function Header() {
  return (
    <div>

      <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static"
  sx={{
    backgroundColor: '#212121',
    color: 'white'
  }} >
        <Toolbar>
          <ManageAccountsIcon
            size="large" 
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />  
          </ManageAccountsIcon>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Link to={'/  '}>
          <Button color="inherit"  sx={{ color: 'white'}}>AI rBuilder</Button>
          </Link>
          </Typography>
          <Link to={'/all-resumes'}>
          <Button color="inherit" sx={{ color: 'white' }}>All Resumes</Button>
          </Link>
         <Link to={'/downloads'}>
          <Button color="inherit" sx={{ color: 'white' }}>All Downloads</Button>
          </Link>
          <Link to={'/  '}>
          <Button color="inherit" sx={{ color: 'white' }}>About Us</Button>
          </Link>
        </Toolbar>
      </AppBar>
    </Box>
    
    </div>
  )
}
