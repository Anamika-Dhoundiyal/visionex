import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Container, 
  Paper, 
  TextField, 
  Button, 
  Typography, 
  Box, 
  InputAdornment, 
  IconButton,
  Fade,
  Slide,
  Alert,
  CircularProgress
} from '@mui/material';
import { Visibility, VisibilityOff, Email, Lock } from '@mui/icons-material';
import styled from 'styled-components';
import { LightPurpleButton } from '../components/buttonStyles';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';

const ModernLoginPage = ({ role }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { status, currentUser, currentRole, response, error } = useSelector(state => state.user);

  const [toggle, setToggle] = useState(false)
  const [loader, setLoader] = useState(false)
  const [message, setMessage] = useState("")
  const [showPopup, setShowPopup] = useState(false)
  const [loginValue, setLoginValue] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    setLoginValue({
      ...loginValue,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setLoader(true)
    dispatch(loginUser(loginValue, role))
  }

  const handleClick = () => {
    setToggle(!toggle)
  }

  useEffect(() => {
    if (status === 'success' || currentUser !== null) {
      // Clear loading states before navigation
      setLoader(false);
      
      if (currentRole === 'Admin') {
        navigate('/Admin/dashboard');
      }
      else if (currentRole === 'Student') {
        navigate('/Student/dashboard');
      } else if (currentRole === 'Teacher') {
        navigate('/Teacher/dashboard');
      }
    }
    else if (status === 'failed') {
      setMessage(response)
      setShowPopup(true)
      setLoader(false)
    }
    else if (status === 'error') {
      setMessage("Network Error")
      setShowPopup(true)
      setLoader(false)
    }
  }, [status, currentRole, navigate, error, response, currentUser]);

  return (
    <StyledContainer>
      <CssBaseline />
      <LoginContainer>
        <Slide direction="up" in={true} timeout={800}>
          <StyledPaper elevation={8}>
            <Box textAlign="center" mb={4}>
              <Typography variant="h4" component="h1" fontWeight="bold" color="primary.main" gutterBottom>
                Welcome Back
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Sign in to your {role} account
              </Typography>
            </Box>

            <form onSubmit={handleSubmit}>
              <StyledTextField
                fullWidth
                variant="outlined"
                label="Email Address"
                type="email"
                name="email"
                value={loginValue.email}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 3 }}
              />

              <StyledTextField
                fullWidth
                variant="outlined"
                label="Password"
                type={toggle ? 'text' : 'password'}
                name="password"
                value={loginValue.password}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleClick} edge="end">
                        {toggle ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 3 }}
              />

              <StyledButton
                type="submit"
                fullWidth
                variant="contained"
                disabled={loader}
                sx={{ mb: 2 }}
              >
                {loader ? (
                  <Box display="flex" alignItems="center" gap={1}>
                    <CircularProgress size={20} color="inherit" />
                    <Typography>Signing In...</Typography>
                  </Box>
                ) : (
                  'Sign In'
                )}
              </StyledButton>

              <Box sx={{ mt: 3, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Don't have an account?
                </Typography>
                <Button 
                  variant="text" 
                  size="small"
                  onClick={() => navigate('/choose')}
                  sx={{ textTransform: 'none', fontWeight: 600 }}
                >
                  Register here
                </Button>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  or choose your role to login
                </Typography>
                <Button 
                  variant="text" 
                  size="small"
                  onClick={() => navigate('/choose')}
                  sx={{ textTransform: 'none', fontWeight: 600 }}
                >
                  Select Role
                </Button>
              </Box>
            </form>
          </StyledPaper>
        </Slide>
      </LoginContainer>

      <Fade in={showPopup} timeout={300}>
        <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
      </Fade>
    </StyledContainer>
  )
}

const StyledContainer = styled(Box)`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: ${props => props.theme.spacing(2)};
`;

const LoginContainer = styled(Container)`
  max-width: 400px;
  width: 100%;
`;

const StyledPaper = styled(Paper)`
  padding: 2.5rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const StyledTextField = styled(TextField)`
  & .MuiOutlinedInput-root {
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.8);
    transition: all 0.3s ease;
    
    &:hover {
      background: rgba(255, 255, 255, 0.95);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    
    &.Mui-focused {
      background: rgba(255, 255, 255, 1);
      box-shadow: 0 6px 20px rgba(99, 102, 241, 0.15);
    }
  }
  
  & .MuiOutlinedInput-notchedOutline {
    border-color: rgba(99, 102, 241, 0.2);
  }
  
  & .Mui-focused .MuiOutlinedInput-notchedOutline {
    border-color: #6366f1;
    border-width: 2px;
  }
`;

const StyledButton = styled(Button)`
  && {
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    color: white;
    border-radius: 12px;
    padding: 12px 24px;
    font-weight: 600;
    font-size: 1rem;
    text-transform: none;
    box-shadow: 0 4px 15px rgba(99, 102, 241, 0.3);
    transition: all 0.3s ease;
    
    &:hover {
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
      transform: translateY(-2px);
    }
    
    &:disabled {
      background: rgba(99, 102, 241, 0.5);
      box-shadow: none;
      transform: none;
    }
  }
`;

export default ModernLoginPage;