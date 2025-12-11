import React from 'react';
import { Box, CircularProgress, Typography, Fade, keyframes } from '@mui/material';
import { styled } from '@mui/material/styles';

// Custom loading animation
const pulse = keyframes`
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.8;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
`;

const rotate = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const LoadingContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '200px',
  gap: theme.spacing(3),
  padding: theme.spacing(4),
}));

const CustomCircularProgress = styled(CircularProgress)(({ theme }) => ({
  color: theme.palette.primary.main,
  animation: `${rotate} 1.5s linear infinite`,
  '& .MuiCircularProgress-circle': {
    strokeLinecap: 'round',
  },
}));

const LoadingText = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontWeight: 500,
  animation: `${pulse} 2s ease-in-out infinite`,
}));

const EnhancedLoading = ({ 
  message = "Loading...", 
  size = 40, 
  thickness = 4,
  showText = true,
  fullScreen = false,
  timeout = 0 
}) => {
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    if (timeout > 0) {
      const timer = setTimeout(() => {
        setVisible(false);
      }, timeout);
      return () => clearTimeout(timer);
    }
  }, [timeout]);

  if (!visible) return null;

  const content = (
    <LoadingContainer>
      <CustomCircularProgress 
        size={size} 
        thickness={thickness}
      />
      {showText && (
        <LoadingText variant="body1">
          {message}
        </LoadingText>
      )}
    </LoadingContainer>
  );

  if (fullScreen) {
    return (
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(4px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Fade in={true} timeout={600}>
          {content}
        </Fade>
      </Box>
    );
  }

  return (
    <Fade in={true} timeout={400}>
      {content}
    </Fade>
  );
};

// Specialized loading components for different scenarios
export const DashboardLoading = () => (
  <EnhancedLoading 
    message="Preparing your dashboard..." 
    size={50} 
    thickness={5}
    fullScreen={true}
  />
);

export const TableLoading = () => (
  <EnhancedLoading 
    message="Loading data..." 
    size={35} 
    thickness={3}
  />
);

export const FormLoading = () => (
  <EnhancedLoading 
    message="Processing..." 
    size={30} 
    thickness={3}
  />
);

export default EnhancedLoading;