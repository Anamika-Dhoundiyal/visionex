import React from 'react'
import { Card, CardContent, Typography, Grid, Box, Avatar, Container, Paper, Chip } from '@mui/material';
import { useSelector } from 'react-redux';
import { useTheme } from '@mui/material/styles';

const StudentProfile = () => {
  const theme = useTheme();
  const { currentUser, error } = useSelector((state) => state.user);

  if (error) { console.log(error) }

  const sclassName = currentUser.sclassName
  const studentSchool = currentUser.school

  return (
    <>
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper 
          elevation={3} 
          sx={{ 
            p: 4, 
            mb: 4,
            borderRadius: 4,
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)',
            background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
          }}
        >
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Box display="flex" justifyContent="center">
                <Avatar 
                  alt="Student Avatar" 
                  sx={{ 
                    width: 120, 
                    height: 120,
                    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                    fontSize: '2.5rem',
                    fontWeight: 600
                  }}
                >
                  {String(currentUser.name).charAt(0)}
                </Avatar>
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Box display="flex" justifyContent="center">
                <Typography 
                  variant="h4" 
                  component="h2" 
                  textAlign="center"
                  sx={{
                    color: theme.palette.primary.main,
                    fontWeight: 600,
                    letterSpacing: '-0.025em'
                  }}
                >
                  {currentUser.name}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Box display="flex" justifyContent="center">
                <Typography 
                  variant="h6" 
                  component="p" 
                  textAlign="center"
                  sx={{
                    color: theme.palette.text.secondary,
                    fontWeight: 500
                  }}
                >
                  Student Roll No: {currentUser.rollNum}
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Box display="flex" justifyContent="center">
                <Chip 
                  label={`Class: ${sclassName.sclassName}`}
                  sx={{
                    backgroundColor: theme.palette.primary.light,
                    color: theme.palette.primary.contrastText,
                    fontWeight: 600,
                    fontSize: '1rem',
                    px: 2,
                    py: 1
                  }}
                />
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Box display="flex" justifyContent="center">
                <Typography 
                  variant="subtitle1" 
                  component="p" 
                  textAlign="center"
                  sx={{
                    color: theme.palette.text.secondary,
                    fontWeight: 400
                  }}
                >
                  {studentSchool.schoolName}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
        
        <Card sx={{
          borderRadius: 4,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
          background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
        }}>
          <CardContent sx={{ p: 4 }}>
            <Typography 
              variant="h5" 
              gutterBottom
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 600,
                mb: 3
              }}
            >
              Personal Information
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <Typography 
                  variant="body1" 
                  component="p"
                  sx={{
                    color: theme.palette.text.primary,
                    mb: 1,
                    '& strong': {
                      color: theme.palette.primary.main,
                      fontWeight: 600
                    }
                  }}
                >
                  <strong>Date of Birth:</strong> January 1, 2000
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography 
                  variant="body1" 
                  component="p"
                  sx={{
                    color: theme.palette.text.primary,
                    mb: 1,
                    '& strong': {
                      color: theme.palette.primary.main,
                      fontWeight: 600
                    }
                  }}
                >
                  <strong>Gender:</strong> Male
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography 
                  variant="body1" 
                  component="p"
                  sx={{
                    color: theme.palette.text.primary,
                    mb: 1,
                    '& strong': {
                      color: theme.palette.primary.main,
                      fontWeight: 600
                    }
                  }}
                >
                  <strong>Email:</strong> john.doe@example.com
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography 
                  variant="body1" 
                  component="p"
                  sx={{
                    color: theme.palette.text.primary,
                    mb: 1,
                    '& strong': {
                      color: theme.palette.primary.main,
                      fontWeight: 600
                    }
                  }}
                >
                  <strong>Phone:</strong> (123) 456-7890
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography 
                  variant="body1" 
                  component="p"
                  sx={{
                    color: theme.palette.text.primary,
                    mb: 1,
                    '& strong': {
                      color: theme.palette.primary.main,
                      fontWeight: 600
                    }
                  }}
                >
                  <strong>Address:</strong> 123 Main Street, City, Country
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography 
                  variant="body1" 
                  component="p"
                  sx={{
                    color: theme.palette.text.primary,
                    mb: 1,
                    '& strong': {
                      color: theme.palette.primary.main,
                      fontWeight: 600
                    }
                  }}
                >
                  <strong>Emergency Contact:</strong> (987) 654-3210
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
    </>
  )
}

export default StudentProfile