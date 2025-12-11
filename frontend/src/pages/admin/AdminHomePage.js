import { Container, Grid, Paper, Card, CardContent, Typography, Box, Fade, Slide, Alert } from '@mui/material'
import SeeNotice from '../../components/SeeNotice';
import styled from 'styled-components';
import CountUp from 'react-countup';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { getAllSclasses } from '../../redux/sclassRelated/sclassHandle';
import { getAllStudents } from '../../redux/studentRelated/studentHandle';
import { getAllTeachers } from '../../redux/teacherRelated/teacherHandle';
import EnhancedLoading from '../../components/EnhancedLoading';
import { School, People, Class, AttachMoney } from '@mui/icons-material';

const AdminHomePage = () => {
    const dispatch = useDispatch();
    const { studentsList, loading: studentsLoading, error: studentsError } = useSelector((state) => state.student);
    const { sclassesList, loading: classesLoading, error: classesError } = useSelector((state) => state.sclass);
    const { teachersList, loading: teachersLoading, error: teachersError } = useSelector((state) => state.teacher);

    const { currentUser } = useSelector(state => state.user)
    const [isLoading, setIsLoading] = useState(true);

    const adminID = currentUser._id

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);
            try {
                await Promise.all([
                    dispatch(getAllStudents(adminID)),
                    dispatch(getAllSclasses(adminID, "Sclass")),
                    dispatch(getAllTeachers(adminID))
                ]);
            } catch (error) {
                console.error('Failed to load dashboard data:', error);
            } finally {
                setIsLoading(false);
            }
        };
        
        loadData();
    }, [adminID, dispatch]);

    const numberOfStudents = studentsList?.length || 0;
    const numberOfClasses = sclassesList?.length || 0;
    const numberOfTeachers = teachersList?.length || 0;

    // Check if any data failed to load but still show the dashboard
    const hasAnyError = studentsError || classesError || teachersError;

    if (isLoading || studentsLoading || classesLoading || teachersLoading) {
        return <EnhancedLoading message="Loading dashboard..." fullScreen={true} />;
    }

    return (
        <>
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Box sx={{ mb: 3 }}>
                    <Typography variant="h5" fontWeight="700">
                        Admin Overview
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Quick stats and recent notices for your school
                    </Typography>
                </Box>
                
                {hasAnyError && (
                    <Alert severity="warning" sx={{ mb: 3 }}>
                        Some data failed to load. Please check your network connection and try refreshing the page.
                    </Alert>
                )}
                
                <Grid container spacing={3}>
                    {/* Students Card */}
                    <Grid item xs={12} md={6} lg={3}>
                        <Slide direction="up" in={!isLoading} timeout={600}>
                            <StyledCard elevation={2}>
                                <CardContent sx={{ p: 3 }}>
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Box>
                                            <Typography variant="h6" color="text.secondary" gutterBottom>
                                                Total Students
                                            </Typography>
                                            <Typography variant="h3" component="div" fontWeight="bold" color="primary.main">
                                                <CountUp start={0} end={numberOfStudents} duration={2.5} />
                                            </Typography>
                                        </Box>
                                        <Box 
                                            sx={{ 
                                                backgroundColor: 'primary.light', 
                                                borderRadius: '50%', 
                                                p: 2,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}
                                        >
                                            <People sx={{ fontSize: 40, color: 'white' }} />
                                        </Box>
                                    </Box>
                                </CardContent>
                            </StyledCard>
                        </Slide>
                    </Grid>

                    {/* Classes Card */}
                    <Grid item xs={12} md={6} lg={3}>
                        <Slide direction="up" in={!isLoading} timeout={800}>
                            <StyledCard elevation={2}>
                                <CardContent sx={{ p: 3 }}>
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Box>
                                            <Typography variant="h6" color="text.secondary" gutterBottom>
                                                Total Classes
                                            </Typography>
                                            <Typography variant="h3" component="div" fontWeight="bold" color="secondary.main">
                                                <CountUp start={0} end={numberOfClasses} duration={5} />
                                            </Typography>
                                        </Box>
                                        <Box 
                                            sx={{ 
                                                backgroundColor: 'secondary.light', 
                                                borderRadius: '50%', 
                                                p: 2,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}
                                        >
                                            <School sx={{ fontSize: 40, color: 'white' }} />
                                        </Box>
                                    </Box>
                                </CardContent>
                            </StyledCard>
                        </Slide>
                    </Grid>

                    {/* Teachers Card */}
                    <Grid item xs={12} md={6} lg={3}>
                        <Slide direction="up" in={!isLoading} timeout={1000}>
                            <StyledCard elevation={2}>
                                <CardContent sx={{ p: 3 }}>
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Box>
                                            <Typography variant="h6" color="text.secondary" gutterBottom>
                                                Total Teachers
                                            </Typography>
                                            <Typography variant="h3" component="div" fontWeight="bold" color="success.main">
                                                <CountUp start={0} end={numberOfTeachers} duration={2.5} />
                                            </Typography>
                                        </Box>
                                        <Box 
                                            sx={{ 
                                                backgroundColor: 'success.light', 
                                                borderRadius: '50%', 
                                                p: 2,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}
                                        >
                                            <Class sx={{ fontSize: 40, color: 'white' }} />
                                        </Box>
                                    </Box>
                                </CardContent>
                            </StyledCard>
                        </Slide>
                    </Grid>

                    {/* Fees Card */}
                    <Grid item xs={12} md={6} lg={3}>
                        <Slide direction="up" in={!isLoading} timeout={1200}>
                            <StyledCard elevation={2}>
                                <CardContent sx={{ p: 3 }}>
                                    <Box display="flex" alignItems="center" justifyContent="space-between">
                                        <Box>
                                            <Typography variant="h6" color="text.secondary" gutterBottom>
                                                Fees Collection
                                            </Typography>
                                            <Typography variant="h3" component="div" fontWeight="bold" color="warning.main">
                                                $<CountUp start={0} end={23000} duration={2.5} />
                                            </Typography>
                                        </Box>
                                        <Box 
                                            sx={{ 
                                                backgroundColor: 'warning.light', 
                                                borderRadius: '50%', 
                                                p: 2,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}
                                        >
                                            <AttachMoney sx={{ fontSize: 40, color: 'white' }} />
                                        </Box>
                                    </Box>
                                </CardContent>
                            </StyledCard>
                        </Slide>
                    </Grid>

                    {/* Notices Section */}
                    <Grid item xs={12} md={12} lg={12}>
                        <Fade in={!isLoading} timeout={1400}>
                            <Paper elevation={2} sx={{ p: 3, borderRadius: 4 }}>
                                <Typography variant="h5" gutterBottom fontWeight="bold" color="text.primary">
                                    Recent Notices
                                </Typography>
                                <SeeNotice />
                            </Paper>
                        </Fade>
                    </Grid>
                </Grid>
            </Container>
        </>
    );
};


const StyledCard = styled(Card)`
  height: 100%;
  transition: all 0.3s ease-in-out;
  border-radius: 12px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(0,0,0,0.12) !important;
  }
`;


export default AdminHomePage;
