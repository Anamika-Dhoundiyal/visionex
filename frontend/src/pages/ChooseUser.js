import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid,
  Paper,
  Box,
  Container,
  CircularProgress,
  Backdrop,
  Typography,
  Fade,
  Zoom,
} from '@mui/material';
import { AccountCircle, School, Group } from '@mui/icons-material';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';

const ChooseUser = ({ visitor }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const password = "zxc"

  const { status, currentUser, currentRole } = useSelector(state => state.user);;

  const [loader, setLoader] = useState(false)
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const navigateHandler = (user) => {
    if (user === "Admin") {
      if (visitor === "guest") {
        const email = "yogendra@12"
        const fields = { email, password }
        setLoader(true)
        dispatch(loginUser(fields, user))
      }
      else {
        navigate('/Adminlogin');
      }
    }

    else if (user === "Student") {
      if (visitor === "guest") {
        const rollNum = "1"
        const studentName = "Dipesh Awasthi"
        const fields = { rollNum, studentName, password }
        setLoader(true)
        dispatch(loginUser(fields, user))
      }
      else {
        navigate('/Studentlogin');
      }
    }

    else if (user === "Teacher") {
      if (visitor === "guest") {
        const email = "tony@12"
        const fields = { email, password }
        setLoader(true)
        dispatch(loginUser(fields, user))
      }
      else {
        navigate('/Teacherlogin');
      }
    }
  }

  useEffect(() => {
    if (status === 'success' || currentUser !== null) {
      if (currentRole === 'Admin') {
        navigate('/Admin/dashboard');
      }
      else if (currentRole === 'Student') {
        navigate('/Student/dashboard');
      } else if (currentRole === 'Teacher') {
        navigate('/Teacher/dashboard');
      }
    }
    else if (status === 'error') {
      setLoader(false)
      setMessage("Network Error")
      setShowPopup(true)
    }
  }, [status, currentRole, navigate, currentUser]);

  return (
    <StyledContainer>
      <Container maxWidth="lg">
        <Fade in={true} timeout={1000}>
          <Box textAlign="center" mb={4}>
            <Typography variant="h3" component="h1" gutterBottom sx={{ 
              fontWeight: 800,
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              mb: 2
            }}>
              VisionNex
            </Typography>
            <Typography variant="h5" component="h2" sx={{ color: 'rgba(255, 255, 255, 0.9)', fontWeight: 500 }}>
              Choose Your Role
            </Typography>
            <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.7)', mt: 1 }}>
              Select your role to access the school management system
            </Typography>
          </Box>
        </Fade>
        
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} sm={6} md={4}>
            <Zoom in={true} timeout={800} style={{ transitionDelay: '200ms' }}>
              <RoleCard onClick={() => navigateHandler("Admin")}>
                <RoleIcon sx={{ fontSize: 48, color: '#6366f1' }}>
                  <AccountCircle />
                </RoleIcon>
                <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 700, color: '#1e293b' }}>
                  Admin
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.6 }}>
                  Login as an administrator to access the dashboard to manage app data, users, and system settings.
                </Typography>
              </RoleCard>
            </Zoom>
          </Grid>
          
          <Grid item xs={12} sm={6} md={4}>
            <Zoom in={true} timeout={800} style={{ transitionDelay: '400ms' }}>
              <RoleCard onClick={() => navigateHandler("Student")}>
                <RoleIcon sx={{ fontSize: 48, color: '#8b5cf6' }}>
                  <School />
                </RoleIcon>
                <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 700, color: '#1e293b' }}>
                  Student
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.6 }}>
                  Login as a student to explore course materials, assignments, and track your academic progress.
                </Typography>
              </RoleCard>
            </Zoom>
          </Grid>
          
          <Grid item xs={12} sm={6} md={4}>
            <Zoom in={true} timeout={800} style={{ transitionDelay: '600ms' }}>
              <RoleCard onClick={() => navigateHandler("Teacher")}>
                <RoleIcon sx={{ fontSize: 48, color: '#a855f7' }}>
                  <Group />
                </RoleIcon>
                <Typography variant="h5" component="h3" gutterBottom sx={{ fontWeight: 700, color: '#1e293b' }}>
                  Teacher
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.6 }}>
                  Login as a teacher to create courses, assignments, and track student progress effectively.
                </Typography>
              </RoleCard>
            </Zoom>
          </Grid>
        </Grid>
        
        <Box textAlign="center" mt={4}>
          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
            VisionNex School Management System - Empowering Education Through Technology
          </Typography>
        </Box>
      </Container>
      
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={loader}
      >
        <CircularProgress color="inherit" />
        <Typography variant="h6" sx={{ ml: 2 }}>
          Please Wait
        </Typography>
      </Backdrop>
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </StyledContainer>
  );
};

export default ChooseUser;

const StyledContainer = styled(Box)`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.05) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const RoleCard = styled(Paper)`
  padding: 2.5rem 1.5rem;
  text-align: center;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  cursor: pointer;
  height: 100%;
  min-height: 280px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    background: rgba(255, 255, 255, 1);
  }
  
  &:active {
    transform: translateY(-2px) scale(0.98);
  }
`;

const RoleIcon = styled(Box)`
  margin-bottom: 1.5rem;
  transition: transform 0.3s ease;
  
  ${RoleCard}:hover & {
    transform: scale(1.1);
  }
`;