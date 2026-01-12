import React from 'react';
import { Box, List, Typography, Divider } from '@mui/material';
import SidebarList from './SidebarList';

const SidebarMenu = ({ title, items }) => {
  return (
    <Box>
      
      
      {title && (
        <Typography
          sx={{
            px: 3,
            py: 1,
            fontSize: '12px',
            fontWeight: 500,
            color: '#FFFFFF',
            letterSpacing: '0.5px',
          }}
        >
          {title}
        </Typography>
      )}
      
      <List>
        {items.map((item) => (
          <SidebarList
            key={item.title}
            title={item.title}
            icon={item.icon}
            path={item.path}
            onClick={item.onClick}
            color={item.color}
          />
        ))}
      </List>
    </Box>
  );
};

export default SidebarMenu;
