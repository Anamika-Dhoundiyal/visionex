import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getUserDetails } from '../../../redux/userRelated/userHandle';
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
import { updateStudentFields } from '../../../redux/studentRelated/studentHandle';

import {
    Box, InputLabel,
    MenuItem, Select,
    Typography,
    TextField, CircularProgress, FormControl, Grid, Container
} from '@mui/material';
import { PurpleButton } from '../../../components/buttonStyles';
import Popup from '../../../components/Popup';
import ModernCard from '../../../components/ModernCard';

const StudentAttendance = ({ situation }) => {
    const dispatch = useDispatch();
    const { userDetails, loading } = useSelector((state) => state.user);
    const { subjectsList } = useSelector((state) => state.sclass);
    const { response, error, statestatus } = useSelector((state) => state.student);
    const params = useParams()

    const [studentID, setStudentID] = useState("");
    const [subjectName, setSubjectName] = useState("");
    const [chosenSubName, setChosenSubName] = useState("");
    const [status, setStatus] = useState('');
    const [date, setDate] = useState('');

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");
    const [loader, setLoader] = useState(false)

    useEffect(() => {
        if (situation === "Student") {
            setStudentID(params.id);
            const stdID = params.id
            dispatch(getUserDetails(stdID, "Student"));
        }
        else if (situation === "Subject") {
            const { studentID, subjectID } = params
            setStudentID(studentID);
            dispatch(getUserDetails(studentID, "Student"));
            setChosenSubName(subjectID);
        }
    }, [situation]);

    useEffect(() => {
        if (userDetails && userDetails.sclassName && situation === "Student") {
            dispatch(getSubjectList(userDetails.sclassName._id, "ClassSubjects"));
        }
    }, [userDetails, situation]);

    const changeHandler = (event) => {
        if (event.target.value === "Select Subject") {
            setSubjectName("");
            return;
        }
        const selectedSubject = subjectsList.find(
            (subject) => subject.subName === event.target.value
        );
        setSubjectName(selectedSubject.subName);
        setChosenSubName(selectedSubject._id);
    }

    const submitHandler = (event) => {
        event.preventDefault()
        setLoader(true)
        
        // Debug logging
        console.log('Submitting attendance:', {
            studentID,
            chosenSubName,
            status,
            date
        });
        
        const fields = {
            subName: chosenSubName,
            status: status,
            date: date,
        }
        
        if (date && status && chosenSubName) {
            dispatch(updateStudentFields(studentID, fields, "StudentAttendance"))
        } else {
            setLoader(false)
            setMessage("Please fill all the fields")
            setShowPopup(true)
        }
    }

    useEffect(() => {
        if (error) {
            setLoader(false)
            setMessage(error.message || "Failed to update attendance")
            setShowPopup(true)
        }
        else if (response) {
            setLoader(false)
            setShowPopup(true)
            setMessage(response)
        }
        else if (statestatus === "added") {
            setLoader(false)
            setShowPopup(true)
            setMessage("Attendance marked successfully")
        }
    }, [response, statestatus, error])

    return (
        <>
            {loading
                ?
                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh' }}>
                    <CircularProgress />
                </Box>
                :
                <Container maxWidth="md" sx={{ py: 4 }}>
                    <ModernCard>
                        <Box sx={{ p: 4 }}>
                            <Box sx={{ mb: 4, textAlign: 'center' }}>
                                <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 700, color: '#1e293b' }}>
                                    Student Attendance
                                </Typography>
                                <Typography variant="subtitle1" sx={{ color: '#64748b' }}>
                                    Mark attendance for {userDetails.name}
                                </Typography>
                            </Box>

                            <form onSubmit={submitHandler}>
                                <Grid container spacing={4}>
                                    {situation === "Student" && (
                                        <Grid item xs={12}>
                                            <FormControl fullWidth variant="outlined">
                                                <InputLabel id="subject-select-label">Select Subject</InputLabel>
                                                <Select
                                                    labelId="subject-select-label"
                                                    id="subject-select"
                                                    value={subjectName}
                                                    label="Choose Subject"
                                                    onChange={changeHandler}
                                                    required
                                                    sx={{ borderRadius: 3 }}
                                                    MenuProps={{
                                                        PaperProps: {
                                                            sx: {
                                                                zIndex: 1400,
                                                                maxHeight: 250,
                                                                '& .MuiMenuItem-root': {
                                                                    py: 1.5,
                                                                    fontSize: '0.95rem',
                                                                    '&:hover': {
                                                                        backgroundColor: '#f1f5f9',
                                                                    },
                                                                    '&.Mui-selected': {
                                                                        backgroundColor: '#e0e7ff',
                                                                        '&:hover': {
                                                                            backgroundColor: '#c7d2fe',
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }}
                                                >
                                                    {subjectsList ? (
                                                        subjectsList.map((subject, index) => (
                                                            <MenuItem key={index} value={subject.subName} sx={{ py: 1.5 }}>
                                                                {subject.subName}
                                                            </MenuItem>
                                                        ))
                                                    ) : (
                                                        <MenuItem value="Select Subject" sx={{ py: 1.5 }}>
                                                            Add Subjects For Attendance
                                                        </MenuItem>
                                                    )}
                                                </Select>
                                            </FormControl>
                                        </Grid>
                                    )}

                                    <Grid item xs={12} sm={6}>
                                        <FormControl fullWidth variant="outlined">
                                            <InputLabel id="attendance-status-label">Attendance Status</InputLabel>
                                            <Select
                                                labelId="attendance-status-label"
                                                id="attendance-status"
                                                value={status}
                                                label="Attendance Status"
                                                onChange={(event) => setStatus(event.target.value)}
                                                required
                                                sx={{ borderRadius: 3 }}
                                                MenuProps={{
                                                    PaperProps: {
                                                        sx: {
                                                            zIndex: 1400,
                                                            maxHeight: 200,
                                                            '& .MuiMenuItem-root': {
                                                                py: 1.5,
                                                                fontSize: '0.95rem',
                                                                '&:hover': {
                                                                    backgroundColor: '#f1f5f9',
                                                                },
                                                                '&.Mui-selected': {
                                                                    backgroundColor: '#e0e7ff',
                                                                    '&:hover': {
                                                                        backgroundColor: '#c7d2fe',
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                }}
                                            >
                                                <MenuItem value="Present" sx={{ color: '#2e7d32', py: 1.5, fontWeight: 500 }}>✓ Present</MenuItem>
                                                <MenuItem value="Absent" sx={{ color: '#d32f2f', py: 1.5, fontWeight: 500 }}>✗ Absent</MenuItem>
                                            </Select>
                                        </FormControl>
                                    </Grid>

                                    <Grid item xs={12} sm={6}>
                                        <TextField
                                            label="Select Date"
                                            type="date"
                                            value={date}
                                            onChange={(event) => setDate(event.target.value)}
                                            required
                                            variant="outlined"
                                            sx={{ borderRadius: 3 }}
                                            InputLabelProps={{
                                                shrink: true,
                                            }}
                                            inputProps={{
                                                style: { borderRadius: '12px' }
                                            }}
                                        />
                                    </Grid>
                                </Grid>

                                <Box sx={{ mt: 5, display: 'flex', justifyContent: 'center' }}>
                                    <PurpleButton
                                        size="large"
                                        variant="contained"
                                        type="submit"
                                        disabled={loader}
                                        sx={{ 
                                            minWidth: 220, 
                                            py: 1.8, 
                                            borderRadius: 4,
                                            fontSize: '1.1rem',
                                            fontWeight: 600,
                                            boxShadow: '0 8px 25px rgba(142, 68, 173, 0.3)',
                                            '&:hover': {
                                                boxShadow: '0 12px 30px rgba(142, 68, 173, 0.4)',
                                                transform: 'translateY(-2px)',
                                                transition: 'all 0.3s ease'
                                            }
                                        }}
                                    >
                                        {loader ? <CircularProgress size={28} color="inherit" /> : "Submit Attendance"}
                                    </PurpleButton>
                                </Box>
                            </form>
                        </Box>
                    </ModernCard>
                </Container>
            }
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </>
    )
}

export default StudentAttendance
