
import { Box, Button, Grid, Stack, TextField,Typography} from '@mui/material'
import axios from 'axios'
import React, { useEffect } from 'react'
import {useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { FiArrowLeft} from 'react-icons/fi'

function AddPage() {

    const [newContact, setNewContact] = useState({
        name: '',
        relation: '',
        phone: '',
        email: '',
        address: ''
    })

    const Navigate = useNavigate()

    const {id} = useParams()

    useEffect(()=>{
     if(id){
      getSingleItem()
     }
    },[id])

    const onAddClick = async () => {
        try {

          if(newContact.name == "" && newContact.phone == ""){
             toast.error("Please enter the contact name and number!")
          }

          else if(newContact.name == ""){
            toast.error("Please enter the contact name!")
          }
          else if(newContact.phone == ""){
            toast.error("Please enter the contact number !")
          }
          else {
            let apiResponse = await axios.post('https://exam-contact-management-backend.onrender.com/contacts',newContact)

            if (apiResponse.status === 201) {
                toast.success('Successfully added!')
                Navigate('/my-contacts')
            } else {
                toast.error('Failed to add contact!')
            }
             } 
              }  catch (error) {
            console.log(error)
            toast.error('API call failed!')
        }
    }


    const getSingleItem = async()=>{
        try {
          let apiResponse = await axios.get(`https://exam-contact-management-backend.onrender.com/contacts/${id}`)
          setNewContact(apiResponse.data)
        } catch (error) {
          console.log(error)
          toast.error('Api call failed!')
        } 
    }

  const onSaveClick=async()=>{
     try {

          if(newContact.name == "" && newContact.phone == ""){
             toast.error("Please enter the contact name and number!")
          }

          else if(newContact.name == ""){
            toast.error("Please enter the contact name!")
          }
          else if(newContact.phone == ""){
            toast.error("Please enter the contact number !")
          }
          else {
            let apiResponse = await axios.put(`https://exam-contact-management-backend.onrender.com/contacts/${id}`,newContact)

            if (apiResponse.status === 200) {
                toast.success('Successfully Updated!')
                Navigate('/my-contacts')
            } else {
                toast.error('Failed to update contact!')
            }
             } 
              }  catch (error) {
            console.log(error)
            toast.error('API call failed!')
        }
  }

    return (
      <Box sx={{
    px: { xs: 3, sm: 5, md: 8 },
    py: { xs: 3, md: 4 },
    maxWidth: '1440px',
    mx: 'auto'
}}>
            

            <Link
                to="/my-contacts"
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#0353F0',
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: 600
                }}
            >
                <FiArrowLeft size={18} />
                Back to My Contacts
            </Link>

           

           <Typography variant="h1" sx={{
    fontSize: { xs: 30, md: 38 },
    fontWeight: 800,
    color: '#172033',
    letterSpacing: -1,
    mt: 2
}}>
    { id? "Edit Your Contact" : "Add New Contact" }
</Typography>

<Typography sx={{
    color: '#555555',
    fontSize: 15,
    mt: 0.5,
    mb: 3
}}>
   { id? ("Change the details below to update the contact in your directory.") : (" Enter the details below to add a new contact to your directory.") }
</Typography>

           

           <Box
    component="form"
    sx={{
        p: { xs: 3, md: 4 },
        border: '1px solid #e0e0e0',
        borderRadius: '14px',
        bgcolor: '#ffffff',
        boxShadow: '0 4px 15px rgba(0,0,0,0.04)'
    }}
>

               <Grid container spacing={2.5}>

                   

                    <Grid size={{ xs: 12, sm: 6 }}>

                        <Typography sx={{
    fontWeight: 600,
    fontSize: 15,
    mb: 1
}}>
                            Full Name *
                        </Typography>

                        <TextField
                            size="medium"
                            placeholder="Enter full name"
                            fullWidth
                            required
                            value={newContact?.name}
                            onChange={(e) => setNewContact({
                                ...newContact,
                                name: e.target.value
                            })}
                            
                        />

                    </Grid>


                    <Grid size={{ xs: 12, sm: 6 }}>

                        <Typography sx={{
    fontWeight: 600,
    fontSize: 15,
    mb: 1
}}>
                            Relationship *
                        </Typography>

                        <TextField
                            size="medium"
                            placeholder="Enter relationship"
                            fullWidth
                            value={newContact?.relation}
                            onChange={(e) => setNewContact({
                                ...newContact,
                                relation: e.target.value
                            })}
                            
                        />

                    </Grid>


                    <Grid size={{ xs: 12, sm: 6 }}>

                        <Typography sx={{
    fontWeight: 600,
    fontSize: 15,
    mb: 1
}}>
                            Phone Number *
                        </Typography>

                        <TextField
                            size="medium"
                            placeholder="Enter phone number"
                            fullWidth
                            required
                            value={newContact?.phone}
                            onChange={(e) => setNewContact({
                                ...newContact,
                                phone: e.target.value
                            })}
                            
                        />

                    </Grid>

                  

                    <Grid size={{ xs: 12, sm: 6 }}>

                        <Typography sx={{
    fontWeight: 600,
    fontSize: 15,
    mb: 1
}}>
                            Email Address
                        </Typography>

                        <TextField
                            size="medium"
                            placeholder="Enter email address"
                            fullWidth
                            value={newContact?.email}
                            onChange={(e) => setNewContact({
                                ...newContact,
                                email: e.target.value
                            })}
                           
                        />

                    </Grid>

               

                    <Grid size={12}>

                        <Typography sx={{
    fontWeight: 600,
    fontSize: 15,
    mb: 1
}}>
                            Address
                        </Typography>

                        <TextField
                            size="medium"
                            placeholder="Enter contact address"
                            fullWidth
                            multiline
                            rows={2}
                            value={newContact?.address}
                            onChange={(e) => setNewContact({
                                ...newContact,
                                address: e.target.value
                            })}
                           
                        />

                    </Grid>

                </Grid>

              

              <Stack
    direction={{ xs: 'column', sm: 'row' }}
    spacing={2}
    sx={{
        justifyContent: 'flex-end',
        mt: 3
    }}
>

                    <Button
                        type="button"
                        variant="outlined"
                        onClick={() => Navigate('/my-contacts')}
                        sx={{
                            color: '#555555',
                            borderColor: '#d0d0d0',
                            textTransform: 'none',
                            borderRadius: '8px',
                            fontSize: 15,
                            fontWeight: 600,
                            px: 4,
                            py: 1
                        }}
                    >
                        Cancel
                    </Button>

                    {id? (
<Button
                        sx={{
                          color:"#ffffff",
                            bgcolor: '#0353F0',
                            borderRadius: '8px',
                            fontSize: 15,
                            fontWeight: 600,
                            textTransform: 'none',
                            px: 4,
                            py: 1,
                            '&:hover': {
                                bgcolor: '#0242C0'
                            }
                        }}
                        onClick={onSaveClick}
                    >
                       Save Changes
                    </Button>
                    ):(
                      <Button
                        sx={{
                          color:"#ffffff",
                            bgcolor: '#0353F0',
                            borderRadius: '8px',
                            fontSize: 15,
                            fontWeight: 600,
                            textTransform: 'none',
                            px: 4,
                            py: 1,
                            '&:hover': {
                                bgcolor: '#0242C0'
                            }
                        }}
                        onClick={onAddClick}
                    >
                        Add Contact
                    </Button>
                    )}

                </Stack>

            </Box>

        </Box>
    )
}

export default AddPage
