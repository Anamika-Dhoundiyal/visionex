import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteUser, getUserDetails, updateUser } from '../../../redux/userRelated/userHandle';
import { useNavigate, useParams } from 'react-router-dom'
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
import { Box, Button, Collapse, IconButton, Table, TableBody, TableHead, Typography, Tab, Paper, BottomNavigation, BottomNavigationAction, Container, Avatar, Chip, Grid, Stack } from '@mui/material';
import styled from 'styled-components';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { KeyboardArrowUp, KeyboardArrowDown, Delete as DeleteIcon, Edit as EditIcon, School as SchoolIcon, Person as PersonIcon, Class as ClassIcon, Business as BusinessIcon } from '@mui/icons-material';
import { removeStuff, updateStudentFields } from '../../../redux/studentRelated/studentHandle';
import { calculateOverallAttendancePercentage, calculateSubjectAttendancePercentage, groupAttendanceBySubject } from '../../../components/attendanceCalculator';
import CustomBarChart from '../../../components/CustomBarChart'
import CustomPieChart from '../../../components/CustomPieChart'
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import ModernCard from '../../../components/ModernCard';
import { cardShadows } from '../../../styles/modernTheme';

import InsertChartIcon from '@mui/icons-material/InsertChart';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';
import TableChartIcon from '@mui/icons-material/TableChart';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import Popup from '../../../components/Popup';

