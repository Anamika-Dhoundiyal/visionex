import React, { useEffect } from 'react';
import { getTeacherDetails } from '../../../redux/teacherRelated/teacherHandle';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Container, Typography, Card, CardContent, Grid, Stack, Avatar, Chip, Box, Divider } from '@mui/material';
import { Person as PersonIcon, School as SchoolIcon, Subject as SubjectIcon, Schedule as ScheduleIcon } from '@mui/icons-material';


const TeacherDetails = () => {
    const navigate = useNavigate();
    const params = useParams();
    const dispatch = useDispatch();
    const { loading, teacherDetails, error } = useSelector((state) => state.teacher);

    const teacherID = params.id;

    useEffect(() => {
        dispatch(getTeacherDetails(teacherID));
    }, [dispatch, teacherID]);

    if (error) {
        console.log(error);
    }

    const isSubjectNamePresent = teacherDetails?.teachSubject?.subName;

    const handleAddSubject = () => {
        navigate(`/Admin/teachers/choosesubject/${teacherDetails?.teachSclass?._id}/${teacherDetails?._id}`);
    };

    return (
        <>
            {loading ? (
                <div>Loading...</div>
            ) : (
                <Container maxWidth="lg" sx={{ py: 4 }}>
                    <Typography 
                        variant="h4" 
                        align="center" 
                        gutterBottom 
                        sx={{ 
                            fontWeight: 700,
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            mb: 4
                        }}
                    >
                        Teacher Details
                    </Typography>

                    <Grid container spacing={4}>
                        {/* Teacher Profile Card */}
                        <Grid item xs={12} md={6}>
                            <Card 
                                sx={{ 
                                    height: '100%',
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    color: 'white',
                                    borderRadius: 4,
                                    boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-4px)',
                                        boxShadow: '0 12px 40px rgba(102, 126, 234, 0.4)'
                                    }
                                }}
                            >
                                <CardContent sx={{ p: 4 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                                        <Avatar 
                                            sx={{ 
                                                bgcolor: 'rgba(255, 255, 255, 0.2)',
                                                width: 56,
                                                height: 56,
                                                mr: 2
                                            }}
                                        >
                                            <PersonIcon sx={{ fontSize: 28 }} />
                                        </Avatar>
                                        <Box>
                                            <Typography variant="h6" sx={{ opacity: 0.9 }}>
                                                Teacher Name
                                            </Typography>
                                            <Typography variant="h4" sx={{ fontWeight: 700 }}>
                                                {teacherDetails?.name}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    <Divider sx={{ bgcolor: 'rgba(255, 255, 255, 0.3)', my: 2 }} />

                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                        <Avatar 
                                            sx={{ 
                                                bgcolor: 'rgba(255, 255, 255, 0.2)',
                                                width: 40,
                                                height: 40,
                                                mr: 2
                                            }}
                                        >
                                            <SchoolIcon sx={{ fontSize: 20 }} />
                                        </Avatar>
                                        <Box>
                                            <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                                                Assigned Class
                                            </Typography>
                                            <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                                {teacherDetails?.teachSclass?.sclassName || 'Not Assigned'}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {isSubjectNamePresent && (
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Avatar 
                                                sx={{ 
                                                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                                                    width: 40,
                                                    height: 40,
                                                    mr: 2
                                                }}
                                            >
                                                <SubjectIcon sx={{ fontSize: 20 }} />
                                            </Avatar>
                                            <Box>
                                                <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                                                    Subject
                                                </Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                                    {teacherDetails?.teachSubject?.subName}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Subject Details Card */}
                        <Grid item xs={12} md={6}>
                            <Card 
                                sx={{ 
                                    height: '100%',
                                    borderRadius: 4,
                                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        transform: 'translateY(-2px)',
                                        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)'
                                    }
                                }}
                            >
                                <CardContent sx={{ p: 4 }}>
                                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: 'text.primary' }}>
                                        Subject Information
                                    </Typography>
                                    
                                    {isSubjectNamePresent ? (
                                        <>
                                            <Box sx={{ mb: 3 }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                                    <Avatar 
                                                        sx={{ 
                                                            bgcolor: 'primary.light',
                                                            width: 40,
                                                            height: 40,
                                                            mr: 2
                                                        }}
                                                    >
                                                        <SubjectIcon sx={{ fontSize: 20 }} />
                                                    </Avatar>
                                                    <Box>
                                                        <Typography variant="caption" color="text.secondary" display="block">
                                                            Subject Name
                                                        </Typography>
                                                        <Typography variant="h6" fontWeight="600">
                                                            {teacherDetails?.teachSubject?.subName}
                                                        </Typography>
                                                    </Box>
                                                </Box>

                                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                                    <Avatar 
                                                        sx={{ 
                                                            bgcolor: 'success.light',
                                                            width: 40,
                                                            height: 40,
                                                            mr: 2
                                                        }}
                                                    >
                                                        <ScheduleIcon sx={{ fontSize: 20 }} />
                                                    </Avatar>
                                                    <Box>
                                                        <Typography variant="caption" color="text.secondary" display="block">
                                                            Sessions per Week
                                                        </Typography>
                                                        <Typography variant="h6" fontWeight="600">
                                                            {teacherDetails?.teachSubject?.sessions}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </Box>

                                            <Chip 
                                                label="Subject Assigned" 
                                                color="success" 
                                                sx={{ 
                                                    borderRadius: 2,
                                                    fontWeight: 600
                                                }}
                                            />
                                        </>
                                    ) : (
                                        <>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                                                No subject has been assigned to this teacher yet. Assign a subject to get started.
                                            </Typography>
                                            
                                            <Button 
                                                variant="contained" 
                                                onClick={handleAddSubject}
                                                startIcon={<SubjectIcon />}
                                                sx={{ 
                                                    borderRadius: 3,
                                                    py: 1.5,
                                                    px: 3,
                                                    boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)',
                                                    '&:hover': {
                                                        boxShadow: '0 6px 16px rgba(34, 197, 94, 0.4)'
                                                    }
                                                }}
                                            >
                                                Assign Subject
                                            </Button>
                                        </>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            )}
        </>
    );
};

export default TeacherDetails;
