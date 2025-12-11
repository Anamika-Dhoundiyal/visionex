import React, { useState, useEffect } from 'react';
import {
    Container,
    Typography,
    Box,
    Grid,
    Card,
    CardContent,
    Fade,
    Slide,
    Chip,
    ToggleButton,
    ToggleButtonGroup
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    Legend
} from 'recharts';
import {
    School as SchoolIcon,
    People as PeopleIcon,
    TrendingUp as TrendingUpIcon,
    CalendarToday as CalendarIcon,
    Assessment as AssessmentIcon
} from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { getAllStudents } from '../redux/studentRelated/studentHandle';
import { getAllSclasses } from '../redux/sclassRelated/sclassHandle';

const ChartContainer = styled(Card)`
    border-radius: 16px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    
    &:hover {
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
    }
`;

const ChartHeader = styled(Box)`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
    padding: 1.5rem 1.5rem 0;
`;

const IconWrapper = styled(Box)`
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    border-radius: 12px;
    padding: 12px;
    display: flex;
    align-items: 'center';
    justify-content: 'center';
`;

const StyledToggleButton = styled(ToggleButton)`
    border-radius: 12px !important;
    border: 1px solid #e2e8f0 !important;
    text-transform: none;
    font-weight: 600;
    
    &.Mui-selected {
        background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%) !important;
        color: white !important;
        border-color: #6366f1 !important;
    }
`;

const CustomTooltip = styled(Box)`
    background: rgba(0, 0, 0, 0.8);
    border-radius: 8px;
    padding: 8px 12px;
    color: white;
    font-size: 14px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
`;

