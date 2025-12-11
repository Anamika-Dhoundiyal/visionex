import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { getUserDetails } from '../../../redux/userRelated/userHandle';
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
import { updateStudentFields } from '../../../redux/studentRelated/studentHandle';

import Popup from '../../../components/Popup';
import { BlueButton } from '../../../components/buttonStyles';
import ModernCard from '../../../components/ModernCard';
import {
    Box, InputLabel,
    MenuItem, Select,
    Typography, Stack,
    TextField, CircularProgress, FormControl, Container, Grid
} from '@mui/material';

const StudentExamMarks = ({ situation }) => {
    const dispatch = useDispatch();
    const { currentUser, userDetails, loading } = useSelector((state) => state.user);
    const { subjectsList } = useSelector((state) => state.sclass);
    const { response, error, statestatus } = useSelector((state) => state.student);
    const params = useParams()

    const [studentID, setStudentID] = useState("");
    const [subjectName, setSubjectName] = useState("");
    const [chosenSubName, setChosenSubName] = useState("");
    const [marksObtained, setMarksObtained] = useState("");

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
    }, [dispatch, userDetails]);

    const changeHandler = (event) => {
        const selectedSubject = subjectsList.find(
            (subject) => subject.subName === event.target.value
        );
        setSubjectName(selectedSubject.subName);
        setChosenSubName(selectedSubject._id);
    }

    const fields = { subName: chosenSubName, marksObtained }

    const submitHandler = (event) => {
        event.preventDefault()
        setLoader(true)
        dispatch(updateStudentFields(studentID, fields, "UpdateExamResult"))
    }

    useEffect(() => {
        if (response) {
            setLoader(false)
            setShowPopup(true)
            setMessage(response)
        }
        else if (error) {
            setLoader(false)
            setShowPopup(true)
            setMessage("error")
        }
        else if (statestatus === "added") {
            setLoader(false)
            setShowPopup(true)
            setMessage("Done Successfully")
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
                                    Student Exam Marks
                                </Typography>
                                <Typography variant="subtitle1" sx={{ color: '#64748b' }}>
                                    Enter marks for {userDetails.name}
                                </Typography>
                                {currentUser.teachSubject &&
                                    <Typography variant="h6" sx={{ color: '#7c3aed', fontWeight: 600, mt: 1 }}>
                                        Subject: {currentUser.teachSubject?.subName}
                                    </Typography>
                                }
                            </Box>
                            
                            <form onSubmit={submitHandler}>
                                <Grid container spacing={4}>
                                    {
                                        situation === "Student" &&
                                        <Grid item xs={12}>
                                            <FormControl fullWidth variant="outlined">
                                                <InputLabel id="subject-select-label">
                                                    Select Subject
                                                </InputLabel>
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
                                                                zIndex: 1300,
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
                                                    {subjectsList ?
                                                        subjectsList.map((subject, index) => (
                                                            <MenuItem key={index} value={subject.subName} sx={{ py: 1.5 }}>
                                                                {subject.subName}
                                                            </MenuItem>
                                                        ))
                                                        :
                                                        <MenuItem value="Select Subject" sx={{ py: 1.5 }}>
                                                            Add Subjects For Marks
                                                        </MenuItem>
                                                    }
                                                </Select>
                                            </FormControl>
                                        </Grid>
                                    }
                                    <Grid item xs={12}>
                                        <TextField 
                                            type="number" 
                                            label='Enter Marks'
                                            value={marksObtained} 
                                            required
                                            onChange={(e) => setMarksObtained(e.target.value)}
                                            variant="outlined"
                                            fullWidth
                                            sx={{ borderRadius: 3 }}
                                            InputLabelProps={{
                                                shrink: true,
                                            }}
                                            inputProps={{
                                                min: 0,
                                                max: 100,
                                                style: { borderRadius: '12px' }
                                            }}
                                        />
                                    </Grid>
                                </Grid>
                                <Box sx={{ mt: 5, display: 'flex', justifyContent: 'center' }}>
                                    <BlueButton
                                        size="large"
                                        sx={{ 
                                            minWidth: 220, 
                                            py: 1.8, 
                                            borderRadius: 4,
                                            fontSize: '1.1rem',
                                            fontWeight: 600,
                                            boxShadow: '0 8px 25px rgba(59, 130, 246, 0.3)',
                                            '&:hover': {
                                                boxShadow: '0 12px 30px rgba(59, 130, 246, 0.4)',
                                                transform: 'translateY(-2px)',
                                                transition: 'all 0.3s ease'
                                            }
                                        }}
                                        variant="contained"
                                        type="submit"
                                        disabled={loader}
                                    >
                                        {loader ? <CircularProgress size={28} color="inherit" /> : "Submit Marks"}
                                    </BlueButton>
                                </Box>
                            </form>
                        </Box>
                    </ModernCard>
                    <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
                </Container>
            }
        </>
    )
}

export default StudentExamMarks
