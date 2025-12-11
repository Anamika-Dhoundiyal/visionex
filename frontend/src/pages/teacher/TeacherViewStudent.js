import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import { useNavigate, useParams } from 'react-router-dom'
import { Box, Button, Collapse, Container, Table, TableBody, TableHead, Typography, Paper, Card, CardContent, Grid, Stack, Avatar, Chip, Divider } from '@mui/material';
import { KeyboardArrowUp, KeyboardArrowDown, Person as PersonIcon, School as SchoolIcon, Business as BusinessIcon, Class as ClassIcon, Assessment as AssessmentIcon } from '@mui/icons-material';
import { calculateOverallAttendancePercentage, calculateSubjectAttendancePercentage, groupAttendanceBySubject } from '../../components/attendanceCalculator';
import CustomPieChart from '../../components/CustomPieChart'
import { PurpleButton } from '../../components/buttonStyles';
import { StyledTableCell, StyledTableRow } from '../../components/styles';
import styled from 'styled-components';

const TeacherViewStudent = () => {

    const navigate = useNavigate()
    const params = useParams()
    const dispatch = useDispatch();
    const { currentUser, userDetails, response, loading, error } = useSelector((state) => state.user);

    const address = "Student"
    const studentID = params.id
    const teachSubject = currentUser.teachSubject?.subName
    const teachSubjectID = currentUser.teachSubject?._id

    useEffect(() => {
        dispatch(getUserDetails(studentID, address));
    }, [dispatch, studentID]);

    if (response) { console.log(response) }
    else if (error) { console.log(error) }

    const [sclassName, setSclassName] = useState('');
    const [studentSchool, setStudentSchool] = useState('');
    const [subjectMarks, setSubjectMarks] = useState('');
    const [subjectAttendance, setSubjectAttendance] = useState([]);

    const [openStates, setOpenStates] = useState({});

    const handleOpen = (subId) => {
        setOpenStates((prevState) => ({
            ...prevState,
            [subId]: !prevState[subId],
        }));
    };

    useEffect(() => {
        if (userDetails) {
            setSclassName(userDetails.sclassName || '');
            setStudentSchool(userDetails.school || '');
            setSubjectMarks(userDetails.examResult || '');
            setSubjectAttendance(userDetails.attendance || []);
        }
    }, [userDetails]);

    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);
    const overallAbsentPercentage = 100 - overallAttendancePercentage;

    const chartData = [
        { name: 'Present', value: overallAttendancePercentage },
        { name: 'Absent', value: overallAbsentPercentage }
    ];

    return (
        <>
            {loading
                ?
                <>
                    <div>Loading...</div>
                </>
                :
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
                        Student Details
                    </Typography>

                    <Grid container spacing={4}>
                        {/* Student Profile Card */}
                        <Grid item xs={12} md={4}>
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
                                                Student Name
                                            </Typography>
                                            <Typography variant="h4" sx={{ fontWeight: 700 }}>
                                                {userDetails.name}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    <Divider sx={{ bgcolor: 'rgba(255, 255, 255, 0.3)', my: 2 }} />

                                    <Stack spacing={3}>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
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
                                                    Roll Number
                                                </Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                                    {userDetails.rollNum}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Avatar 
                                                sx={{ 
                                                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                                                    width: 40,
                                                    height: 40,
                                                    mr: 2
                                                }}
                                            >
                                                <ClassIcon sx={{ fontSize: 20 }} />
                                            </Avatar>
                                            <Box>
                                                <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                                                    Class
                                                </Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                                    {sclassName.sclassName}
                                                </Typography>
                                            </Box>
                                        </Box>

                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Avatar 
                                                sx={{ 
                                                    bgcolor: 'rgba(255, 255, 255, 0.2)',
                                                    width: 40,
                                                    height: 40,
                                                    mr: 2
                                                }}
                                            >
                                                <BusinessIcon sx={{ fontSize: 20 }} />
                                            </Avatar>
                                            <Box>
                                                <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                                                    School
                                                </Typography>
                                                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                                    {studentSchool.schoolName}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Attendance Overview Card */}
                        <Grid item xs={12} md={8}>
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
                                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                                        <Avatar 
                                            sx={{ 
                                                bgcolor: 'primary.light',
                                                width: 40,
                                                height: 40,
                                                mr: 2
                                            }}
                                        >
                                            <AssessmentIcon sx={{ fontSize: 20 }} />
                                        </Avatar>
                                        <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
                                            Attendance Overview
                                        </Typography>
                                    </Box>

                                    {subjectAttendance && Array.isArray(subjectAttendance) && subjectAttendance.length > 0 ? (
                                        <>
                                            <Box sx={{ height: 300, mb: 3 }}>
                                                <CustomPieChart data={chartData} />
                                            </Box>
                                            
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <Box sx={{ textAlign: 'center' }}>
                                                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'success.main' }}>
                                                        {overallAttendancePercentage.toFixed(1)}%
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Overall Attendance
                                                    </Typography>
                                                </Box>
                                                <Box sx={{ textAlign: 'center' }}>
                                                    <Typography variant="h5" sx={{ fontWeight: 700, color: 'error.main' }}>
                                                        {(100 - overallAttendancePercentage).toFixed(1)}%
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        Absent
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </>
                                    ) : (
                                        <Box sx={{ 
                                            textAlign: 'center', 
                                            py: 4,
                                            color: 'text.secondary'
                                        }}>
                                            <Typography variant="body1">
                                                No attendance data available
                                            </Typography>
                                        </Box>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Subject Attendance Details */}
                        <Grid item xs={12}>
                            <Card 
                                sx={{ 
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
                                        Subject-wise Attendance
                                    </Typography>

                                    {subjectAttendance && Array.isArray(subjectAttendance) && subjectAttendance.length > 0 ? (
                                        <Table>
                                            <TableHead>
                                                <StyledTableRow>
                                                    <StyledTableCell>Subject</StyledTableCell>
                                                    <StyledTableCell>Present</StyledTableCell>
                                                    <StyledTableCell>Total Sessions</StyledTableCell>
                                                    <StyledTableCell>Attendance %</StyledTableCell>
                                                    <StyledTableCell align="center">Actions</StyledTableCell>
                                                </StyledTableRow>
                                            </TableHead>
                                            {Object.entries(groupAttendanceBySubject(subjectAttendance)).map(([subName, { present, allData, subId, sessions }], index) => {
                                                if (subName === teachSubject) {
                                                    const subjectAttendancePercentage = calculateSubjectAttendancePercentage(present, sessions);
                                                    return (
                                                        <TableBody key={index}>
                                                            <StyledTableRow>
                                                                <StyledTableCell>{subName}</StyledTableCell>
                                                                <StyledTableCell>{present}</StyledTableCell>
                                                                <StyledTableCell>{sessions}</StyledTableCell>
                                                                <StyledTableCell>{subjectAttendancePercentage}%</StyledTableCell>
                                                                <StyledTableCell align="center">
                                                                    <Button 
                                                                        variant="contained" 
                                                                        onClick={() => handleOpen(subId)}
                                                                        sx={{ 
                                                                            backgroundColor: '#270843',
                                                                            color: 'white',
                                                                            borderRadius: '8px',
                                                                            '&:hover': {
                                                                                backgroundColor: '#3a0a5b',
                                                                            }
                                                                        }}
                                                                    >
                                                                        {openStates[subId] ? <KeyboardArrowUp /> : <KeyboardArrowDown />} Details
                                                                    </Button>
                                                                </StyledTableCell>
                                                            </StyledTableRow>
                                                            <StyledTableRow>
                                                                <StyledTableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
                                                                    <Collapse in={openStates[subId]} timeout="auto" unmountOnExit>
                                                                        <Box sx={{ margin: 1 }}>
                                                                            <Typography variant="h6" gutterBottom component="div">
                                                                                Attendance Details
                                                                            </Typography>
                                                                            <Table size="small" aria-label="purchases">
                                                                                <TableHead>
                                                                                    <StyledTableRow>
                                                                                        <StyledTableCell>Date</StyledTableCell>
                                                                                        <StyledTableCell align="right">Status</StyledTableCell>
                                                                                    </StyledTableRow>
                                                                                </TableHead>
                                                                                <TableBody>
                                                                                    {allData.map((data, index) => {
                                                                                        const date = new Date(data.date);
                                                                                        const dateString = date.toString() !== "Invalid Date" ? date.toISOString().substring(0, 10) : "Invalid Date";
                                                                                        return (
                                                                                            <StyledTableRow key={index}>
                                                                                                <StyledTableCell component="th" scope="row">
                                                                                                    {dateString}
                                                                                                </StyledTableCell>
                                                                                                <StyledTableCell align="right">{data.status}</StyledTableCell>
                                                                                            </StyledTableRow>
                                                                                        );
                                                                                    })}
                                                                                </TableBody>
                                                                            </Table>
                                                                        </Box>
                                                                    </Collapse>
                                                                </StyledTableCell>
                                                            </StyledTableRow>
                                                        </TableBody>
                                                    )
                                                }
                                                else {
                                                    return null
                                                }
                                            })}
                                        </Table>
                                    ) : (
                                        <Box sx={{ 
                                            textAlign: 'center', 
                                            py: 4,
                                            color: 'text.secondary'
                                        }}>
                                            <Typography variant="body1">
                                                No attendance records found
                                            </Typography>
                                        </Box>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>

                        {/* Subject Marks */}
                        {subjectMarks && Array.isArray(subjectMarks) && subjectMarks.length > 0 && (
                            <Grid item xs={12}>
                                <Card 
                                    sx={{ 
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
                                            Subject Marks
                                        </Typography>

                                        <Table>
                                            <TableHead>
                                                <StyledTableRow>
                                                    <StyledTableCell>Subject</StyledTableCell>
                                                    <StyledTableCell>Marks</StyledTableCell>
                                                </StyledTableRow>
                                            </TableHead>
                                            <TableBody>
                                                {subjectMarks.map((result, index) => {
                                                    if (result.subName.subName === teachSubject) {
                                                        return (
                                                            <StyledTableRow key={index}>
                                                                <StyledTableCell>{result.subName.subName}</StyledTableCell>
                                                                <StyledTableCell>{result.marksObtained}</StyledTableCell>
                                                            </StyledTableRow>
                                                        )
                                                    }
                                                    else if (!result.subName || !result.marksObtained) {
                                                        return null;
                                                    }
                                                    return null
                                                })}
                                            </TableBody>
                                        </Table>
                                    </CardContent>
                                </Card>
                            </Grid>
                        )}

                        {/* Action Buttons */}
                        <Grid item xs={12}>
                            <Card 
                                sx={{ 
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
                                        Actions
                                    </Typography>
                                    
                                    <Stack direction="row" spacing={2}>
                                        <Button 
                                            variant="contained" 
                                            onClick={() =>
                                                navigate(
                                                    `/Teacher/class/student/marks/${studentID}/${teachSubjectID}`
                                                )
                                            }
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
                                            Add Marks
                                        </Button>
                                    </Stack>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Container>
            }
        </>
    )
}

export default TeacherViewStudent
const StyledPaper = styled(Paper)`
    padding: 16px;
    margin: 16px 0;
    border-radius: 12px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    
    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }
`;