const AdminDashboardCharts = () => {
    const dispatch = useDispatch();
    const { currentUser } = useSelector(state => state.user);
    const { studentsList } = useSelector(state => state.student);
    const { sclassesList } = useSelector(state => state.sclass);
    
    const [timeRange, setTimeRange] = useState('week');
    const [isLoading, setIsLoading] = useState(true);

    const adminID = currentUser._id;

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            await Promise.all([
                dispatch(getAllStudents(adminID)),
                dispatch(getAllSclasses(adminID, "Sclass"))
            ]);
            setIsLoading(false);
        };
        
        loadData();
    }, [adminID, dispatch]);

    // Process data for charts
    const getStudentsByCourse = () => {
        const courseData = {};
        
        studentsList?.forEach(student => {
            const className = student.sclassName?.sclassName || 'Unknown';
            courseData[className] = (courseData[className] || 0) + 1;
        });

        return Object.entries(courseData).map(([course, count]) => ({
            course,
            students: count,
            fill: `hsl(${Math.random() * 360}, 70%, 60%)`
        }));
    };

    const getAttendanceData = () => {
        // Simulated attendance data - in real app, this would come from API
        const baseData = {
            week: [
                { day: 'Mon', present: 85, absent: 15 },
                { day: 'Tue', present: 92, absent: 8 },
                { day: 'Wed', present: 78, absent: 22 },
                { day: 'Thu', present: 88, absent: 12 },
                { day: 'Fri', present: 95, absent: 5 }
            ],
            month: [
                { week: 'Week 1', present: 320, absent: 45 },
                { week: 'Week 2', present: 335, absent: 30 },
                { week: 'Week 3', present: 310, absent: 55 },
                { week: 'Week 4', present: 345, absent: 25 }
            ],
            year: [
                { month: 'Jan', present: 1250, absent: 180 },
                { month: 'Feb', present: 1180, absent: 220 },
                { month: 'Mar', present: 1320, absent: 160 },
                { month: 'Apr', present: 1280, absent: 200 },
                { month: 'May', present: 1350, absent: 150 },
                { month: 'Jun', present: 1290, absent: 190 }
            ]
        };

        return baseData[timeRange] || baseData.week;
    };

    const getPerformanceData = () => {
        return [
            { subject: 'Math', average: 78, target: 85 },
            { subject: 'Science', average: 82, target: 85 },
            { subject: 'English', average: 75, target: 85 },
            { subject: 'History', average: 80, target: 85 },
            { subject: 'Geography', average: 77, target: 85 }
        ];
    };

    const studentsByCourse = getStudentsByCourse();
    const attendanceData = getAttendanceData();
    const performanceData = getPerformanceData();


    const CustomTooltipComponent = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <CustomTooltip>
                    <Typography variant="body2" fontWeight="600">
                        {label}
                    </Typography>
                    {payload.map((entry, index) => (
                        <Typography key={index} variant="body2">
                            {entry.name}: {entry.value}
                        </Typography>
                    ))}
                </CustomTooltip>
            );
        }
        return null;
    };

    if (isLoading) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Box sx={{ textAlign: 'center', py: 8 }}>
                    <Typography variant="h6" color="text.secondary">
                        Loading charts...
                    </Typography>
                </Box>
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Fade in={true} timeout={800}>
                <Box>
                    <ChartHeader>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <IconWrapper>
                                <AssessmentIcon sx={{ color: 'white', fontSize: 24 }} />
                            </IconWrapper>
                            <Box>
                                <Typography variant="h5" fontWeight="700" color="text.primary">
                                    Analytics Dashboard
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Student statistics and performance insights
                                </Typography>
                            </Box>
                        </Box>
                        
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <ToggleButtonGroup
                                value={timeRange}
                                exclusive
                                onChange={(e, value) => value && setTimeRange(value)}
                                size="small"
                            >
                                <StyledToggleButton value="week">Week</StyledToggleButton>
                                <StyledToggleButton value="month">Month</StyledToggleButton>
                                <StyledToggleButton value="year">Year</StyledToggleButton>
                            </ToggleButtonGroup>
                        </Box>
                    </ChartHeader>

                    <Grid container spacing={4}>
                        {/* Students by Course Chart */}
                        <Grid item xs={12} lg={6}>
                            <Slide direction="up" in={true} timeout={600}>
                                <ChartContainer>
                                    <ChartHeader>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <PeopleIcon sx={{ color: '#6366f1' }} />
                                            <Typography variant="h6" fontWeight="600">
                                                Students by Course
                                            </Typography>
                                        </Box>
                                        <Chip 
                                            label={`${studentsList?.length || 0} Total`}
                                            color="primary"
                                            size="small"
                                            sx={{ borderRadius: 3 }}
                                        />
                                    </ChartHeader>
                                    <CardContent sx={{ pt: 0 }}>
                                        <ResponsiveContainer width="100%" height={300}>
                                            <BarChart data={studentsByCourse} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                                <XAxis 
                                                    dataKey="course" 
                                                    tick={{ fontSize: 12 }}
                                                    stroke="#64748b"
                                                />
                                                <YAxis tick={{ fontSize: 12 }} stroke="#64748b" />
                                                <Tooltip content={<CustomTooltipComponent />} />
                                                <Bar 
                                                    dataKey="students" 
                                                    fill="url(#colorGradient)"
                                                    radius={[4, 4, 0, 0]}
                                                />
                                                <defs>
                                                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.6}/>
                                                    </linearGradient>
                                                </defs>
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </ChartContainer>
                            </Slide>
                        </Grid>

                        {/* Attendance Chart */}
                        <Grid item xs={12} lg={6}>
                            <Slide direction="up" in={true} timeout={800}>
                                <ChartContainer>
                                    <ChartHeader>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <CalendarIcon sx={{ color: '#10b981' }} />
                                            <Typography variant="h6" fontWeight="600">
                                                Attendance Overview
                                            </Typography>
                                        </Box>
                                        <Chip 
                                            label={`${timeRange.charAt(0).toUpperCase() + timeRange.slice(1)}ly View`}
                                            color="success"
                                            size="small"
                                            sx={{ borderRadius: 3 }}
                                        />
                                    </ChartHeader>
                                    <CardContent sx={{ pt: 0 }}>
                                        <ResponsiveContainer width="100%" height={300}>
                                            <LineChart data={attendanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                                <XAxis 
                                                    dataKey={timeRange === 'week' ? 'day' : timeRange === 'month' ? 'week' : 'month'}
                                                    tick={{ fontSize: 12 }}
                                                    stroke="#64748b"
                                                />
                                                <YAxis tick={{ fontSize: 12 }} stroke="#64748b" />
                                                <Tooltip content={<CustomTooltipComponent />} />
                                                <Legend />
                                                <Line 
                                                    type="monotone" 
                                                    dataKey="present" 
                                                    stroke="#10b981" 
                                                    strokeWidth={3}
                                                    dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                                                    name="Present"
                                                />
                                                <Line 
                                                    type="monotone" 
                                                    dataKey="absent" 
                                                    stroke="#ef4444" 
                                                    strokeWidth={3}
                                                    dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                                                    name="Absent"
                                                />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </ChartContainer>
                            </Slide>
                        </Grid>

                        {/* Performance Chart */}
                        <Grid item xs={12} lg={8}>
                            <Slide direction="up" in={true} timeout={1000}>
                                <ChartContainer>
                                    <ChartHeader>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <TrendingUpIcon sx={{ color: '#f59e0b' }} />
                                            <Typography variant="h6" fontWeight="600">
                                                Academic Performance by Subject
                                            </Typography>
                                        </Box>
                                        <Chip 
                                            label="Current Term"
                                            color="warning"
                                            size="small"
                                            sx={{ borderRadius: 3 }}
                                        />
                                    </ChartHeader>
                                    <CardContent sx={{ pt: 0 }}>
                                        <ResponsiveContainer width="100%" height={350}>
                                            <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                                                <XAxis 
                                                    dataKey="subject" 
                                                    tick={{ fontSize: 12 }}
                                                    stroke="#64748b"
                                                />
                                                <YAxis 
                                                    domain={[0, 100]}
                                                    tick={{ fontSize: 12 }}
                                                    stroke="#64748b"
                                                />
                                                <Tooltip content={<CustomTooltipComponent />} />
                                                <Legend />
                                                <Bar 
                                                    dataKey="average" 
                                                    fill="#6366f1"
                                                    radius={[4, 4, 0, 0]}
                                                    name="Current Average"
                                                />
                                                <Bar 
                                                    dataKey="target" 
                                                    fill="#e2e8f0"
                                                    radius={[4, 4, 0, 0]}
                                                    name="Target (85%)"
                                                />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </CardContent>
                                </ChartContainer>
                            </Slide>
                        </Grid>

                        {/* Quick Stats */}
                        <Grid item xs={12} lg={4}>
                            <Slide direction="up" in={true} timeout={1200}>
                                <ChartContainer>
                                    <ChartHeader>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <SchoolIcon sx={{ color: '#8b5cf6' }} />
                                            <Typography variant="h6" fontWeight="600">
                                                Quick Stats
                                            </Typography>
                                        </Box>
                                    </ChartHeader>
                                    <CardContent sx={{ pt: 0 }}>
                                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Average Attendance
                                                </Typography>
                                                <Chip 
                                                    label="87%"
                                                    color="success"
                                                    size="small"
                                                    sx={{ borderRadius: 3, fontWeight: 600 }}
                                                />
                                            </Box>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Total Courses
                                                </Typography>
                                                <Chip 
                                                    label={sclassesList?.length || 0}
                                                    color="primary"
                                                    size="small"
                                                    sx={{ borderRadius: 3, fontWeight: 600 }}
                                                />
                                            </Box>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Average Performance
                                                </Typography>
                                                <Chip 
                                                    label="78%"
                                                    color="warning"
                                                    size="small"
                                                    sx={{ borderRadius: 3, fontWeight: 600 }}
                                                />
                                            </Box>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <Typography variant="body2" color="text.secondary">
                                                    Student Growth
                                                </Typography>
                                                <Chip 
                                                    label="+12%"
                                                    color="success"
                                                    size="small"
                                                    sx={{ borderRadius: 3, fontWeight: 600 }}
                                                />
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </ChartContainer>
                            </Slide>
                        </Grid>
                    </Grid>
                </Box>
            </Fade>
        </Container>
    );
};

export default AdminDashboardCharts;