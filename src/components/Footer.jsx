import { Box, Paper, Stack, Typography } from '@mui/material'
import React from 'react'

function Footer() {
  return (
  <Box sx={{padding:8,bgcolor:'#1976D1' }} >
   <Stack direction={'row'} spacing={10} sx={{justifyContent:'space-between',}}>
    <Box>
        <Typography>
         ContactDiary
        </Typography>
        <Typography>
            Your Personal Contact Management System
        </Typography>

    </Box>
    <Box>
       <Typography>
       Qucik Links
        </Typography> 
    </Box>
   </Stack>
  </Box>
  )
}

export default Footer