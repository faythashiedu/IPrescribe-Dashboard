import { Box, Typography } from '@mui/material'
import React from 'react'

const DonutCard = ({title, percentage, color}) => {
  return (
    <Box>
        <Typography fontSize={{lg:'10px', xl:'14px'}} fontWeight={600} color='#19203166' >
            {title}
        </Typography>
        <Box display='flex' alignItems='center' mt={1}>
            <Box width='13px' height='13px' borderRadius='50%' backgroundColor={color} mr='14px'></Box>
            <Typography variant='h4' color='#192031' fontSize={{lg:'20px', xl:'24px'}} fontWeight={700}>
                {percentage}
            </Typography>
        </Box>
    </Box>
  )
}

export default DonutCard