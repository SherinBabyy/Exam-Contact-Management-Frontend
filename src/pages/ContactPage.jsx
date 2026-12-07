import { Box, InputBase, Stack, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { FaSearch } from "react-icons/fa";
import ContactCard from '../components/ContactCard';
import { toast } from 'react-toastify';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ContactPage() {

    const[contactDetails,setContactDetails]=useState([])

    useEffect(()=>{
        getData()
    },[])

    const getData=async()=>{
        try {
          let apiResponse = await axios.get(' https://exam-contact-management-backend.onrender.com/contacts')
          setContactDetails(apiResponse.data)
          
        } catch (error) {
          console.log(error)  
          toast.error('Api call failed!')
        }
    }
  
  

  return (
    <Box sx={{padding:2}}>
         <Link to={'/add-contact'}>+ Add New Contact</Link>
       <Typography variant='h3' sx={{textAlign:'center'}}>My Contacts</Typography>

       

       <Box sx={{padding:3}}>
        <Stack direction={'row'} spacing={3} sx={{alignItems:'center',border:"1px solid #000000dd",padding:1}}>
         <FaSearch />
         <InputBase placeholder='Search contacts by name or phone number' fullWidth autoFocus>
         </InputBase> 
       </Stack>
       </Box>
 
        
           
             <ContactCard contactDetails={contactDetails} getData={getData}/>
       

      
    </Box>
  )
}

export default ContactPage