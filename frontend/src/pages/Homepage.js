import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container, Grid, Box, Button, Typography, Fade, Slide, Grow, Zoom } from '@mui/material';
import styled from 'styled-components';
import Students from "../assets/students.svg";
import { LightPurpleButton } from '../components/buttonStyles';
import { School, MenuBook, Group, TrendingUp, ArrowForward } from '@mui/icons-material';

const Homepage = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const handleMouseMove = (e) => {
        setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const features = [
        { icon: <School />, title: 'Smart Classes', color: 'primary.main', delay: 0 },
        { icon: <Group />, title: 'Student Management', color: 'secondary.main', delay: 100 },
        { icon: <MenuBook />, title: 'Performance Tracking', color: 'success.main', delay: 200 },
        { icon: <TrendingUp />, title: 'Analytics & Reports', color: 'warning.main', delay: 300 },
    ];

    return (
        <StyledContainer onMouseMove={handleMouseMove}>
            <FloatingBackground 
                style={{
                    transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`
                }}
            />
            <Grid container spacing={0} alignItems="center" minHeight="100vh" position="relative" zIndex={1}>
                <Grid item xs={12} md={6}>
                    <Fade in={isVisible} timeout={1500}>
                        <Box textAlign="center" p={4}>
                            <Zoom in={isVisible} timeout={1200} style={{ transitionDelay: '200ms' }}>
                                <HeroImage 
                                    src={Students} 
                                    alt="students" 
                                />
                            </Zoom>
                            <FloatingElements>
                                <FloatingElement delay="0s" top="20%" left="10%">
                                    <School sx={{ fontSize: 24, color: 'primary.main' }} />
                                </FloatingElement>
                                <FloatingElement delay="1s" top="60%" right="15%">
                                    <MenuBook sx={{ fontSize: 20, color: 'secondary.main' }} />
                                </FloatingElement>
                                <FloatingElement delay="2s" top="80%" left="20%">
                                    <Group sx={{ fontSize: 18, color: 'success.main' }} />
                                </FloatingElement>
                            </FloatingElements>
                        </Box>
                    </Fade>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Slide direction="right" in={isVisible} timeout={1200}>
                        <StyledPaper elevation={0}>
                            <TitleContainer>
                                <StyledTitle>
                                    Welcome to
                                    <br />
                                    VisionNex
                                    <br />
                                    School Management
                                    <br />
                                    System
                                </StyledTitle>
                                <Subtitle>
                                    Transform your educational institution with cutting-edge technology
                                </Subtitle>
                            </TitleContainer>
                            
                            <StyledText>
                                Streamline school management, class organization, and add students and faculty.
                                Seamlessly track attendance, assess performance, and provide feedback.
                                Access records, view marks, and communicate effortlessly.
                            </StyledText>
                            
                            <FeatureGrid container spacing={2} sx={{ mb: 4 }}>
                                {features.map((feature, index) => (
                                    <Grid item xs={6} key={feature.title}>
                                        <Grow 
                                            in={isVisible} 
                                            timeout={800} 
                                            style={{ transitionDelay: `${feature.delay}ms` }}
                                        >
                                            <FeatureBox>
                                                <FeatureIcon color={feature.color}>
                                                    {React.cloneElement(feature.icon, { sx: { fontSize: 28 } })}
                                                </FeatureIcon>
                                                <Typography variant="body2" fontWeight="600" sx={{ mt: 1 }}>
                                                    {feature.title}
                                                </Typography>
                                            </FeatureBox>
                                        </Grow>
                                    </Grid>
                                ))}
                            </FeatureGrid>

                            <ButtonContainer>
                                <StyledLink to="/choose">
                                    <PrimaryButton variant="contained" fullWidth size="large">
                                        Get Started
                                        <ArrowForward sx={{ ml: 1, fontSize: 20 }} />
                                    </PrimaryButton>
                                </StyledLink>
                                <StyledLink to="/chooseasguest">
                                    <SecondaryButton 
                                        variant="outlined" 
                                        fullWidth 
                                        size="large"
                                    >
                                        Login as Guest
                                    </SecondaryButton>
                                </StyledLink>
                                <SignupText>
                                    Don't have an account?{' '}
                                    <SignupLink to="/Adminregister">
                                        Sign up
                                    </SignupLink>
                                </SignupText>
                            </ButtonContainer>
                        </StyledPaper>
                    </Slide>
                </Grid>
            </Grid>
        </StyledContainer>
    );
}

export default Homepage;

const StyledContainer = styled(Container)`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 0;
  margin: 0;
  position: relative;
  overflow: hidden;
`;

const FloatingBackground = styled(Box)`
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 70% 70%, rgba(255, 255, 255, 0.05) 0%, transparent 50%);
  transition: transform 0.1s ease-out;
  pointer-events: none;
`;

const HeroImage = styled('img')`
  width: 100%;
  max-width: 500px;
  height: auto;
  filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.2));
  transition: transform 0.3s ease;
  
  &:hover {
    transform: scale(1.05);
  }
`;

const FloatingElements = styled(Box)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
`;

const FloatingElement = styled(Box)`
  position: absolute;
  animation: float ${props => props.delay || '3s'} ease-in-out infinite;
  
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
`;

const TitleContainer = styled(Box)`
  text-align: center;
  margin-bottom: 2rem;
`;

const StyledTitle = styled.h1`
  font-size: 2.8rem;
  color: #1e293b;
  font-weight: 800;
  margin-bottom: 0.5rem;
  line-height: 1.1;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: titleGlow 2s ease-in-out infinite alternate;
  
  @keyframes titleGlow {
    from { filter: drop-shadow(0 0 10px rgba(99, 102, 241, 0.3)); }
    to { filter: drop-shadow(0 0 20px rgba(139, 92, 246, 0.5)); }
  }
`;

const Subtitle = styled(Typography)`
  font-size: 1.1rem;
  color: #64748b;
  font-weight: 500;
  margin-bottom: 1rem;
`;

const StyledText = styled.p`
  color: #64748b;
  margin: 1.5rem 0;
  line-height: 1.7;
  text-align: center;
  font-size: 1.1rem;
  font-weight: 400;
`;

const FeatureGrid = styled(Grid)`
  margin: 2rem 0;
`;

const FeatureBox = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 1.5rem 1rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: pointer;
  
  &:hover {
    background: rgba(255, 255, 255, 0.9);
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  }
`;

const FeatureIcon = styled(Box)`
  color: ${props => props.color};
  margin-bottom: 0.5rem;
  transition: transform 0.3s ease;
  
  ${FeatureBox}:hover & {
    transform: scale(1.2);
  }
`;

const ButtonContainer = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
  width: 100%;
`;

const PrimaryButton = styled(LightPurpleButton)`
  && {
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    border-radius: 16px;
    padding: 14px 24px;
    font-weight: 700;
    font-size: 1.1rem;
    box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4);
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    display: flex;
    align-items: center;
    justify-content: center;
    
    &:hover {
      transform: translateY(-3px) scale(1.02);
      box-shadow: 0 12px 35px rgba(99, 102, 241, 0.6);
    }
    
    &:active {
      transform: translateY(-1px) scale(0.98);
    }
  }
`;

const SecondaryButton = styled(Button)`
  && {
    border-color: #6366f1;
    color: #6366f1;
    border-radius: 16px;
    padding: 14px 24px;
    font-weight: 600;
    font-size: 1.1rem;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    
    &:hover {
      background: rgba(99, 102, 241, 0.08);
      border-color: #4f46e5;
      transform: translateY(-3px) scale(1.02);
      box-shadow: 0 8px 25px rgba(99, 102, 241, 0.2);
    }
  }
`;

const SignupText = styled(Typography)`
  text-align: center;
  color: #64748b;
  font-size: 0.95rem;
  margin-top: 1rem;
`;

const SignupLink = styled(Link)`
  color: #6366f1;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    color: #4f46e5;
    text-decoration: underline;
  }
`;

const StyledPaper = styled(Box)`
  padding: 3rem;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  max-width: 500px;
  margin: 2rem auto;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.2);
  }
`;
