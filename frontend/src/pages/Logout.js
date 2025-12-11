import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { authLogout } from '../redux/userRelated/userSlice';
import {
    Container,
    Paper,
    Typography,
    Box,
    Button,
    Avatar,
    Fade,
    Slide,
    Divider,
    Chip
} from '@mui/material';
import { styled } from '@mui/material/styles';
import {
    Warning as WarningIcon,
    Logout as LogoutIcon,
    Cancel as CancelIcon,
    CheckCircle as CheckCircleIcon,
    Schedule as ScheduleIcon
} from '@mui/icons-material';

const LogoutContainer = styled(Paper)`
    border-radius: 24px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
    background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
    overflow: hidden;
    position: relative;
    
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 6px;
        background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    }
`;

const UserAvatar = styled(Avatar)`
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    margin: 0 auto 1rem;
    font-size: 2rem;
    box-shadow: 0 8px 24px rgba(99, 102, 241, 0.3);
`;

const WarningCard = styled(Box)`
    background: linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(217, 119, 6, 0.1) 100%);
    border: 1px solid rgba(245, 158, 11, 0.2);
    border-radius: 16px;
    padding: 1.5rem;
    margin: 1.5rem 0;
    display: flex;
    align-items: center;
    gap: 1rem;
`;

const ActionButton = styled(Button)`
    border-radius: 16px;
    padding: 14px 28px;
    text-transform: none;
    font-weight: 600;
    font-size: 1rem;
    transition: all 0.3s ease;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    
    &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    }
`;

const SessionInfo = styled(Box)`
    background: rgba(99, 102, 241, 0.05);
    border-radius: 12px;
    padding: 1rem;
    margin: 1rem 0;
    border-left: 4px solid #6366f1;
`;

const Logout = () => {
    const currentUser = useSelector(state => state.user.currentUser);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleLogout = async () => {
        setIsLoggingOut(true);
        
        // Simulate logout process with delay for better UX
        setTimeout(() => {
            dispatch(authLogout());
            setShowSuccess(true);
            
            // Redirect after showing success message
            setTimeout(() => {
                navigate('/');
            }, 2000);
        }, 1000);
    };

    const handleCancel = () => {
        navigate(-1);
    };

    const getInitials = (name) => {
        return name ? name.charAt(0).toUpperCase() : 'U';
    };

    const formatLoginTime = () => {
        const now = new Date();
        return now.toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (showSuccess) {
        return (
            <Container maxWidth="sm" sx={{ py: 8 }}>
                <Fade in={true} timeout={600}>
                    <LogoutContainer>
                        <Box sx={{ p: 6, textAlign: 'center' }}>
                            <Slide in={true} direction="up" timeout={400}>
                                <CheckCircleIcon 
                                    sx={{ 
                                        fontSize: 80, 
                                        color: '#10b981', 
                                        mb: 3,
                                        animation: 'pulse 2s infinite'
                                    }} 
                                />
                            </Slide>
                            <Typography variant="h5" fontWeight="700" gutterBottom color="success.main">
                                Successfully Logged Out!
                            </Typography>
                            <Typography variant="body1" color="text.secondary" mb={3}>
                                You have been securely logged out of your account. Redirecting to homepage...
                            </Typography>
                            <Chip 
                                label="Redirecting..." 
                                color="success" 
                                variant="outlined"
                                sx={{ borderRadius: 3 }}
                            />
                        </Box>
                    </LogoutContainer>
                </Fade>
            </Container>
        );
    }

    return (
        <Container maxWidth="sm" sx={{ py: 8 }}>
            <Fade in={true} timeout={600}>
                <LogoutContainer>
                    <Box sx={{ p: 6 }}>
                        {/* User Info Section */}
                        <Box sx={{ textAlign: 'center', mb: 4 }}>
                            <Slide in={true} direction="up" timeout={400}>
                                <UserAvatar>
                                    {getInitials(currentUser?.name)}
                                </UserAvatar>
                            </Slide>
                            <Typography variant="h5" fontWeight="700" gutterBottom>
                                Ready to Leave, {currentUser?.name}?
                            </Typography>
                            <Typography variant="body1" color="text.secondary">
                                We're sorry to see you go!
                            </Typography>
                        </Box>

                        <Divider sx={{ my: 3 }} />

                        {/* Session Info */}
                        <SessionInfo>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <ScheduleIcon sx={{ color: '#6366f1', fontSize: 20 }} />
                                <Typography variant="subtitle2" fontWeight="600">
                                    Current Session
                                </Typography>
                            </Box>
                            <Typography variant="body2" color="text.secondary">
                                Logged in as: <strong>{currentUser?.role || 'User'}</strong>
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                School: <strong>{currentUser?.schoolName || 'Not specified'}</strong>
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Login time: <strong>{formatLoginTime()}</strong>
                            </Typography>
                        </SessionInfo>

                        {/* Warning Section */}
                        <WarningCard>
                            <WarningIcon sx={{ color: '#f59e0b', fontSize: 32 }} />
                            <Box>
                                <Typography variant="subtitle2" fontWeight="600" color="#92400e">
                                    Important Notice
                                </Typography>
                                <Typography variant="body2" color="#92400e">
                                    Make sure to save any unsaved work before logging out. You will be redirected to the homepage.
                                </Typography>
                            </Box>
                        </WarningCard>

                        {/* Action Buttons */}
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 4 }}>
                            <ActionButton
                                variant="contained"
                                color="error"
                                startIcon={isLoggingOut ? null : <LogoutIcon />}
                                onClick={handleLogout}
                                disabled={isLoggingOut}
                                sx={{
                                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)'
                                    }
                                }}
                            >
                                {isLoggingOut ? (
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Box 
                                            component="span" 
                                            sx={{ 
                                                animation: 'spin 1s linear infinite',
                                                '@keyframes spin': {
                                                    '0%': { transform: 'rotate(0deg)' },
                                                    '100%': { transform: 'rotate(360deg)' }
                                                }
                                            }}
                                        >
                                            ⚪
                                        </Box>
                                        Logging out...
                                    </Box>
                                ) : (
                                    'Log Out'
                                )}
                            </ActionButton>
                            
                            <ActionButton
                                variant="outlined"
                                startIcon={<CancelIcon />}
                                onClick={handleCancel}
                                disabled={isLoggingOut}
                                sx={{
                                    borderColor: '#6366f1',
                                    color: '#6366f1',
                                    '&:hover': {
                                        borderColor: '#8b5cf6',
                                        background: 'rgba(99, 102, 241, 0.04)'
                                    }
                                }}
                            >
                                Stay Logged In
                            </ActionButton>
                        </Box>

                        {/* Additional Info */}
                        <Box sx={{ mt: 4, textAlign: 'center' }}>
                            <Typography variant="body2" color="text.secondary">
                                Need help? Contact your system administrator or visit our support page.
                            </Typography>
                        </Box>
                    </Box>
                </LogoutContainer>
            </Fade>
        </Container>
    );
};

export default Logout;
