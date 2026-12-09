
import { Box, InputBase, Stack, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import ContactCard from '../components/ContactCard'
import { toast } from 'react-toastify'
import axios from 'axios'
import { Link } from 'react-router-dom'
import './ContactPage.css'

function ContactPage() {

    const [contactDetails, setContactDetails] = useState([])

    const [dummyData,setDummyData] = useState([])

    useEffect(() => {
        getData()
    }, [])

    const getData = async () => {
        try {
            let apiResponse = await axios.get('https://exam-contact-management-backend.onrender.com/contacts')
            setContactDetails(apiResponse.data)
            setDummyData(apiResponse.data)
            } catch (error) {
            console.log(error)
            toast.error('API call failed!')
        }
    }

    const onSearch =(value)=>{
          let filteredData = dummyData.filter((eachData)=> 
           eachData.name.toLowerCase().includes(value.toLowerCase()) ||  eachData.phone.includes(value)
          )
          setContactDetails(filteredData)
    }

    return (
        <Box sx={{
            px: { xs: 3, sm: 5, md: 8 },
            py: { xs: 4, md: 6 },
            maxWidth: '1440px',
            mx: 'auto',
            minHeight: '70vh'
        }}>

  

            <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{
                    justifyContent: 'space-between',
                    alignItems: { xs: 'flex-start', sm: 'center' }
                }}
            >

                <Box>

                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: { xs: 32, md: 42 },
                            fontWeight: 800,
                            color: '#172033',
                            letterSpacing: -1
                        }}
                    >
                        My Contacts
                    </Typography>

                    <Typography sx={{
                        color: '#555555',
                        fontSize: 15,
                        mt: 1
                    }}>
                        Manage and organize your personal connections.
                    </Typography>

                </Box>

                <Link
                    to="/add-contact"
                    className="contact-addBtn"
                >
                    + Add New Contact
                </Link>

            </Stack>


            <Stack
                direction="row"
                spacing={2}
                className="contact-search"
                sx={{ mt: 4 }}
            >

                <FaSearch size={17} color="#777777" />

                <InputBase
                    placeholder="Search contacts by name or phone number"
                    fullWidth
                    sx={{ fontSize: 15 }}
                    onChange={(e)=>onSearch(e.target.value)}
                />

            </Stack>


            <Typography sx={{
                fontSize: 14,
                fontWeight: 500,
                color: '#666666',
                mt: 3,
                mb: 3
            }}>
                {contactDetails.length} Contacts
            </Typography>


            <ContactCard
                contactDetails={contactDetails}
                getData={getData}
            />

        </Box>
    )
}

export default ContactPage
