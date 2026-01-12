import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';

const SidebarList = ({ title, icon, path, onClick, color = 'default' }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = location.pathname === path;

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (path) {
      navigate(path);
    }
  };

  return (
    <ListItem sx={{ mb: 0.5, pl:2, 
      position: 'relative',
    '&::before': {
      content: '""',
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: '4px',
      backgroundColor: isActive ? '#ffffff' : 'transparent',
      borderTopRightRadius: '20px',
      borderBottomRightRadius: '20px',
    }}} disablePadding>
      <ListItemButton
        
        onClick={handleClick}
        sx={{
          borderTopLeftRadius: '44px',
          borderBottomLeftRadius: '44px',
          
          width: '100%',
          color: isActive 
            ? '#283C85' 
            : '#ffffff', 
          backgroundColor: isActive ? '#FFFFFF' : 'transparent',
          '&:hover': {
            backgroundColor: isActive
              ? '#ffffff'
              : '#283C85',
          },
          transition: 'all 0.2s',
        }}
      >
        <ListItemIcon
          sx={{
            color: isActive 
              ? 'white' 
              : color === '#283C85' 
                ? '#283C85' 
                : 'rgba(255, 255, 255, 0.7)',
            minWidth: 40,
          }}
        >
          {icon}
        </ListItemIcon>
        <ListItemText
          primary={title}
          sx={{
            '& .MuiTypography-root': {
              fontSize: '14px',
              fontWeight: isActive ? 600 : 400,
            },
          }}
        />
      </ListItemButton>
    </ListItem>
  );
};

export default SidebarList;