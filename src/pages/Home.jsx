import { Box } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
   <Box>
   <Link to={'/my-contacts'}>View All Contacts</Link>
   </Box>
  )
}

export default Home