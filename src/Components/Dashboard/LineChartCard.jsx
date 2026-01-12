import {
  Card,
  CardContent,
  Typography,
  Skeleton,
  Box,
} from "@mui/material";
import ArrowOutwardOutlinedIcon from '@mui/icons-material/ArrowOutwardOutlined';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
  Area,
  ComposedChart,
} from "recharts";
import MoreIcon from '../../assets/more.png';

const LineChartCard = ({ title, data, isLoading, color, fillcolor }) => {
  const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          backgroundColor: "#30363D",
          border: "1px solid #EBEBEB",
          borderRadius: 8,
          padding: 10,
          fontSize: 12,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          color: '#FFFFFF',
        }}
      >
        <div style={{
          backgroundColor: color, 
          width: '14px',
          height: '14px',
          borderRadius: '50%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}><ArrowOutwardOutlinedIcon sx={{width: '12px', height: '12px', color: '#30363D'}} /></div>
        <div>{payload[0].value} consultations</div>
      </div>
    );
  }
  return null;
};
  return (
    <Card elevation={0} sx={{ width: '100%', height: 300, borderRadius: '6px', border: '1px solid #EBEBEB' }}>
      <CardContent>
        <Box display='flex' justifyContent='space-between' alignItems='center' mb={2}>
          <Typography variant="body2" mb={2} color="#6C7278" fontWeight={600} fontSize='14px'>
            {title}
          </Typography>
          <Box component='img' src={MoreIcon} sx={{float: 'right', cursor: 'pointer'}} />
        </Box>

        {isLoading ? (
          <Skeleton height={200} />
        ) : (
          <ResponsiveContainer width="100%" height={200}>
            <ComposedChart data={data}>
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#F4FBFF1C" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                vertical
                horizontal={false}
                stroke="#EBEBEB"
              />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#666' }}
            axisLine={{ stroke: '#EBEBEB' }}/>
              <YAxis tick={{ fontSize: 12, fill: '#666' }}
            axisLine={{ stroke: '#EBEBEB' }} />
              <Tooltip content={CustomTooltip} />
              <Area
                type="monotone"
                dataKey="count"
                stroke="none"
                fill="url(#areaGradient)"
              />
              <Line
                type="monotone"
                dataKey="count"
                stroke= {color}
                strokeWidth={3}
                dot={(props) => {
                  const { cx, cy, index } = props;
                  // Only show dot every 2 months
                  if (index % 2 === 0) {
                    return (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={4}
                        fill="#ffffff"
                        stroke={color}
                        strokeWidth={2}
                      />
                    );
                  }
                  return null; // No dot for other months
                }}
                activeDot={{ fill: fillcolor, stroke: color, strokeWidth: 2, r: 6 }}
                name="Consultations"
              />
              {/* <Legend verticalAlign="top" height={36} /> */}

            </ComposedChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
};

export default LineChartCard;
