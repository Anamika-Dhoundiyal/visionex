import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { getAllStudents } from '../../../redux/studentRelated/studentHandle';
import { deleteUser } from '../../../redux/userRelated/userHandle';

import {
    Box, IconButton, Card, CardContent, Grid, Typography, Container, Avatar, Menu, MenuItem, Button
} from '@mui/material';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import { BlueButton, GreenButton, PurpleButton } from '../../../components/buttonStyles';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import SchoolIcon from '@mui/icons-material/School';
import AssignmentIcon from '@mui/icons-material/Assignment';
import Popup from '../../../components/Popup';

const ShowStudents = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch();
    const { studentsList, loading, error, response } = useSelector((state) => state.student);
    const { currentUser } = useSelector(state => state.user)

    useEffect(() => {
        dispatch(getAllStudents(currentUser._id));
    }, [currentUser._id, dispatch]);

    if (error) {
        console.log(error);
    }

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const deleteHandler = (deleteID, address) => {
        console.log(deleteID);
        console.log(address);
        
        dispatch(deleteUser(deleteID, address)).then(() => {
            dispatch(getAllStudents(currentUser._id));
            setMessage("Student deleted successfully!");
            setShowPopup(true);
        }).catch((error) => {
            setMessage("Failed to delete student. Please try again.");
            setShowPopup(true);
        });
    }

    // Removed unused table-related variables for cleaner code

    const StudentCard = ({ student, onDelete }) => {
        const [anchorEl, setAnchorEl] = React.useState(null);
        const open = Boolean(anchorEl);

        const handleClick = (event) => {
            setAnchorEl(event.currentTarget);
        };

        const handleClose = () => {
            setAnchorEl(null);
        };

        const handleAttendance = () => {
            navigate("/Admin/students/student/attendance/" + student.id);
            handleClose();
        };

        const handleMarks = () => {
            navigate("/Admin/students/student/marks/" + student.id);
            handleClose();
        };

        const getInitials = (name) => {
            return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
        };

        return (
            <Card 
                elevation={0} 
                sx={{ 
                    borderRadius: 4, 
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                    border: '1px solid #e2e8f0',
                    transition: 'all 0.3s ease',
                    height: '100%',
                    '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                        border: '1px solid #cbd5e1',
                    }
                }}
            >
                <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar 
                            sx={{ 
                                backgroundColor: '#3b82f6', 
                                mr: 2,
                                width: 40,
                                height: 40,
                                fontSize: '1rem'
                            }}
                        >
                            {getInitials(student.name)}
                        </Avatar>
                        <Box>
                            <Typography variant="h6" component="h2" sx={{ fontWeight: 600, color: '#1e293b' }}>
                                {student.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Roll: {student.rollNum}
                            </Typography>
                        </Box>
                    </Box>
                    
                    <Box sx={{ mb: 3, flexGrow: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <SchoolIcon sx={{ color: '#6b7280', mr: 1, fontSize: 18 }} />
                            <Typography variant="body2" color="text.secondary">
                                {student.sclassName.sclassName}
                            </Typography>
                        </Box>
                    </Box>
                    
                    <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                        <BlueButton 
                            variant="contained"
                            onClick={() => navigate("/Admin/students/student/" + student.id)}
                            sx={{ 
                                borderRadius: 3,
                                px: 2,
                                py: 0.8,
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                flex: 1
                            }}
                        >
                            View Profile
                        </BlueButton>
                        
                        <PurpleButton 
                            variant="contained"
                            onClick={handleClick}
                            sx={{ 
                                borderRadius: 3,
                                px: 1.5,
                                py: 0.8,
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                minWidth: '40px'
                            }}
                        >
                            <AssignmentIcon />
                        </PurpleButton>
                        
                        <IconButton 
                            onClick={() => onDelete(student.id, "Student")} 
                            sx={{ 
                                color: '#ef4444',
                                '&:hover': {
                                    backgroundColor: '#fee2e2',
                                }
                            }}
                        >
                            <PersonRemoveIcon />
                        </IconButton>
                    </Box>
                </CardContent>
                
                <Menu
                    anchorEl={anchorEl}
                    id="student-actions-menu"
                    open={open}
                    onClose={handleClose}
                    onClick={handleClose}
                    PaperProps={{
                        elevation: 2,
                        sx: {
                            borderRadius: 3,
                            mt: 1,
                            '& .MuiMenuItem-root': {
                                py: 1.5,
                                px: 2,
                                borderRadius: 2,
                                mx: 0.5,
                                fontSize: '0.9rem'
                            }
                        }
                    }}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                >
                    <MenuItem onClick={handleAttendance}>
                        <AssignmentIcon sx={{ mr: 1, fontSize: 18 }} />
                        Take Attendance
                    </MenuItem>
                    <MenuItem onClick={handleMarks}>
                        <AssignmentIcon sx={{ mr: 1, fontSize: 18 }} />
                        Provide Marks
                    </MenuItem>
                </Menu>
            </Card>
        );
    };

    const actions = [
        {
            icon: <PersonAddAlt1Icon color="primary" />, name: 'Add New Student',
            action: () => navigate("/Admin/addstudents")
        },
        {
            icon: <PersonRemoveIcon color="error" />, name: 'Delete All Students',
            action: () => deleteHandler(currentUser._id, "Students")
        },
    ];

    return (
        <>
            {loading ?
                <div>Loading...</div>
                :
                <Container maxWidth="lg" sx={{ py: 4 }}>
                    <Box sx={{ mb: 4 }}>
                        <Typography variant="h4" fontWeight="700" color="text.primary" gutterBottom>
                            Student Management
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            Manage student profiles and academic records
                        </Typography>
                    </Box>
                    
                    {response ? (
                        <Box sx={{ textAlign: 'center', py: 4 }}>
                            <Typography variant="h6" color="text.secondary">
                                {response}
                            </Typography>
                            <Button 
                                variant="contained" 
                                onClick={() => navigate("/Admin/addstudents")}
                                sx={{ mt: 2 }}
                            >
                                Add Students
                            </Button>
                        </Box>
                    ) : (
                        Array.isArray(studentsList) && studentsList.length > 0 ? (
                            <Grid container spacing={4}>
                                {studentsList.map((student) => (
                                    <Grid item xs={12} sm={6} md={4} lg={3} key={student.id}>
                                        <StudentCard student={student} onDelete={deleteHandler} />
                                    </Grid>
                                ))}
                            </Grid>
                        ) : (
                            <Box sx={{ textAlign: 'center', py: 4 }}>
                                <Typography variant="h6" color="text.secondary">
                                    No students found
                                </Typography>
                                <Button 
                                    variant="contained" 
                                    onClick={() => navigate("/Admin/addstudents")}
                                    sx={{ mt: 2 }}
                                >
                                    Add Students
                                </Button>
                            </Box>
                        )
                    )}
                    <SpeedDialTemplate actions={actions} />
                </Container>
            }
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </>
    );
};

export default ShowStudents;
