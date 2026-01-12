import React, { useEffect, useState } from 'react'
import DashboardLayout from '../Components/layouts/DashboardLayouts'
import { CircularProgress, Grid, Box, Button, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { fetchDashboardStats, fetchPatientStats } from "../../src/api/dashboard.api";
import {testPatients} from "../../src/api/patient.api";
import StatCard from "../../src/Components/Dashboard/StatCard";
import useAuthStore from '../../src/Store/auth.store';
import StatCardSkeleton from "../../src/Components/Dashboard/StatCardSkeleton";
import DebugAuth from '../Store/debugAuth';
import LineChartCard from '../Components/Dashboard/LineChartCard';
import BarChartCard from '../Components/Dashboard/BarChartCard';
import PieChartCard from '../Components/Dashboard/PieChartCard';
import Calendar from '../../src/assets/Calendar.png';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PatientsTable from '../Components/Dashboard/PatientsTable';

const Dashboard = () => {
    
    const token = localStorage.getItem("token");

   const { data, isLoading } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: fetchDashboardStats,
    enabled: !!token, // only run if token exists


  });

  
  const { data: patientsData, isLoading: tableLoading } = useQuery({
      queryKey: ["patients-stats"],
      queryFn: fetchPatientStats,
      enabled: !!token, 
      
      
    });
    const patients = patientsData?.data || [];

    const rows = patients.map((patient, index) => ({
        id: patient.id,
        sn: index + 1,

        signupDate: patient.created_at
            ? new Date(patient.created_at).toISOString().split('T')[0]
            : "—",

        name:
            patient.first_name || patient.last_name
            ? `${patient.first_name ?? ""} ${patient.last_name ?? ""}`.trim()
            : "N/A",

        email: patient.email ?? "—",

        phone: patient.phone ?? "—",

        lastSeenDateTime: 
            patient.last_seen ? `${new Date(patient.last_seen).toISOString().split('T')[0]} ${new Date(patient.last_seen).toTimeString().slice(0,5)}` : "_",

        state:
            patient.state ??
            patient.user?.state ??
            "—",

        device:
            patient.user?.devices[0]?.device_name ??
            "—",

        status: patient.status ?? "unknown",
        }));

        console.log("PATIENTS RAW:", patients);
        console.log("TABLE ROWS:", rows);

