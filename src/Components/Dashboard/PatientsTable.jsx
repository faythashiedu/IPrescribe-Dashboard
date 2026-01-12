import { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  Skeleton,
  Chip,
} from "@mui/material";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const PatientsTable = ({ title, rows, loading }) => {
  const [orderBy, setOrderBy] = useState("");
  const [order, setOrder] = useState("asc");
    const [showAll, setShowAll] = useState(false);


  const handleSort = (column) => {
    const isAsc = orderBy === column && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(column);
  };

  const sortedRows = [...rows].sort((a, b) => {
    if (!orderBy) return 0;
    if (a[orderBy] < b[orderBy]) return order === "asc" ? -1 : 1;
    if (a[orderBy] > b[orderBy]) return order === "asc" ? 1 : -1;
    return 0;
  });

  const visibleRows = showAll ? sortedRows : sortedRows.slice(0, 5);
  return (
    <Card sx={{width:'100%'}}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" mb={2}>
          <Typography fontWeight={600}>{title}</Typography>
          <Typography
            color="#1A1C1E"
            sx={{ cursor: "pointer", display:'inline-flex', alignItems:'center' }}
            onClick={() => setShowAll(prev => !prev)}
        >
            {showAll ? "Show less" : "See all "} <ArrowForwardIosIcon sx={{width:'18px', height:'18px'}} />
        </Typography>
        </Box>

        <Table>
          <TableHead>
            <TableRow sx={{backgroundColor:'#EEF2FF', color:'#212121', fontSize: '14px', fontWeight: 600 }}>
                <TableCell>#</TableCell>
              <TableCell onClick={() => handleSort("signupDate")} sx={{color:'#212121', whiteSpace:'nowrap', overflow:'hidden', maxWidth:{lg:'80px', xl:'160px'}, textOverflow:'ellipsis', fontSize: {lg:'12px', xl:'14px'}, fontWeight: 600, display: 'flex', alignItems:'center'}}>
                <Box
                    sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5, 
                    }}
                >
                    Sign Up Date
                    <ArrowDropDownIcon fontSize="small" /> </Box>
              </TableCell>
              <TableCell onClick={() => handleSort("name")} sx={{color:'#212121', whiteSpace:'nowrap', overflow:'hidden', maxWidth:{lg:'80px', xl:'160px'}, textOverflow:'ellipsis', fontSize: {lg:'12px', xl:'14px'}, fontWeight: 600,  alignContent:'center' }}>
                <Box
                    sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5, 
                    }}
                >
                    Patient Name
                    <ArrowDropDownIcon fontSize="small" /> </Box>
              </TableCell>
              <TableCell onClick={() => handleSort("email")} sx={{color:'#212121', whiteSpace:'nowrap', overflow:'hidden', maxWidth:{lg:'80px', xl:'160px'}, textOverflow:'ellipsis', fontSize: {lg:'12px', xl:'14px'}, fontWeight: 600,  alignContent:'center' }}>
                <Box
                    sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5,
                    }}
                >
                    Email Address
                    <ArrowDropDownIcon fontSize="small" /> </Box>
              </TableCell>
              <TableCell onClick={() => handleSort("phone")} sx={{color:'#212121', whiteSpace:'nowrap', overflow:'hidden', maxWidth:{lg:'80px', xl:'160px'}, textOverflow:'ellipsis', fontSize: {lg:'12px', xl:'14px'}, fontWeight: 600,  alignContent:'center' }}>
                <Box
                    sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5, 
                    }}
                >
                    Phone Number
                    </Box>
              </TableCell>
              <TableCell onClick={() => handleSort("lastSeen")} sx={{color:'#212121', whiteSpace:'nowrap', overflow:'hidden', maxWidth:{lg:'80px', xl:'160px'}, textOverflow:'ellipsis', fontSize: {lg:'12px', xl:'14px'}, fontWeight: 600,  alignContent:'center' }}>
                <Box
                    sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5, 
                    }}
                >
                    Last Seen Date & Time
                    <ArrowDropDownIcon fontSize="small" /> </Box>
              </TableCell>
              <TableCell onClick={() => handleSort("state")} sx={{color:'#212121', whiteSpace:'nowrap', overflow:'hidden', maxWidth:{lg:'80px', xl:'160px'}, textOverflow:'ellipsis', fontSize: {lg:'12px', xl:'14px'}, fontWeight: 600,  alignContent:'center' }}>
                <Box
                    sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5, 
                    }}
                >
                    Location
                    <ArrowDropDownIcon fontSize="small" /> </Box></TableCell>
              <TableCell onClick={() => handleSort("device")} sx={{color:'#212121', whiteSpace:'nowrap', overflow:'hidden', maxWidth:{lg:'80px', xl:'160px'}, textOverflow:'ellipsis', fontSize: {lg:'12px', xl:'14px'}, fontWeight: 600,  alignContent:'center' }}>
                <Box
                    sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5, 
                    }}
                >
                    Device
                    <ArrowDropDownIcon fontSize="small" /> </Box>
              </TableCell>
              <TableCell onClick={() => handleSort("status")} sx={{color:'#212121', whiteSpace:'nowrap', overflow:'hidden', maxWidth:{lg:'80px', xl:'160px'}, textOverflow:'ellipsis', fontSize: {lg:'12px', xl:'14px'}, fontWeight: 600,  alignContent:'center' }}>
                <Box
                    sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5,
                    }}
                >
                    Status
                    <ArrowDropDownIcon fontSize="small" /> </Box>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <TableRow key={i}>
                  {[...Array(8)].map((_, j) => (
                    <TableCell key={j}>
                      <Skeleton />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
                visibleRows.map((row, index) => (
                <TableRow key={row.id} sx={{
                    backgroundColor: index % 2 === 0 ? "#ffffff" : "#EEF2FF",
                  }}>
                  <TableCell>{row.sn}</TableCell>
                  <TableCell>{row.signupDate}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.email}</TableCell>
                  <TableCell>{row.phone}</TableCell>
                  <TableCell>{row.lastSeenDateTime}</TableCell>
                  <TableCell>{row.state}</TableCell>
                  <TableCell>{row.device}</TableCell>
                  <TableCell>
                    <Chip
                      label={row.status}
                      size="small"
                      sx={{
                        backgroundColor:
                        row.status === "verified"
                            ? "#ECF8F0CC"
                            : row.status === "pending"
                            ? "#FFE8B5CC"
                            : "#E0E0E0",
                        color:
                        row.status === "verified"
                            ? "#1C8C6E"
                            : row.status === "pending"
                            ? "#B26A00"
                            : "#424242",
                        fontWeight: 600,
                        borderRadius: '4px',
                        py: '6px',
                        px: '12px',
                        textTransform: "capitalize",
                    }}
                    />
                  </TableCell>
                </TableRow>))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default PatientsTable;