const ViewStudent = () => {
    const [showTab, setShowTab] = useState(false);

    const navigate = useNavigate()
    const params = useParams()
    const dispatch = useDispatch()
    const { userDetails, response, loading, error } = useSelector((state) => state.user);

    const studentID = params.id
    const address = "Student"

    useEffect(() => {
        dispatch(getUserDetails(studentID, address));
    }, [dispatch, studentID])

    useEffect(() => {
        if (userDetails && userDetails.sclassName && userDetails.sclassName._id !== undefined) {
            dispatch(getSubjectList(userDetails.sclassName._id, "ClassSubjects"));
        }
    }, [dispatch, userDetails]);

    if (response) { console.log(response) }
    else if (error) { console.log(error) }

    const [name, setName] = useState('');
    const [rollNum, setRollNum] = useState('');
    const [password, setPassword] = useState('');
    const [sclassName, setSclassName] = useState('');
    const [studentSchool, setStudentSchool] = useState('');
    const [subjectMarks, setSubjectMarks] = useState([]);
    const [subjectAttendance, setSubjectAttendance] = useState([]);

    const [openStates, setOpenStates] = useState({});

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const handleOpen = (subId) => {
        setOpenStates((prevState) => ({
            ...prevState,
            [subId]: !prevState[subId],
        }));
    };

    const [value, setValue] = useState('1');

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const [selectedSection, setSelectedSection] = useState('table');
    const handleSectionChange = (event, newSection) => {
        setSelectedSection(newSection);
    };

    const fields = password === ""
        ? { name, rollNum }
        : { name, rollNum, password }

    useEffect(() => {
        if (userDetails) {
            setName(userDetails.name || '');
            setRollNum(userDetails.rollNum || '');
            setSclassName(userDetails.sclassName || '');
            setStudentSchool(userDetails.school || '');
            setSubjectMarks(userDetails.examResult || []);
            setSubjectAttendance(userDetails.attendance || []);
        }
    }, [userDetails]);

    const submitHandler = (event) => {
        event.preventDefault()
        dispatch(updateUser(fields, studentID, address))
            .then(() => {
                dispatch(getUserDetails(studentID, address));
            })
            .catch((error) => {
                console.error(error)
            })
    }

    const deleteHandler = () => {
        dispatch(deleteUser(studentID, address)).then(() => {
            setMessage("Student deleted successfully!");
            setShowPopup(true);
            setTimeout(() => {
                navigate(-1);
            }, 1500);
        }).catch((error) => {
            setMessage("Failed to delete student. Please try again.");
            setShowPopup(true);
        });
    }

    const removeHandler = (id, deladdress) => {
        dispatch(removeStuff(id, deladdress))
            .then(() => {
                dispatch(getUserDetails(studentID, address));
            })
    }

    const removeSubAttendance = (subId) => {
        dispatch(updateStudentFields(studentID, { subId }, "RemoveStudentSubAtten"))
            .then(() => {
                dispatch(getUserDetails(studentID, address));
            })
    }

    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);
    const overallAbsentPercentage = 100 - overallAttendancePercentage;

    const chartData = [
        { name: 'Present', value: overallAttendancePercentage },
        { name: 'Absent', value: overallAbsentPercentage }
    ];

    const subjectData = Object.entries(groupAttendanceBySubject(subjectAttendance)).map(([subName, { subCode, present, sessions }]) => {
        const subjectAttendancePercentage = calculateSubjectAttendancePercentage(present, sessions);
        return {
            subject: subName,
            attendancePercentage: subjectAttendancePercentage,
            totalClasses: sessions,
            attendedClasses: present
        };
    });

    const StudentAttendanceSection = () => {
        const renderTableSection = () => {
            return (
                <>
                    <h3>Attendance:</h3>
                    <Table>
                        <TableHead>
                            <StyledTableRow>
                                <StyledTableCell>Subject</StyledTableCell>
                                <StyledTableCell>Present</StyledTableCell>
                                <StyledTableCell>Total Sessions</StyledTableCell>
                                <StyledTableCell>Attendance Percentage</StyledTableCell>
                                <StyledTableCell align="center">Actions</StyledTableCell>
                            </StyledTableRow>
                        </TableHead>
                        {Object.entries(groupAttendanceBySubject(subjectAttendance)).map(([subName, { present, allData, subId, sessions }], index) => {
                            const subjectAttendancePercentage = calculateSubjectAttendancePercentage(present, sessions);
                            return (
                                <TableBody key={index}>
                                    <StyledTableRow>
                                        <StyledTableCell>{subName}</StyledTableCell>
                                        <StyledTableCell>{present}</StyledTableCell>
                                        <StyledTableCell>{sessions}</StyledTableCell>
                                        <StyledTableCell>{subjectAttendancePercentage}%</StyledTableCell>
                                        <StyledTableCell align="center">
                                            <Button variant="contained"
                                                onClick={() => handleOpen(subId)}>
                                                {openStates[subId] ? <KeyboardArrowUp /> : <KeyboardArrowDown />}Details
                                            </Button>
                                            <IconButton onClick={() => removeSubAttendance(subId)}>
                                                <DeleteIcon color="error" />
                                            </IconButton>
                                            <Button 
                                                variant="contained" 
                                                onClick={() => navigate(`/Admin/subject/student/attendance/${studentID}/${subId}`)}
                                                sx={{ 
                                                    backgroundColor: '#270843',
                                                    color: 'white',
                                                    borderRadius: '8px',
                                                    '&:hover': {
                                                        backgroundColor: '#3a0a5b',
                                                    }
                                                }}
                                            >
                                                Change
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
                                                                )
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
                        )}
                    </Table>
                    <Box sx={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between',
                        p: 2,
                        backgroundColor: 'rgba(99, 102, 241, 0.05)',
                        borderRadius: 2,
                        mb: 2
                    }}>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            Overall Attendance
                        </Typography>
                        <Chip 
                            label={`${overallAttendancePercentage.toFixed(1)}%`} 
                            color={overallAttendancePercentage >= 75 ? "success" : overallAttendancePercentage >= 60 ? "warning" : "error"} 
                            size="medium"
                            sx={{ borderRadius: 2, fontWeight: 600, fontSize: '1rem' }}
                        />
                    </Box>
                    <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center" sx={{ mt: 3 }}>
                        <Button 
                            variant="outlined" 
                            color="error" 
                            startIcon={<DeleteIcon />} 
                            onClick={() => removeHandler(studentID, "RemoveStudentAtten")}
                            sx={{ borderRadius: 3 }}
                        >
                            Delete All Records
                        </Button>
                        <Button 
                            variant="contained" 
                            startIcon={<EditIcon />}
                            onClick={() => navigate("/Admin/students/student/marks/" + studentID)}
                            sx={{ borderRadius: 3 }}
                        >
                            Add Marks
                        </Button>
                    </Stack>
                </>
            )
        }
        const renderChartSection = () => {
            return (
                <>
                    <CustomBarChart chartData={subjectData} dataKey="attendancePercentage" />
                </>
            )
        }
        return (
            <>
                {subjectAttendance && Array.isArray(subjectAttendance) && subjectAttendance.length > 0
                    ?
                    <>
                        {selectedSection === 'table' && renderTableSection()}
                        {selectedSection === 'chart' && renderChartSection()}

                        <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
                            <BottomNavigation value={selectedSection} onChange={handleSectionChange} showLabels>
                                <BottomNavigationAction
                                    label="Table"
                                    value="table"
                                    icon={selectedSection === 'table' ? <TableChartIcon /> : <TableChartOutlinedIcon />}
                                />
                                <BottomNavigationAction
                                    label="Chart"
                                    value="chart"
                                    icon={selectedSection === 'chart' ? <InsertChartIcon /> : <InsertChartOutlinedIcon />}
                                />
                            </BottomNavigation>
                        </Paper>
                    </>
                    :
                    <StyledPaper 
                        onClick={() => navigate("/Admin/students/student/marks/" + studentID)}
                    >
                        <Typography variant="h6" sx={{ fontWeight: 600, textAlign: 'center' }}>
                            Add Marks
                        </Typography>
                    </StyledPaper>
                }
            </>
        )
    }

    const StudentMarksSection = () => {
        const renderTableSection = () => {
            return (
                <>
                    <h3>Subject Marks:</h3>
                    <Table>
                        <TableHead>
                            <StyledTableRow>
                                <StyledTableCell>Subject</StyledTableCell>
                                <StyledTableCell>Marks</StyledTableCell>
                            </StyledTableRow>
                        </TableHead>
                        <TableBody>
                            {subjectMarks.map((result, index) => {
                                if (!result.subName || !result.marksObtained) {
                                    return null;
                                }
                                return (
                                    <StyledTableRow key={index}>
                                        <StyledTableCell>{result.subName.subName}</StyledTableCell>
                                        <StyledTableCell>{result.marksObtained}</StyledTableCell>
                                    </StyledTableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                    <Button variant="contained" sx={styles.styledButton} onClick={() => navigate("/Admin/students/student/marks/" + studentID)}>
                        Add Marks
                    </Button>
                </>
            )
        }
        const renderChartSection = () => {
            return (
                <>
                    <CustomBarChart chartData={subjectMarks} dataKey="marksObtained" />
                </>
            )
        }
        return (
            <>
                {subjectMarks && Array.isArray(subjectMarks) && subjectMarks.length > 0
                    ?
                    <>
                        {selectedSection === 'table' && renderTableSection()}
                        {selectedSection === 'chart' && renderChartSection()}

                        <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
                            <BottomNavigation value={selectedSection} onChange={handleSectionChange} showLabels>
                                <BottomNavigationAction
                                    label="Table"
                                    value="table"
                                    icon={selectedSection === 'table' ? <TableChartIcon /> : <TableChartOutlinedIcon />}
                                />
                                <BottomNavigationAction
                                    label="Chart"
                                    value="chart"
                                    icon={selectedSection === 'chart' ? <InsertChartIcon /> : <InsertChartOutlinedIcon />}
                                />
                            </BottomNavigation>
                        </Paper>
                    </>
                    :
                    <Button variant="contained" sx={styles.styledButton} onClick={() => navigate("/Admin/students/student/marks/" + studentID)}>
                        Add Marks
                    </Button>
                }
            </>
        )
    }

    const StudentDetailsSection = () => {
        const studentInfo = [
            { label: 'Full Name', value: userDetails?.name || 'N/A', icon: <PersonIcon /> },
            { label: 'Roll Number', value: userDetails?.rollNum || 'N/A', icon: <SchoolIcon /> },
            { label: 'Class', value: sclassName?.sclassName || 'N/A', icon: <ClassIcon /> },
            { label: 'School', value: studentSchool?.schoolName || 'N/A', icon: <BusinessIcon /> },
        ];

        return (
            <Box sx={{ py: 2 }}>
                <Grid container spacing={3}>
                    {/* Student Profile Card */}
                    <Grid item xs={12} md={4}>
                        <ModernCard
                            title="Student Profile"
                            subtitle="Personal Information"
                            icon={<PersonIcon />}
                            variant="gradient"
                            animation="slide"
                            animationDelay={0}
                            onEdit={() => setShowTab(!showTab)}
                            headerActions={
                                <Chip 
                                    label="Active Student" 
                                    color="success" 
                                    size="small"
                                    sx={{ borderRadius: 2 }}
                                />
                            }
                        >
                            <Stack spacing={2}>
                                {studentInfo.map((info, index) => (
                                    <Box key={index} sx={{ 
                                        display: 'flex', 
                                        alignItems: 'center', 
                                        gap: 2,
                                        p: 1.5,
                                        borderRadius: 2,
                                        backgroundColor: 'rgba(99, 102, 241, 0.05)',
                                        transition: 'all 0.2s ease',
                                        '&:hover': {
                                            backgroundColor: 'rgba(99, 102, 241, 0.1)',
                                            transform: 'translateX(4px)'
                                        }
                                    }}>
                                        <Avatar sx={{ 
                                            bgcolor: 'primary.light',
                                            width: 32,
                                            height: 32
                                        }}>
                                            {info.icon}
                                        </Avatar>
                                        <Box flex={1}>
                                            <Typography variant="caption" color="text.secondary" display="block">
                                                {info.label}
                                            </Typography>
                                            <Typography variant="body1" fontWeight="600">
                                                {info.value}
                                            </Typography>
                                        </Box>
                                    </Box>
                                ))}
                            </Stack>
                        </ModernCard>
                    </Grid>

                    {/* Attendance Overview Card */}
                    <Grid item xs={12} md={8}>
                        <ModernCard
                            title="Attendance Overview"
                            subtitle="Current attendance statistics"
                            variant="gradient"
                            animation="slide"
                            animationDelay={200}
                        >
                            {subjectAttendance && Array.isArray(subjectAttendance) && subjectAttendance.length > 0 ? (
                                <Box sx={{ height: 300 }}>
                                    <CustomPieChart data={chartData} />
                                </Box>
                            ) : (
                                <Box sx={{ 
                                    textAlign: 'center', 
                                    py: 4,
                                    color: 'text.secondary'
                                }}>
                                    <Typography variant="body1">
                                        No attendance data available
                                    </Typography>
                                    <Button 
                                        variant="contained" 
                                        sx={{ mt: 2 }}
                                        onClick={() => navigate(`/Admin/students/student/marks/${studentID}`)}
                                    >
                                        Add Marks
                                    </Button>
                                </Box>
                            )}
                        </ModernCard>
                    </Grid>

                    {/* Action Buttons */}
                    <Grid item xs={12}>
                        <Stack direction="row" spacing={2} justifyContent="flex-end">
                            <Button 
                                variant="outlined" 
                                color="warning"
                                startIcon={<EditIcon />}
                                onClick={() => setShowTab(!showTab)}
                                sx={{ borderRadius: 3 }}
                            >
                                Edit Student
                            </Button>
                            <Button 
                                variant="contained" 
                                color="error"
                                startIcon={<DeleteIcon />}
                                onClick={deleteHandler}
                                sx={{ borderRadius: 3 }}
                            >
                                Delete Student
                            </Button>
                        </Stack>
                    </Grid>
                </Grid>

                {/* Edit Form Collapse */}
                <Collapse in={showTab} timeout="auto" unmountOnExit sx={{ mt: 3 }}>
                    <ModernCard 
                        title="Edit Student Information"
                        subtitle="Update student details"
                        variant="gradient"
                        animation="fade"
                    >
                        <Box component="form" onSubmit={submitHandler} sx={{ mt: 2 }}>
                            <Grid container spacing={3}>
                                <Grid item xs={12} md={6}>
                                    <Typography variant="subtitle2" gutterBottom>
                                        Full Name
                                    </Typography>
                                    <input 
                                        className="registerInput" 
                                        type="text" 
                                        placeholder="Enter student's full name..."
                                        value={name}
                                        onChange={(event) => setName(event.target.value)}
                                        autoComplete="name" 
                                        required 
                                        style={{
                                            width: '100%',
                                            padding: '12px 16px',
                                            border: '2px solid #e2e8f0',
                                            borderRadius: 8,
                                            fontSize: '1rem',
                                            transition: 'all 0.2s ease',
                                            outline: 'none'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <Typography variant="subtitle2" gutterBottom>
                                        Roll Number
                                    </Typography>
                                    <input 
                                        className="registerInput" 
                                        type="number" 
                                        placeholder="Enter roll number..."
                                        value={rollNum}
                                        onChange={(event) => setRollNum(event.target.value)}
                                        required 
                                        style={{
                                            width: '100%',
                                            padding: '12px 16px',
                                            border: '2px solid #e2e8f0',
                                            borderRadius: 8,
                                            fontSize: '1rem',
                                            transition: 'all 0.2s ease',
                                            outline: 'none'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <Typography variant="subtitle2" gutterBottom>
                                        New Password (Optional)
                                    </Typography>
                                    <input 
                                        className="registerInput" 
                                        type="password" 
                                        placeholder="Enter new password..."
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        autoComplete="new-password"
                                        style={{
                                            width: '100%',
                                            padding: '12px 16px',
                                            border: '2px solid #e2e8f0',
                                            borderRadius: 8,
                                            fontSize: '1rem',
                                            transition: 'all 0.2s ease',
                                            outline: 'none'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = '#6366f1'}
                                        onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <Stack direction="row" spacing={2} justifyContent="flex-end">
                                        <Button 
                                            variant="outlined" 
                                            onClick={() => setShowTab(false)}
                                            sx={{ borderRadius: 3 }}
                                        >
                                            Cancel
                                        </Button>
                                        <Button 
                                            type="submit" 
                                            variant="contained"
                                            sx={{ borderRadius: 3 }}
                                        >
                                            Update Student
                                        </Button>
                                    </Stack>
                                </Grid>
                            </Grid>
                        </Box>
                    </ModernCard>
                </Collapse>
            </Box>
        )
    }

    return (
        <>
            {loading
                ?
                <>
                    <div>Loading...</div>
                </>
                :
                <>
                    <Box sx={{ width: '100%', typography: 'body1' }}>
                        <TabContext value={value}>
                            <Box sx={{ 
                                borderBottom: 1, 
                                borderColor: 'divider',
                                backgroundColor: '#ffffff',
                                position: 'sticky',
                                top: 0,
                                zIndex: 10,
                                boxShadow: cardShadows.light
                            }}>
                                <Container maxWidth="lg">
                                    <TabList onChange={handleChange} sx={{ minHeight: 64 }}>
                                        <Tab 
                                            label="Student Details" 
                                            value="1" 
                                            sx={{ 
                                                fontWeight: 600,
                                                fontSize: '0.95rem',
                                                minHeight: 64,
                                                px: 3
                                            }}
                                        />
                                        <Tab 
                                            label="Attendance" 
                                            value="2" 
                                            sx={{ 
                                                fontWeight: 600,
                                                fontSize: '0.95rem',
                                                minHeight: 64,
                                                px: 3
                                            }}
                                        />
                                        <Tab 
                                            label="Marks & Performance" 
                                            value="3" 
                                            sx={{ 
                                                fontWeight: 600,
                                                fontSize: '0.95rem',
                                                minHeight: 64,
                                                px: 3
                                            }}
                                        />
                                    </TabList>
                                </Container>
                            </Box>
                            <Container maxWidth="lg" sx={{ py: 4 }}>
                                <TabPanel value="1" sx={{ p: 0 }}>
                                    <StudentDetailsSection />
                                </TabPanel>
                                <TabPanel value="2" sx={{ p: 0 }}>
                                    <StudentAttendanceSection />
                                </TabPanel>
                                <TabPanel value="3" sx={{ p: 0 }}>
                                    <StudentMarksSection />
                                </TabPanel>
                            </Container>
                        </TabContext>
                    </Box>
                </>
            }
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </>
    )
}

export default ViewStudent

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
const styles = {
    attendanceButton: {
        marginLeft: "20px",
        backgroundColor: "#270843",
        "&:hover": {
            backgroundColor: "#3f1068",
        }
    },
    styledButton: {
        margin: "20px",
        backgroundColor: "#02250b",
        "&:hover": {
            backgroundColor: "#106312",
        }
    }
}
