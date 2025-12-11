import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AppBar, 
  Toolbar, 
  Container, 
  Typography, 
  Button, 
  Box, 
  Grid, 
  Card, 
  Fade,
  Slide,
  Zoom
} from '@mui/material';
import { School, TrendingUp, Group, Assessment, ArrowForward } from '@mui/icons-material';
import styled from 'styled-components';
import TypingEffect from '../components/ui/TypingEffect'
import AnalyticsHero from '../components/dashboard/AnalyticsHero'
import { LightPurpleButton } from '../components/buttonStyles';

const LandingPage = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    { icon: <School sx={{ fontSize: 40 }} />, title: 'Smart Learning', description: 'Advanced learning management system with AI-powered insights' },
    { icon: <TrendingUp sx={{ fontSize: 40 }} />, title: 'Performance Analytics', description: 'Real-time tracking and comprehensive performance reports' },
    { icon: <Group sx={{ fontSize: 40 }} />, title: 'Collaborative Platform', description: 'Seamless communication between students, teachers, and parents' },
    { icon: <Assessment sx={{ fontSize: 40 }} />, title: 'Smart Assessment', description: 'Automated grading and personalized learning paths' }
  ];

  return (
    <div>
      {/* Navigation Bar */}
      <StyledAppBar position="fixed" elevation={0}>
        <Toolbar>
          <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <LogoContainer>
              <School sx={{ fontSize: 32, color: 'primary.main', mr: 1 }} />
              <Typography variant="h5" component="div" sx={{ fontWeight: 700, color: 'primary.main' }}>
                VisionNex
              </Typography>
            </LogoContainer>
            
            <NavButtons>
              <LightPurpleButton 
                onClick={() => navigate('/choose')}
                sx={{ mr: 2, textTransform: 'none', fontWeight: 600 }}
              >
                Get Started
              </LightPurpleButton>
              <Button 
                variant="outlined" 
                onClick={() => navigate('/choose')}
                endIcon={<ArrowForward />}
                sx={{ textTransform: 'none', fontWeight: 600 }}
              >
                Login
              </Button>
            </NavButtons>
          </Container>
        </Toolbar>
      </StyledAppBar>

      {/* Hero Section */}
      <HeroSection>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center" sx={{ minHeight: '100vh', pt: 8 }}>
            <Grid item xs={12} md={6}>
              <Fade in={isVisible} timeout={1000}>
                <div>
                  <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 800, color: 'text.primary' }}>
                    <TypingEffect
                      baseText="VisionNex AI platform for"
                      words={["analytics", "recognition", "insights", "automation", "intelligence"]}
                    />
                    <GradientText> powerful tools</GradientText>
                  </Typography>
                  <Typography variant="h5" component="h2" sx={{ mb: 3, color: 'text.secondary', fontWeight: 500 }}>
                    Transform your institution with AI-powered management and real-time analytics
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary', lineHeight: 1.7 }}>
                    Transform your educational institution with cutting-edge technology. 
                    Streamline operations, enhance learning experiences, and empower your 
                    educational community with AI-powered insights.
                  </Typography>
                  
                  <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                    <LightPurpleButton 
                      size="large"
                      onClick={() => navigate('/choose')}
                      endIcon={<ArrowForward />}
                      sx={{ textTransform: 'none', fontWeight: 600, px: 4 }}
                    >
                      Get Started
                    </LightPurpleButton>
                    <Button 
                      variant="outlined" 
                      size="large"
                      onClick={() => navigate('/choose')}
                      sx={{ textTransform: 'none', fontWeight: 600, px: 4 }}
                    >
                      Login
                    </Button>
                  </Box>
                </div>
              </Fade>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Slide direction="right" in={isVisible} timeout={1200}>
                <div>
                  <AnalyticsHero userRole="AI" />
                </div>
              </Slide>
            </Grid>
          </Grid>
        </Container>
      </HeroSection>

      {/* Features Section */}
      <FeaturesSection>
        <Container maxWidth="lg">
          <Box textAlign="center" mb={8}>
            <Typography variant="h3" component="h2" gutterBottom sx={{ fontWeight: 700 }}>
              Powerful Features
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Everything you need to manage your educational institution effectively
            </Typography>
          </Box>
          
          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Zoom in={isVisible} timeout={800} style={{ transitionDelay: `${index * 200}ms` }}>
                  <FeatureCard elevation={0}>
                    <FeatureIcon color="primary">
                      {feature.icon}
                    </FeatureIcon>
                    <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 600 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </FeatureCard>
                </Zoom>
              </Grid>
            ))}
          </Grid>
        </Container>
      </FeaturesSection>

      {/* CTA Section */}
      <CTASection>
        <Container maxWidth="lg">
          <Box textAlign="center">
            <Typography variant="h4" component="h2" gutterBottom sx={{ fontWeight: 700, color: 'white' }}>
              Ready to Transform Your School?
            </Typography>
            <Typography variant="h6" sx={{ mb: 4, color: 'rgba(255,255,255,0.9)' }}>
              Join thousands of educational institutions already using VisionNex
            </Typography>
            <Button 
              variant="contained" 
              size="large"
              onClick={() => navigate('/choose')}
              endIcon={<ArrowForward />}
              sx={{ 
                textTransform: 'none', 
                fontWeight: 600, 
                px: 6, 
                py: 2,
                backgroundColor: 'white',
                color: 'primary.main',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.9)'
                }
              }}
            >
              Get Started Now
            </Button>
          </Box>
        </Container>
      </CTASection>
    </div>
  );
};

export default LandingPage;

// Styled Components
const StyledAppBar = styled(AppBar)`
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
`;

const LogoContainer = styled(Box)`
  display: flex;
  align-items: center;
`;

const NavButtons = styled(Box)`
  display: flex;
  align-items: center;
`;

const HeroSection = styled(Box)`
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 20%, rgba(99, 102, 241, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const GradientText = styled('span')`
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;


const FeaturesSection = styled(Box)`
  padding: 100px 0;
  background: white;
`;

const FeatureCard = styled(Card)`
  text-align: center;
  padding: 2rem;
  border-radius: 20px;
  background: #f8fafc;
  transition: all 0.3s ease;
  height: 100%;
  
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  }
`;

const FeatureIcon = styled(Box)`
  margin-bottom: 1.5rem;
  display: flex;
  justify-content: center;
`;

const CTASection = styled(Box)`
  padding: 100px 0;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
`;
