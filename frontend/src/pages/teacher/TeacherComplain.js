import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Stack, TextField, Typography, Paper, Container } from '@mui/material';
import Popup from '../../components/Popup';
import { BlueButton } from '../../components/buttonStyles';
import { addStuff } from '../../redux/userRelated/userHandle';
import { useDispatch, useSelector } from 'react-redux';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';

const TeacherComplain = () => {
    const [complaint, setComplaint] = useState("");
    const [date, setDate] = useState("");

    const dispatch = useDispatch()

    const { status, currentUser, error } = useSelector(state => state.user);

    const user = currentUser._id
    const school = currentUser.school._id
    const address = "Complain"

    const [loader, setLoader] = useState(false)
    const [message, setMessage] = useState("");
    const [showPopup, setShowPopup] = useState(false);

    const fields = {
        user,
        date,
        complaint,
        school,
    };

    const submitHandler = (event) => {
        event.preventDefault()
        setLoader(true)
        dispatch(addStuff(fields, address))
    };

    useEffect(() => {
        if (status === "added") {
            setLoader(false)
            setShowPopup(true)
            setMessage("Complaint submitted successfully!")
            setComplaint("");
            setDate("");
        }
        else if (error) {
            setLoader(false)
            setShowPopup(true)
            setMessage("Network Error")
        }
    }, [status, error])

    return (
        <>
            <Container maxWidth="lg" sx={{ py: 4 }}>
                <Box
                    sx={{
                        flex: '1 1 auto',
                        alignItems: 'center',
                        display: 'flex',
                        justifyContent: 'center',
                        minHeight: '70vh'
                    }}
                >
                    <Box
                        sx={{
                            maxWidth: 600,
                            px: 4,
                            py: 6,
                            width: '100%'
                        }}
                    >
                        <Paper elevation={3} sx={{ p: 5, borderRadius: 4, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
                            <Stack spacing={3} sx={{ mb: 5, textAlign: 'center' }}>
                                <EmojiEmotionsIcon sx={{ fontSize: 56, color: 'white', mx: 'auto', mb: 2 }} />
                                <Typography variant="h4" sx={{ color: 'white', fontWeight: 'bold', mb: 2, lineHeight: 1.3 }}>
                                    You are doing Great! No Complaints
                                </Typography>
                                <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', lineHeight: 1.7, fontSize: '1.1rem' }}>
                                    If you have any concerns, feel free to share them below
                                </Typography>
                            </Stack>
                            <form onSubmit={submitHandler}>
                                <Stack spacing={4}>
                                    <TextField
                                        fullWidth
                                        label="Select Date"
                                        type="date"
                                        value={date}
                                        onChange={(event) => setDate(event.target.value)} required
                                        InputLabelProps={{
                                            shrink: true,
                                        }}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                borderRadius: 3,
                                                backgroundColor: 'rgba(255,255,255,0.95)',
                                                fontSize: '1rem'
                                            }
                                        }}
                                    />
                                    <TextField
                                        fullWidth
                                        label="Share your feedback or concern"
                                        variant="outlined"
                                        value={complaint}
                                        onChange={(event) => {
                                            setComplaint(event.target.value);
                                        }}
                                        required
                                        multiline
                                        rows={4}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                borderRadius: 3,
                                                backgroundColor: 'rgba(255,255,255,0.95)',
                                                fontSize: '1rem'
                                            }
                                        }}
                                        multiline
                                        rows={4}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                borderRadius: 3,
                                                backgroundColor: 'rgba(255,255,255,0.95)'
                                            }
                                        }}
                                    />
                                </Stack>
                                <BlueButton
                                    fullWidth
                                    size="large"
                                    sx={{ 
                                        mt: 5, 
                                        borderRadius: 3, 
                                        py: 1.5,
                                        fontSize: '1.1rem',
                                        fontWeight: 600,
                                        boxShadow: '0 4px 20px rgba(59, 130, 246, 0.3)',
                                        '&:hover': {
                                            boxShadow: '0 6px 24px rgba(59, 130, 246, 0.4)',
                                        }
                                    }}
                                    variant="contained"
                                    type="submit"
                                    disabled={loader}
                                >
                                    {loader ? <CircularProgress size={24} color="inherit" /> : "Submit Feedback"}
                                </BlueButton>
                            </form>
                        </Paper>
                    </Box>
                </Box>
            </Container>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </>
    );
};

export default TeacherComplain;
