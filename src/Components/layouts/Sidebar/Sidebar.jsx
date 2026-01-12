import {
  Box,
  Drawer,
  Typography,
  Divider,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useLocation, useNavigate } from "react-router-dom";
import SidebarMenu from './SidebarMenu';
import DashboardIcon from '../../../assets/element-4.png'
import PeopleIcon from '../../../assets/profile-2user.png'
import MedicalServicesIcon from '../../../assets/personalcard.png'
import ReceiptIcon from '../../../assets/receipt.png'
import OrdersIcon from '../../../assets/shop.png'
import SettingIcon from '../../../assets/clipboard-text.png'
import RoleIcon from '../../../assets/personalcard.png'
import LogIcon from '../../../assets/task.png'
import BlogIcon from '../../../assets/task.png'
import NotificationIcon from '../../../assets/sms-star.png'
import WebsiteIcon from '../../../assets/wallet-minus.png'
import Logo from '../../../assets/IPRESCRIBE LOGO 21 1.png'

const DRAWER_WIDTH = 250;

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const mainNavItems = [
    {
      title: 'Dashboard',
      icon: <img src={DashboardIcon} alt="Dashboard" />,
      path: '/dashboard',
    },
    {
      title: 'Data Management',
      icon: <img src={PeopleIcon} alt="Data Management" />,
      path: '/patients',
    },
    {
      title: 'Clinic & Outlet Mgt',
      icon: <img src={MedicalServicesIcon} alt="Clinic & Outlet Mgt" />,
      path: '/clinics',
    },
    {
      title: 'Pharm. & Orders Mgt.',
      icon: <img src={OrdersIcon} alt="Pharm. & Orders Mgt." />,
      path: '/clinics',
    },
    {
      title: 'Payments',
      icon: <img src={ReceiptIcon} alt="Payments" />,
      path: '/payments',
    },
  ];

  // Admin section items
  const adminNavItems = [
    {
      title: 'Settings ',
      icon: <img src={SettingIcon} alt="Settings" />,
      path: '/admin/settings',
    },
    {
      title: 'Roles & Permissions',
      icon: <img src={RoleIcon} alt="Roles & Permissions" />,
      path: '/admin/roles',
    },
    {
      title: 'Activity Log',
      icon: <img src={LogIcon} alt="Activity Log" />,
      path: '/admin/log',
    },
    {
      title: 'Blog / Health Tips',
      icon: <img src={BlogIcon} alt="Blog / Health Tips" />,
      path: '/admin/blog',
    },
    {
      title: 'Notifications Mgt.',
      icon: <img src={NotificationIcon} alt="Notifications Mgt." />,
      path: '/admin/notifications',
    },
    {
      title: 'Website Updates',
      icon: <img src={WebsiteIcon} alt="Website Updates" />,
      path: '/admin/website',
    },
  ];

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: "linear-gradient(180deg, #283C85 0%, #090E1F 100%)",
        color: 'white',
        width: DRAWER_WIDTH,
      }}
    >
      {/* Logo Section */}
      <Box component='img' src={Logo} sx={{width: '187px', height: '46x', p: 2}} />

      {/* <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)', mx: 2 }} /> */}

      {/* Main Navigation */}
      <Box sx={{ flex: 1, overflowY: 'auto', py: 2 }}>
        <SidebarMenu title="Main Menu" items={mainNavItems} />
        
        <SidebarMenu 
          title="Admin Menu" 
          items={adminNavItems} 
          // showDivider 
        />
      </Box>

      {/* Bottom Navigation */}
    </Box>
  );


  return (
    <>
      <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
              border: 'none',
            },
          }}
        >
          {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;
