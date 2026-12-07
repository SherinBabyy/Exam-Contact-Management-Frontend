import { Box, Button, Card, Grid, Stack, Typography } from '@mui/material'
import axios from 'axios'
import React from 'react'
import { toast } from 'react-toastify'

function ContactCard({contactDetails , getData}) {

   const onDeleteClick=async(id)=>{
       try {
        let apiResponse = await axios.delete(` https://exam-contact-management-backend.onrender.com/contacts/${id}`)
        if(apiResponse.status==200){
           toast.success("Successfully deleted!")
           getData()
        }else{
            toast.error("Failed to delete!") 
        }
       } catch (error) {
        console.log(error)
        toast.error("Api call Failed!")
       } 
    }

  return (
  <Box sx={{padding:6}}>
     <Grid container spacing={3}>
        {
            contactDetails.map((eachContact)=>(
                 <Grid size={2}>
            <Card sx={{textAlign:'center'}}>
              <Typography variant='h5'>{eachContact.name}</Typography>
            <Typography>Relationship:{eachContact.relation}</Typography>
            <Typography>Phone no.: {eachContact.phone}</Typography>
           <Stack direction={'row'} sx={{justifyContent:'center'}} >
             <Button>Edit</Button>
            <Button onClick={()=>onDeleteClick(eachContact.id)}>Delete</Button>
           </Stack>
            </Card>

         </Grid>
            ))
        }
     </Grid>
  </Box>
  )
}

export default ContactCard