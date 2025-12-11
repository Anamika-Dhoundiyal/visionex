import React from 'react'
import { useSelector } from 'react-redux';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  Divider,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import SchoolIcon from '@mui/icons-material/School';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import ClassIcon from '@mui/icons-material/Class';

const TeacherProfile = () => {
  const { currentUser } = useSelector((state) => state.user);

  const teachSclass = currentUser?.teachSclass || {};
  const teachSubject = currentUser?.teachSubject || {};
  const teachSchool = currentUser?.school || {};

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Card sx={{ mb: 3, overflow: 'hidden' }}>
        <Box sx={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          color: 'white',
          p: 3
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ width: 64, height: 64, bgcolor: 'white', color: 'primary.main' }}>
              <PersonIcon />
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight={700}>{currentUser?.name}</Typography>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>{teachSchool?.schoolName}</Typography>
            </Box>
          </Box>
        </Box>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <MailOutlineIcon color="primary" />
                    <Typography variant="subtitle1" fontWeight={600}>Contact</Typography>
                  </Box>
                  <Typography variant="body1" sx={{ mb: 1 }}>{currentUser?.email}</Typography>
                  <Divider sx={{ my: 1 }} />
                  <Chip label={currentUser?.role || 'Teacher'} color="secondary" sx={{ borderRadius: 2 }} />
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <SchoolIcon color="primary" />
                    <Typography variant="subtitle1" fontWeight={600}>Institution</Typography>
                  </Box>
                  <Typography variant="body1">{teachSchool?.schoolName}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <ClassIcon color="primary" />
                    <Typography variant="subtitle1" fontWeight={600}>Class</Typography>
                  </Box>
                  <Typography variant="body1">{teachSclass?.sclassName}</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card variant="outlined">
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <MenuBookIcon color="primary" />
                    <Typography variant="subtitle1" fontWeight={600}>Subject</Typography>
                  </Box>
                  <Typography variant="body1">{teachSubject?.subName}</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  )
}

export default TeacherProfile