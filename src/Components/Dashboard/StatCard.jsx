import { Card, CardContent, Typography, Box } from "@mui/material";
import peopleIcon from '../../assets/people.png';
import ArrowDownwardOutlinedIcon from '@mui/icons-material/ArrowDownwardOutlined';
import ArrowUpwardOutlinedIcon from '@mui/icons-material/ArrowUpwardOutlined';

const StatCard = ({ title, value, percentage, bg }) => {
const arrow = percentage < 200 ? <ArrowDownwardOutlinedIcon sx={{width: '14px', height:'14px'}}  /> : <ArrowUpwardOutlinedIcon sx={{width: '14px', height:'14px'}} />;

  return (
    <Card elevation={0} sx={{ borderRadius: 2, backgroundColor: bg, width: '100%', color: '#6C7278' }}>
      <CardContent>
        <Box display='flex' justifyContent='space-between' alignItems='start'>
            <Typography variant="body2" fontWeight={600} fontSize='14px'>
            {title}
            </Typography>
            <Box width='33px' height='33px' backgroundColor='#4CBD9114' borderRadius='px' display='flex' justifyContent='center' alignItems='center'> 
                <Box component='img' src={peopleIcon}  />
            </Box>
        </Box>

        <Typography variant="h4" fontWeight={900} fontSize='24px' color="#1A1C1E" my={1}>
          {value}
        </Typography>

        {percentage && (
        <Box display='flex' alignItems='center' gap={0.5} mt={2} color={percentage < 200 ? '#E15C7A' : 'green'}>
            {arrow}
            <Typography color={percentage < 200 ? '#E15C7A' : 'green'} fontWeight={400} fontSize={{lg:'12px', xl: '14px'}}>
                0, {percentage}%
            </Typography>
            <Typography fontWeight={400} fontSize={{lg:'12px', xl: '14px'}} ml='8px' color="text.secondary">
                Since last week
            </Typography>
        </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;
