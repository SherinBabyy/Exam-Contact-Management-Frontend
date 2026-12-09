import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { IoMdContact } from "react-icons/io";
import { Link } from 'react-router-dom';
import { Stack } from '@mui/material';
import './Header.css'




function Header() {

   

  return (
   <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{bgcolor:'#ffff'}}>
        <Toolbar>
         
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                color="primary"
              >
               <IoMdContact size={40}/>
              </IconButton>
             
           
          <Typography variant="h6" sx={{ flexGrow: 1 ,color:'#000000',fontSize:28,fontWeight:'bold'}}>
           Contact<Typography variant='h6' component="span" sx={{color:'#0545b4',fontSize:28,fontWeight:'bold'}}>Diary</Typography>
          </Typography>

        <Stack direction={'row'} spacing={8}>
            <Link className='nav-links' to={'/'} >Home</Link>
         <Link className='nav-links' to={'/my-contacts'}>My Contacts</Link>
           <Link className='nav-links' to={'/add-contact'}>Add Contact</Link>
         </Stack>

            
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default Header