//     const rows = [
//   {
//     id: 1,
//     sn: 1,
//     signupDate: "2026-01-08",
//     name: "Test Patient",
//     email: "test@iprescribe.com",
//     phone: "—",
//     state: "Lagos",
//     device: "Android",
//     status: "pending",
//   },
// ];



    const [search, setSearch] = useState("");
  
      const filteredPatients =
      patientsData?.data?.filter(patient =>
          patient.full_name?.toLowerCase().includes(search.toLowerCase()) ||
          patient.email?.toLowerCase().includes(search.toLowerCase())
      ) || [];
  //statcard data, tuff one
  const stats = data
  ? [
      {
        title: "Total Patients",
        value: data?.patients?.total_patients,
        percentage: data?.patients.patients_percentage_since_last_week,
        bg: '#F9F4FF',
      },
      {
        title: "Total Doctors",
        value: data?.doctors?.total_doctors,
        percentage: data?.doctors.doctors_percentage_since_last_week,
        bg: '#F6FAFD',
      },
{
        title: "Pending Reviews",
        value: data?.pending_reviews?.total_pending_reviews,
        percentage: data?.pending_reviews.pending_reviews_percentage_since_last_week,
        bg: '#FFF8ED',
      },
      {
        title: "Total Consultations",
        value: data?.consultations?.total_consultations,
        percentage: data?.consultations.consultations_percentage_since_last_week,
        bg: '#F9F4FF',
      },
      {
        title: "Total Prescriptions",
        value: data?.prescriptions?.total_prescriptions,
        percentage: data?.prescriptions.prescriptions_percentage_since_last_week,
        bg: '#F2FFFC',
      },
    ]
  : [];
  
    const mockData = [
    { month: 'Jan', count: 30 },
    { month: 'Feb', count: 45 },
    { month: 'Mar', count: 38 },
    { month: 'Apr', count: 50 },
    { month: 'May', count: 55 },
    { month: 'Jun', count: 48 },
    { month: 'Jul', count: 95 },
    { month: 'Aug', count: 76 },
    { month: 'Sep', count: 46 },
    { month: 'Oct', count: 58 },
    { month: 'Nov', count: 51 },
    { month: 'Dec', count: 44 },
    ];
    //chartdata + used mock data for prescribtion, do not forget to correct edit
    const chartData = data ? {
        consultations: data?.consultationsOverTime || mockData,
        prescriptions: data?.prescriptionVolumeTrend,
    } : [];

    //BarChart data + mergeing

    const barChartData = data?.active_doctors_vs_patients
  ? data.active_doctors_vs_patients.categories.map((month, index) => {
      const doctorsSeries = data.active_doctors_vs_patients.series.find(
        s => s.name === "Active Doctors"
      );

      const patientsSeries = data.active_doctors_vs_patients.series.find(
        s => s.name === "Active Patients"
      );

      return {
        month,
        "Active Doctors": doctorsSeries?.data[index] ?? 0,
        "Active Patients": patientsSeries?.data[index] ?? 0,
      };
    })
  : [];

    const piemockData = [
    { name: 'Cardiology', value: 30, color: '#FF6B9D', innerRadius: 60, outerRadius: 100 },
    { name: 'Pediatrics', value: 45, color: '#FFA726', innerRadius: 60, outerRadius: 90 },
    { name: 'Surgery', value: 15, color: '#00D4FF', innerRadius: 60, outerRadius: 95 },
    { name: 'Others', value: 10, color: '#4CAF50', innerRadius: 60, outerRadius: 85 },
  ];

    const pieChartData =
    data?.top_specialities_in_demand?.map(item => ({
        name: item.speciality,
        value: item.count,
    })) || [];

  return (
    <DashboardLayout>
      <Grid container spacing={{lg: 1, xl: 2}} wrap="nowrap"         
            sx={{
                overflowX: "auto",   
            }}>
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Box item key={i}>
                <StatCardSkeleton />
              </Box>
            ))
          : stats.map((item) => (
              <Box item key={item.title} sx={{flexGrow: 1}}>
                <StatCard
                  title={item.title}
                  value={item.value}
                  percentage={item.percentage}
                  bg={item.bg}
                />
              </Box>
            ))}
      </Grid>
        <Box display='flex' alignItems='center' justifyContent='space-between' mt={3} color='#1A1C1E'>
            <Box>
                <Typography variant='h4' fontSize='18px'>
                    Dashboard
                </Typography>
                <Typography variant='body' fontSize='14px'>
                    Latest update for the last 7 days. check now
                </Typography>
            </Box>
            <Box display='flex'>
                <Box sx={{backgroundColor:'#ffffff', border:'1px solid #DCE4E8', borderRadius:'8px', width: '256px', color: '#1A1C1E', mr:'8px', display:'flex', alignItems:'center', px:'16px'}}>
                    <Box component='img' src={Calendar} />
                    <Button type='button' variant='' sx={{textTransform:'none', backgroundColor:'transparent', }} >
                        12 Sept - 15 Sept 2025
                    </Button>
                </Box>
                <Button type='submit' variant='contained' sx={{backgroundColor:'#283C85', borderRadius:'10px', textTransform:'none'}}>
                    Export
                </Button>

            </Box>
        </Box>
        <Grid container spacing={2} mt={3} flexGrow= {1}>
            <Box item sx={{ width: '50%'}}>
                <LineChartCard
                title="Consultations Over Time"
                data={chartData?.consultations}
                isLoading={isLoading}
                color="#02A3F8"
                fillcolor="#69C8FF"
                />
            </Box>

            <Box item sx={{ }}>
                <LineChartCard
                title="Prescription Volume"
                data={chartData?.prescriptions}
                isLoading={isLoading}
                fillcolor='#095A60'
                color='#4AAF57'
                />
            </Box>
        </Grid>
        <Grid container spacing={2} mt={3} flexGrow= {1}>
            <Box width='50%'>
                <BarChartCard 
                    title='Active Doctors vs Active Patients'
                    data={barChartData}
                    isLoading={isLoading}
                />
            </Box>
            <Box width='48%'>
                <PieChartCard
                    title='Top Specialties in Demand'
                    data={pieChartData}
                    isLoading={isLoading}
                />
            </Box>
        </Grid>
        <Grid container spacing={2} mt={3} flexGrow= {1} width='100%'>
            <PatientsTable
                title="Recent Patients Sign Up"
                loading={tableLoading}
                // columns={patientColumns}
                rows={rows}
            />
        </Grid>
    </DashboardLayout>
  )
}

export default Dashboard