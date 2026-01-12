import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Notification from '../../assets/notification.png'
import AvatarImg from '../../assets/Avatar.jpg'
import ArrowDropDownOutlinedIcon from '@mui/icons-material/ArrowDropDownOutlined';

const Topbar = ({ drawerWidth }) => {
  return (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
        backgroundColor:"#FFFFFF",
      }}
    >
      <Toolbar >
        <Box flexGrow={1} />

        <Box component='img' src={Notification} px='16px' />
        <Box sx={{display:'flex', alignItems: 'center', gap: 1, pl: 3, borderLeft: '1px solid #DCE4E8', color: '#1A1C1E' }}>
            <Box component='img' src={AvatarImg} sx={{width: '32px', height: '32px', borderRadius: '50%' }} />
            <Box>
                <Typography sx={{fontSize:'14px', color: '#1A1C1E', fontWeight: 500}}>
                    Alexander
                </Typography>
                <Typography variant="body2" sx={{fontSize:'14px', color: '#5A78E7', fontWeight: 400}}>
                    Admin
                </Typography>
            </Box>
            <ArrowDropDownOutlinedIcon />
        </Box>
        
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
