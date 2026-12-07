import { Box, Button, Stack, TextField, Typography } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

function AddPage() {

    const[newContact,setNewContact]=useState({
        name:'',
        relation:'',
        phone:''
    })

    const Navigate = useNavigate()

    const addContact = async()=>{
        try {
           let apiResponse= await axios.post(' https://exam-contact-management-backend.onrender.com/contacts')
           if(apiResponse.status==200){
            toast.success('successfully added!')
            Navigate('/my-contacts')
           }else{
            toast.error("failed to add contact!")
           }
        } catch (error) {
            console.log(error)
            toast.error("Api call faile!")
        }
    }

  return (
   <Box sx={{padding:6}}>
     <Typography variant='h3' sx={{textAlign:'center'}}>
       Add New Contact
     </Typography>
     <Stack sx={{mt:3 }}>
       <TextField id="filled-basic" label="Enter Full Name" variant="filled"  value={newContact.name} 
       onChange={(e)=>setNewContact({...newContact,name:e.target.value})}/>
       <TextField id="filled-basic" label="Enter your relationship" variant="filled" value={newContact.relation}
        onChange={(e)=>setNewContact({...newContact,relation:e.target.value})}/>
       <TextField id="filled-basic" label="Enter contact number" variant="filled" value={newContact.phone}
        onChange={(e)=>setNewContact({...newContact,phone:e.target.value})}/>
     </Stack>
     <Button onClick={addContact}>
        Add
     </Button>
   </Box>
  )
}

export default AddPage