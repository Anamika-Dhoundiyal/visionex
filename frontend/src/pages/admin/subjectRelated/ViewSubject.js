import React, { useEffect, useState } from 'react'
import { getClassStudents, getSubjectDetails } from '../../../redux/sclassRelated/sclassHandle';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Tab, Container, Typography, BottomNavigation, BottomNavigationAction, Paper, Button, Stack, Card, CardContent, Grid, Avatar, Chip, Divider } from '@mui/material';
import { BlueButton, GreenButton, PurpleButton } from '../../../components/buttonStyles';
import TableTemplate from '../../../components/TableTemplate';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import BulkAttendanceManager from '../studentRelated/BulkAttendanceManager';
import BulkMarksManager from '../studentRelated/BulkMarksManager';

import InsertChartIcon from '@mui/icons-material/InsertChart';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';
import TableChartIcon from '@mui/icons-material/TableChart';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import AssessmentIcon from '@mui/icons-material/Assessment';
import SubjectIcon from '@mui/icons-material/MenuBook';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';
import ScheduleIcon from '@mui/icons-material/Schedule';

const ViewSubject = () => {
  const navigate = useNavigate()
  const params = useParams()
  const dispatch = useDispatch();
  const { subloading, subjectDetails, sclassStudents, getresponse, error } = useSelector((state) => state.sclass);

  const { classID, subjectID } = params

  useEffect(() => {
    dispatch(getSubjectDetails(subjectID, "Subject"));
    dispatch(getClassStudents(classID));
  }, [dispatch, subjectID, classID]);

  if (error) {
    console.log(error)
  }

  const [value, setValue] = useState('1');
  const [showBulkAttendance, setShowBulkAttendance] = useState(false);
  const [showBulkMarks, setShowBulkMarks] = useState(false);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const [selectedSection, setSelectedSection] = useState('attendance');
  const handleSectionChange = (event, newSection) => {
    setSelectedSection(newSection);
  };

  const handleBulkAttendanceSuccess = () => {
    // Refresh student data after bulk attendance update
    dispatch(getClassStudents(classID));
    setShowBulkAttendance(false);
  };

  const handleBulkMarksSuccess = () => {
    // Refresh student data after bulk marks update
    dispatch(getClassStudents(classID));
    setShowBulkMarks(false);
  };

  const studentColumns = [
    { id: 'rollNum', label: 'Roll No.', minWidth: 100 },
    { id: 'name', label: 'Name', minWidth: 170 },
  ]

  const studentRows = sclassStudents.map((student) => {
    return {
      rollNum: student.rollNum,
      name: student.name,
      id: student._id,
    };
  })

  const StudentsAttendanceButtonHaver = ({ row }) => {
    return (
      <>
        <BlueButton
          variant="contained"
          onClick={() => navigate("/Admin/students/student/" + row.id)}
        >
          View
        </BlueButton>
        <PurpleButton
          variant="contained"
          onClick={() =>
            navigate(`/Admin/subject/student/marks/${row.id}/${subjectID}`)
          }
        >
          Marks
        </PurpleButton>
      </>
    );
  };

  const StudentsMarksButtonHaver = ({ row }) => {
    return (
      <>
        <BlueButton
          variant="contained"
          onClick={() => navigate("/Admin/students/student/" + row.id)}
        >
          View
        </BlueButton>
        <PurpleButton variant="contained"
          onClick={() => navigate(`/Admin/subject/student/marks/${row.id}/${subjectID}`)}>
          Provide Marks
        </PurpleButton>
      </>
    );
  };

  const SubjectStudentsSection = () => {
    return (
      <>
        {getresponse ? (
          <>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
              <GreenButton
                variant="contained"
                onClick={() => navigate("/Admin/class/addstudents/" + classID)}
              >
                Add Students
              </GreenButton>
            </Box>
          </>
        ) : (
          <>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" gutterBottom>
                Students List:
              </Typography>
              
              <Stack direction="row" spacing={2}>
                {selectedSection === 'attendance' && (
                  <Button
                    variant="contained"
                    color="primary"
                    startIcon={<GroupAddIcon />}
                    onClick={() => setShowBulkAttendance(true)}
                    sx={{ borderRadius: 3 }}
                  >
                    Bulk Attendance
                  </Button>
                )}
                {selectedSection === 'marks' && (
                  <Button
                    variant="contained"
                    color="secondary"
                    startIcon={<AssessmentIcon />}
                    onClick={() => setShowBulkMarks(true)}
                    sx={{ borderRadius: 3 }}
                  >
                    Bulk Marks
                  </Button>
                )}
              </Stack>
            </Box>

            {selectedSection === 'attendance' &&
              <TableTemplate buttonHaver={StudentsAttendanceButtonHaver} columns={studentColumns} rows={studentRows} />
            }
            {selectedSection === 'marks' &&
              <TableTemplate buttonHaver={StudentsMarksButtonHaver} columns={studentColumns} rows={studentRows} />
            }

            <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
              <BottomNavigation value={selectedSection} onChange={handleSectionChange} showLabels>
                <BottomNavigationAction
                  label="Attendance"
                  value="attendance"
                  icon={selectedSection === 'attendance' ? <TableChartIcon /> : <TableChartOutlinedIcon />}
                />
                <BottomNavigationAction
                  label="Marks"
                  value="marks"
                  icon={selectedSection === 'marks' ? <InsertChartIcon /> : <InsertChartOutlinedIcon />}
                />
              </BottomNavigation>
            </Paper>

          </>
        )}
      </>
    )
  }

  const SubjectDetailsSection = () => {
    const numberOfStudents = sclassStudents.length;

    return (
      <>
        <Box sx={{ mb: 4 }}>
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
            Subject Details
          </Typography>
          
          <Grid container spacing={3}>
            {/* Subject Info Card */}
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
                      <SubjectIcon sx={{ fontSize: 28 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" sx={{ opacity: 0.9 }}>
                        Subject Name
                      </Typography>
                      <Typography variant="h4" sx={{ fontWeight: 700 }}>
                        {subjectDetails && subjectDetails.subName}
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
                      <ScheduleIcon sx={{ fontSize: 20 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                        Subject Code
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {subjectDetails && subjectDetails.subCode}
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
                      <AssessmentIcon sx={{ fontSize: 20 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="caption" sx={{ opacity: 0.8, display: 'block' }}>
                        Sessions
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {subjectDetails && subjectDetails.sessions}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Class & Teacher Info Card */}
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
                    Class & Teacher Information
                  </Typography>
                  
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
                        <SchoolIcon sx={{ fontSize: 20 }} />
                      </Avatar>
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Class Name
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {subjectDetails && subjectDetails.sclassName && subjectDetails.sclassName.sclassName}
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
                        <PersonIcon sx={{ fontSize: 20 }} />
                      </Avatar>
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Number of Students
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {numberOfStudents} Students
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  {subjectDetails && subjectDetails.teacher ? (
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar 
                          sx={{ 
                            bgcolor: 'info.light',
                            width: 40,
                            height: 40,
                            mr: 2
                          }}
                        >
                          <PersonIcon sx={{ fontSize: 20 }} />
                        </Avatar>
                        <Box>
                          <Typography variant="caption" color="text.secondary" display="block">
                            Assigned Teacher
                          </Typography>
                          <Typography variant="h6" sx={{ fontWeight: 600 }}>
                            {subjectDetails.teacher.name}
                          </Typography>
                        </Box>
                      </Box>
                      <Chip 
                        label="Assigned" 
                        color="success" 
                        variant="outlined"
                        sx={{ borderRadius: 3 }}
                      />
                    </Box>
                  ) : (
                    <Box sx={{ textAlign: 'center', py: 2 }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        No teacher assigned to this subject
                      </Typography>
                      <GreenButton 
                        variant="contained"
                        onClick={() => navigate("/Admin/teachers/addteacher/" + subjectDetails._id)}
                        sx={{ 
                          borderRadius: 3,
                          px: 3,
                          py: 1,
                          boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)',
                          '&:hover': {
                            boxShadow: '0 6px 16px rgba(34, 197, 94, 0.4)'
                          }
                        }}
                      >
                        Add Subject Teacher
                      </GreenButton>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </>
    );
  }

  return (
    <>
      {subloading ?
        < div > Loading...</div >
        :
        <>
          <Box sx={{ width: '100%', typography: 'body1', }} >
            <TabContext value={value}>
              <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <TabList onChange={handleChange} sx={{ position: 'fixed', width: '100%', bgcolor: 'background.paper', zIndex: 1 }}>
                  <Tab label="Details" value="1" />
                  <Tab label="Students" value="2" />
                </TabList>
              </Box>
              <Container sx={{ marginTop: "4rem", marginBottom: "4rem" }}>
                <TabPanel value="1">
                  <SubjectDetailsSection />
                </TabPanel>
                <TabPanel value="2">
                  <SubjectStudentsSection />
                </TabPanel>
              </Container>
            </TabContext>
          </Box>
        </>
      }

      {/* Bulk Attendance Manager Modal */}
      {showBulkAttendance && (
        <BulkAttendanceManager
          students={sclassStudents}
          subjectID={subjectID}
          subjectName={subjectDetails?.subName || 'Subject'}
          onClose={() => setShowBulkAttendance(false)}
          onSuccess={handleBulkAttendanceSuccess}
        />
      )}

      {/* Bulk Marks Manager Modal */}
      {showBulkMarks && (
        <BulkMarksManager
          students={sclassStudents}
          subjectID={subjectID}
          subjectName={subjectDetails?.subName || 'Subject'}
          onClose={() => setShowBulkMarks(false)}
          onSuccess={handleBulkMarksSuccess}
        />
      )}
    </>
  )
}

export default ViewSubject