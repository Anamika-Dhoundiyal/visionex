import React, { useEffect, useState } from 'react'
import { 
  Container, 
  Grid, 
  Typography, 
  Card,
  CardContent,
  Box,
  Chip,
  LinearProgress,
  Alert
} from '@mui/material'
import { useDispatch, useSelector } from 'react-redux';
import { calculateOverallAttendancePercentage } from '../../components/attendanceCalculator';
import CustomPieChart from '../../components/CustomPieChart';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import SeeNotice from '../../components/SeeNotice';
import CountUp from 'react-countup';
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';
import SchoolIcon from '@mui/icons-material/School';
import AssignmentIcon from '@mui/icons-material/Assignment';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const StudentHomePage = () => {
    const dispatch = useDispatch();
    const { userDetails, currentUser, loading, response } = useSelector((state) => state.user);
    const { subjectsList } = useSelector((state) => state.sclass);
    const [subjectAttendance, setSubjectAttendance] = useState([]);

    const classID = currentUser.sclassName._id

    useEffect(() => {
        dispatch(getUserDetails(currentUser._id, "Student"));
        dispatch(getSubjectList(classID, "ClassSubjects"));
    }, [dispatch, currentUser._id, classID]);

    const numberOfSubjects = subjectsList?.length ?? 0;

    useEffect(() => {
        if (userDetails) {
            setSubjectAttendance(userDetails.attendance || []);
        }
    }, [userDetails])

    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);
    const overallAbsentPercentage = 100 - overallAttendancePercentage;

    const chartData = [
        { name: 'Present', value: overallAttendancePercentage },
        { name: 'Absent', value: overallAbsentPercentage }
    ];

    const getAttendanceStatus = () => {
        if (overallAttendancePercentage >= 85) return { status: 'Excellent', color: 'success' };
        if (overallAttendancePercentage >= 75) return { status: 'Good', color: 'primary' };
        if (overallAttendancePercentage >= 60) return { status: 'Average', color: 'warning' };
        return { status: 'Needs Improvement', color: 'error' };
    };

    const attendanceStatus = getAttendanceStatus();

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            {/* Welcome Section */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, color: '#1e293b' }}>
                    Welcome back, {currentUser.name}!
                </Typography>
                <Typography variant="subtitle1" sx={{ color: '#64748b', mb: 2 }}>
                    Here's your academic overview for today
                </Typography>
            </Box>

            <Grid container spacing={3}>
                {/* Total Subjects Card */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', borderRadius: 3, boxShadow: 3, transition: '0.3s', '&:hover': { transform: 'translateY(-5px)', boxShadow: 6 } }}>
                        <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 3 }}>
                            <Box sx={{ backgroundColor: '#e0f2fe', borderRadius: '50%', p: 2, mb: 2 }}>
                                <SchoolIcon sx={{ fontSize: 40, color: '#0288d1' }} />
                            </Box>
                            <Typography variant="h6" component="div" sx={{ mb: 1, fontWeight: 600 }}>
                                Total Subjects
                            </Typography>
                            <Typography variant="h3" component="div" sx={{ color: '#0288d1', fontWeight: 700 }}>
                                <CountUp start={0} end={numberOfSubjects} duration={2.5} />
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Assignments Card */}
                <Grid item xs={12} sm={6} md={3}>
                    <Card sx={{ height: '100%', borderRadius: 3, boxShadow: 3, transition: '0.3s', '&:hover': { transform: 'translateY(-5px)', boxShadow: 6 } }}>
                        <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 3 }}>
                            <Box sx={{ backgroundColor: '#f3e5f5', borderRadius: '50%', p: 2, mb: 2 }}>
                                <AssignmentIcon sx={{ fontSize: 40, color: '#7b1fa2' }} />
                            </Box>
                            <Typography variant="h6" component="div" sx={{ mb: 1, fontWeight: 600 }}>
                                Assignments
                            </Typography>
                            <Typography variant="h3" component="div" sx={{ color: '#7b1fa2', fontWeight: 700 }}>
                                <CountUp start={0} end={15} duration={4} />
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Attendance Card */}
                <Grid item xs={12} md={6}>
                    <Card sx={{ height: '100%', borderRadius: 3, boxShadow: 3 }}>
                        <CardContent sx={{ p: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <TrendingUpIcon sx={{ color: '#2e7d32', mr: 1 }} />
                                <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
                                    Attendance Overview
                                </Typography>
                                <Chip 
                                    label={attendanceStatus.status} 
                                    color={attendanceStatus.color}
                                    size="small"
                                    sx={{ ml: 'auto' }}
                                />
                            </Box>
                            
                            {loading ? (
                                <Box sx={{ textAlign: 'center', py: 3 }}>
                                    <LinearProgress />
                                </Box>
                            ) : response ? (
                                <Alert severity="info" sx={{ borderRadius: 2 }}>
                                    No attendance data available yet
                                </Alert>
                            ) : (
                                <Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                                        <Typography variant="body2" color="text.secondary">
                                            Present: {overallAttendancePercentage.toFixed(1)}%
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            Absent: {overallAbsentPercentage.toFixed(1)}%
                                        </Typography>
                                    </Box>
                                    
                                    <Box sx={{ height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        {subjectAttendance && Array.isArray(subjectAttendance) && subjectAttendance.length > 0 ? (
                                            <CustomPieChart data={chartData} />
                                        ) : (
                                            <Typography variant="body2" color="text.secondary">
                                                No attendance records found
                                            </Typography>
                                        )}
                                    </Box>
                                </Box>
                            )}
                        </CardContent>
                    </Card>
                </Grid>

                {/* Recent Notices */}
                <Grid item xs={12}>
                    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
                        <CardContent sx={{ p: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <EmojiEventsIcon sx={{ color: '#f57c00', mr: 1 }} />
                                <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
                                    Recent Notices & Updates
                                </Typography>
                            </Box>
                            <SeeNotice />
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Container>
    )
}

export default StudentHomePage