import React from 'react';
import { Box, Button, Card, CardContent, Skeleton, Typography } from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const BarChartCard = ({title, data,  isLoading}) => {
  return (
    <Card>
        <CardContent>
            <Box display='flex' justifyContent='space-between' alignItems='center' mb={4} color="#6C7278">
                <Typography variant="body2" color="#6C7278" fontWeight={600} fontSize='14px'>
                {title}
                </Typography>
                <Box display='flex' alignItems='center'>
                    <Box width={5} height={5} bgcolor='#1E88E5' borderRadius='50%' mr={1}></Box>
                    <Typography fontSize='14px'>Active Doctors</Typography>
                </Box>
                <Box display='flex' alignItems='center'>
                    <Box width={5} height={5} bgcolor='#FB8C00' borderRadius='50%' mr={1}></Box>
                    <Typography fontSize='14px'>Active Patients</Typography>
                </Box>
            </Box>
            {isLoading ? (<Skeleton height='200px' />) : (
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={data}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    {/* <Legend /> */}
                    <Bar dataKey="Active Doctors" fill="#1E88E5" radius={[6, 6, 0, 0]} />
                    <Bar dataKey="Active Patients" fill="#FB8C00" radius={[6, 6, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            )
            }
        </CardContent>
    </Card>
  )
}

export default BarChartCard