import React, { useState } from 'react';
import { Box, Card, CardContent, Skeleton, Typography } from '@mui/material'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Sector,
} from 'recharts';
import ArrowOutwardOutlinedIcon from '@mui/icons-material/ArrowOutwardOutlined';
import DonutCard from './DonutCard';


const PieChartCard = ({isLoading, data, title }) => {
    const COLORS = ["#FF9900","#FF8A9B",  "#5F82FF", "#22BB9C"  ]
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
            backgroundColor: '#22BB9C', 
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
    
    const [activeIndex, setActiveIndex] = useState(0);

    const total = data.reduce((sum, item) => sum + item.value, 0);
    const activeValue = data[activeIndex]?.value || 0;

    const percentage = Math.round((activeValue / total) * 100);
    

    const dataWithPercentage = data.map((item, index) => ({
    ...item,
    percentage: Math.round((item.value / total) * 100),
    color: COLORS[index % COLORS.length],
    }));

    const outerRadii = [100,84,88, 92,  ]; 
    const innerRadii = [55,70,63, 58,  ];

    // Custom shape that uses different outerRadius per segment
    const renderCustomShape = (props) => {
    const { cx, cy, startAngle, endAngle, fill, index } = props;
    
    return (
        <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadii[index]}
        outerRadius={90} // ← Different per segment!
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        />
    );
    };

  return (
    <Card>
        <CardContent>
            <Box display='flex' justifyContent='space-between' alignItems='center' mb={2} position='relative'>
                <Typography variant="body2" mb={2} color="#6C7278" fontWeight={600} fontSize='14px'>
                {title}
                </Typography>
                {/* <Box component='img' src={MoreIcon} sx={{float: 'right', cursor: 'pointer'}} /> */}
            </Box>
            <Box display='flex' alignItems='center' justifyContent='space-between'>
            {isLoading ? (<Skeleton height='200px' />)
            :(<ResponsiveContainer width='50%' height={300}>
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={90}
                        innerRadius={70}
                        shape={renderCustomShape}
                        dataKey="value"
                        nameKey="name"
                        paddingAngle={0}
                        onMouseEnter={(_, index) => setActiveIndex(index)}
                    >
                        {data.map((entry, index) => (
                            <Cell
                                key={`cell-${entry.name}`}
                                fill={COLORS[index % COLORS.length]}
                                transition="all 0.3s ease"
                                cursor="pointer"                                
                                
                            />
                            ))}
                    </Pie>
                    <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="22"
                        fontWeight="700"
                        fill="#111827"
                    >
                        {percentage}%
                    </text>
                    <Tooltip content={CustomTooltip} />
                    </PieChart>

            </ResponsiveContainer>
            )}
            
            <Box flexGrow={1} sx={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
    gap: 0.5, ml:'12px'}}>
                {dataWithPercentage.map((item, index) => (

                <DonutCard 
                    key={item.name}
                    title={item.name}
                    color={item.color}
                    percentage={item.percentage}
                    isActive={index === activeIndex}
                />
                ))}
            </Box>
        </Box>
        </CardContent>
    </Card>
  )
}

export default PieChartCard