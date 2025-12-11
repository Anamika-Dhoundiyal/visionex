import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
import { deleteUser } from '../../../redux/userRelated/userHandle';
import PostAddIcon from '@mui/icons-material/PostAdd';
import {
    Box, IconButton, Card, CardContent, Grid, Typography, Container
} from '@mui/material';
import DeleteIcon from "@mui/icons-material/Delete";
import { BlueButton, GreenButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';
import SubjectIcon from '@mui/icons-material/Subject';
import ScheduleIcon from '@mui/icons-material/Schedule';
import ClassIcon from '@mui/icons-material/Class';

const ShowSubjects = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch();
    const { subjectsList, loading, error, response } = useSelector((state) => state.sclass);
    const { currentUser } = useSelector(state => state.user)

    useEffect(() => {
        dispatch(getSubjectList(currentUser._id, "AllSubjects"));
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
            dispatch(getSubjectList(currentUser._id, "AllSubjects"));
            setMessage("Subject deleted successfully!");
            setShowPopup(true);
        }).catch((error) => {
            setMessage("Failed to delete subject. Please try again.");
            setShowPopup(true);
        });
    }

    const SubjectCard = ({ subject, onDelete }) => {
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
                        <SubjectIcon sx={{ color: '#8b5cf6', mr: 2, fontSize: 28 }} />
                        <Typography variant="h6" component="h2" sx={{ fontWeight: 600, color: '#1e293b' }}>
                            {subject.subName}
                        </Typography>
                    </Box>
                    
                    <Box sx={{ mb: 3, flexGrow: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <ScheduleIcon sx={{ color: '#6b7280', mr: 1, fontSize: 18 }} />
                            <Typography variant="body2" color="text.secondary">
                                {subject.sessions} Sessions
                            </Typography>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <ClassIcon sx={{ color: '#6b7280', mr: 1, fontSize: 18 }} />
                            <Typography variant="body2" color="text.secondary">
                                {subject.sclassName.sclassName}
                            </Typography>
                        </Box>
                    </Box>
                    
                    <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                        <BlueButton 
                            variant="contained"
                            onClick={() => navigate(`/Admin/subjects/subject/${subject.sclassName._id}/${subject._id}`)}
                            sx={{ 
                                borderRadius: 3,
                                px: 2,
                                py: 0.8,
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                flex: 1
                            }}
                        >
                            View Details
                        </BlueButton>
                        
                        <IconButton 
                            onClick={() => onDelete(subject._id, "Subject")} 
                            sx={{ 
                                color: '#ef4444',
                                '&:hover': {
                                    backgroundColor: '#fee2e2',
                                }
                            }}
                        >
                            <DeleteIcon />
                        </IconButton>
                    </Box>
                </CardContent>
            </Card>
        );
    };

    const actions = [
        {
            icon: <PostAddIcon color="primary" />, name: 'Add New Subject',
            action: () => navigate("/Admin/subjects/chooseclass")
        },
        {
            icon: <DeleteIcon color="error" />, name: 'Delete All Subjects',
            action: () => deleteHandler(currentUser._id, "Subjects")
        }
    ];

    return (
        <>
            {loading ?
                <div>Loading...</div>
                :
                <>
                    {response ?
                        <Container maxWidth="lg" sx={{ py: 4 }}>
                            <Card elevation={0} sx={{ 
                                background: 'linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%)',
                                borderRadius: 4,
                                p: 4,
                                textAlign: 'center'
                            }}>
                                <CardContent>
                                    <SubjectIcon sx={{ fontSize: 64, color: '#8b5cf6', mb: 2 }} />
                                    <Typography variant="h5" gutterBottom color="primary.main" fontWeight="600">
                                        No Subjects Found
                                    </Typography>
                                    <Typography variant="body1" color="text.secondary" paragraph>
                                        You haven't added any subjects yet. Start by adding subjects to your classes.
                                    </Typography>
                                    <GreenButton 
                                        variant="contained" 
                                        onClick={() => navigate("/Admin/subjects/chooseclass")}
                                        sx={{ 
                                            mt: 2,
                                            px: 4,
                                            py: 1.5,
                                            borderRadius: 3,
                                            boxShadow: '0 4px 20px rgba(34, 197, 94, 0.3)',
                                            '&:hover': {
                                                boxShadow: '0 6px 25px rgba(34, 197, 94, 0.4)',
                                            }
                                        }}
                                    >
                                        Add Your First Subject
                                    </GreenButton>
                                </CardContent>
                            </Card>
                        </Container>
                        :
                        <Container maxWidth="lg" sx={{ py: 4 }}>
                            <Box sx={{ mb: 3 }}>
                                <Typography variant="h5" fontWeight="700" color="text.primary">
                                    Subject Management
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Manage subjects across all your classes
                                </Typography>
                            </Box>
                            
                            <Grid container spacing={3}>
                                {Array.isArray(subjectsList) && subjectsList.map((subject) => (
                                    <Grid item xs={12} sm={6} md={4} lg={3} key={subject._id}>
                                        <SubjectCard subject={subject} onDelete={deleteHandler} />
                                    </Grid>
                                ))}
                            </Grid>
                            <SpeedDialTemplate actions={actions} />
                        </Container>
                    }
                </>
            }
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />

        </>
    );
};

export default ShowSubjects;