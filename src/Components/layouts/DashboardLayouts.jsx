import { Box } from "@mui/material";
import Sidebar from "./Sidebar/Sidebar";
import Topbar from "./Topbar";

const DRAWER_WIDTH = 240;

const DashboardLayout = ({ children }) => {
  return (
    <Box display="flex" minHeight="100vh">
      {/* Sidebar */}
      <Sidebar  />

      {/* Main content */}
      <Box flexGrow={1}>
        <Topbar drawerWidth={DRAWER_WIDTH} />

        <Box p={3} mt={8}>
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
