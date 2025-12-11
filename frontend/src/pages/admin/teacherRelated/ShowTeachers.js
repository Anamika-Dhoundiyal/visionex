import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'
import { getAllTeachers } from '../../../redux/teacherRelated/teacherHandle';
import { deleteUser } from '../../../redux/userRelated/userHandle';
import {
    Paper, Table, TableBody, TableContainer,
    TableHead, TablePagination, Button, Box, IconButton, Typography, Container, Card, CardContent, Grid, Avatar
} from '@mui/material';

import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import { BlueButton } from '../../../components/buttonStyles';

import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import TeacherIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import Popup from '../../../components/Popup';

const ShowTeachers = () => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { teachersList, loading, error, response } = useSelector((state) => state.teacher);
    const { currentUser } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(getAllTeachers(currentUser._id));
    }, [currentUser._id, dispatch]);

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const actions = [
        {
            icon: <PersonAddAlt1Icon color="primary" />, name: 'Add New Teacher',
            action: () => navigate("/Admin/teachers/chooseclass")
        },
        {
            icon: <PersonRemoveIcon color="error" />, name: 'Delete All Teachers',
            action: () => deleteHandler(currentUser._id, "Teachers")
        },
    ];

    const deleteHandler = (deleteID, address) => {
        console.log(deleteID);
        console.log(address);
        
        dispatch(deleteUser(deleteID, address)).then(() => {
            dispatch(getAllTeachers(currentUser._id, "AllTeachers"));
            setMessage("Teacher deleted successfully!");
            setShowPopup(true);
        }).catch((error) => {
            setMessage("Failed to delete teacher. Please try again.");
            setShowPopup(true);
        });
    };



    const TeacherCard = ({ teacher, onDelete }) => {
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
                                backgroundColor: '#8b5cf6', 
                                mr: 2,
                                width: 40,
                                height: 40,
                                fontSize: '1rem'
                            }}
                        >
                            {getInitials(teacher.name)}
                        </Avatar>
                        <Typography variant="h6" component="h2" sx={{ fontWeight: 600, color: '#1e293b' }}>
                            {teacher.name}
                        </Typography>
                    </Box>
                    
                    <Box sx={{ mb: 3, flexGrow: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <EmailIcon sx={{ color: '#6b7280', mr: 1, fontSize: 18 }} />
                            <Typography variant="body2" color="text.secondary">
                                {teacher.email}
                            </Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <TeacherIcon sx={{ color: '#6b7280', mr: 1, fontSize: 18 }} />
                            <Typography variant="body2" color="text.secondary">
                                {teacher.teachSubject?.subName || "N/A"}
                            </Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <PhoneIcon sx={{ color: '#6b7280', mr: 1, fontSize: 18 }} />
                            <Typography variant="body2" color="text.secondary">
                                {teacher.teachSclass.sclassName}
                            </Typography>
                        </Box>
                    </Box>
                    
                    <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                        <BlueButton 
                            variant="contained"
                            onClick={() => navigate("/Admin/teachers/teacher/" + teacher._id)}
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
                        
                        <IconButton 
                            onClick={() => onDelete(teacher._id, "Teacher")} 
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
            </Card>
        );
    };

    if (loading) {
        return (
            <>
                <div>Loading...</div>
                <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
            </>
        );
    }
    
    if (response) {
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Typography variant="h6" color="text.secondary" align="center">
                    {response}
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                    <Button variant="contained" onClick={() => navigate("/Admin/teachers/chooseclass")}>
                        Add Teacher
                    </Button>
                </Box>
            </Container>
        );
    }
    
    if (error) {
        console.log(error);
        return (
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Typography variant="h6" color="error">
                    Error loading teachers. Please try again.
                </Typography>
            </Container>
        );
    }

    // Default return for table view when we have data
    const columns = [
        { id: 'name', label: 'Name', minWidth: 170 },
        { id: 'teachSubject', label: 'Subject', minWidth: 100 },
        { id: 'teachSclass', label: 'Class', minWidth: 170 },
    ];

    const rows = teachersList.map((teacher) => {
        return {
            name: teacher.name,
            teachSubject: teacher.teachSubject?.subName || null,
            teachSclass: teacher.teachSclass.sclassName,
            teachSclassID: teacher.teachSclass._id,
            id: teacher._id,
        };
    });

    // Card view for teachers
    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Box sx={{ mb: 3 }}>
                <Typography variant="h5" fontWeight="700" color="text.primary">
                    Teacher Management
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Manage teacher profiles and assignments
                </Typography>
            </Box>
            
            {Array.isArray(teachersList) && teachersList.length > 0 ? (
                <Grid container spacing={3}>
                    {teachersList.map((teacher) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={teacher._id}>
                            <TeacherCard teacher={teacher} onDelete={deleteHandler} />
                        </Grid>
                    ))}
                </Grid>
            ) : (
                <Box sx={{ textAlign: 'center', py: 4 }}>
                    <Typography variant="h6" color="text.secondary">
                        No teachers found
                    </Typography>
                    <Button 
                        variant="contained" 
                        onClick={() => navigate("/Admin/teachers/chooseclass")}
                        sx={{ mt: 2 }}
                    >
                        Add Teacher
                    </Button>
                </Box>
            )}
            
            <SpeedDialTemplate actions={actions} />
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Container>
    );
}

export default ShowTeachers;
