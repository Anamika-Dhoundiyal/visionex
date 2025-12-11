import React from 'react';
import { 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  Divider, 
  Box,
  Typography,
  Fade,
  Slide
} from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

// Modern icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import SchoolIcon from '@mui/icons-material/School';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import PeopleIcon from '@mui/icons-material/People';
import PersonIcon from '@mui/icons-material/Person';
import CampaignIcon from '@mui/icons-material/Campaign';

import ReportIcon from '@mui/icons-material/Report';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const ModernSideBar = ({ open }) => {
    const location = useLocation();
    
    const menuItems = [
        { name: 'Dashboard', icon: <DashboardIcon />, path: '/Admin/dashboard' },
        { name: 'Classes', icon: <SchoolIcon />, path: '/Admin/classes' },
        { name: 'Subjects', icon: <MenuBookIcon />, path: '/Admin/subjects' },
        { name: 'Teachers', icon: <PeopleIcon />, path: '/Admin/teachers' },
        { name: 'Students', icon: <PersonIcon />, path: '/Admin/students' },
        { name: 'Notices', icon: <CampaignIcon />, path: '/Admin/notices' },
        { name: 'Complaints', icon: <ReportIcon />, path: '/Admin/complains' },
    ];

    const bottomMenuItems = [
        { name: 'Profile', icon: <AccountCircleIcon />, path: '/Admin/profile' },
        { name: 'Settings', icon: <SettingsIcon />, path: '/Admin/settings' },
    ];

    const isActive = (path) => {
        if (path === '/Admin/dashboard') {
            return location.pathname === path || location.pathname === '/Admin';
        }
        return location.pathname.startsWith(path);
    };

    return (
        <Box sx={{
          height: '100vh',
          background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
          borderRight: '1px solid #e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflowX: 'hidden'
        }}>
            <Box sx={{ padding: '1.5rem 1rem', borderBottom: '1px solid #e2e8f0' }}>
                <Slide direction="right" in={open} timeout={300}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <SchoolIcon sx={{ fontSize: 32, color: 'primary.main' }} />
                        {open && (
                            <Typography variant="h6" fontWeight="bold" color="primary.main" ml={1}>
                  VisionNex
                </Typography>
                        )}
                    </Box>
                </Slide>
            </Box>

            <List sx={{ flex: 1, padding: '0.5rem 0' }}>
                {menuItems.map((item, index) => (
                    <Slide 
                        key={item.name} 
                        direction="right" 
                        in={true} 
                        timeout={200 + (index * 50)}
                    >
                        <ListItem disablePadding sx={{ margin: '0.25rem 0.5rem', borderRadius: '12px', transition: 'all 0.3s ease', '&:hover': { background: 'rgba(99, 102, 241, 0.04)' } }}>
                            <ListItemButton
                                component={Link}
                                to={item.path}
                                sx={{
                                  borderRadius: '12px',
                                  padding: '0.75rem 1rem',
                                  position: 'relative',
                                  transition: 'all 0.3s ease',
                                  ...(isActive(item.path) && {
                                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                                    '&:hover': {
                                      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)'
                                    }
                                  })
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 40 }}>
                                    <Fade in={true} timeout={400}>
                                        <Box 
                                            color={isActive(item.path) ? 'primary.main' : 'text.secondary'}
                                            sx={{ transition: 'all 0.3s ease' }}
                                        >
                                            {item.icon}
                                        </Box>
                                    </Fade>
                                </ListItemIcon>
                                {open && (
                                    <ListItemText 
                                        primary={item.name}
                                        primaryTypographyProps={{
                                            fontWeight: isActive(item.path) ? 600 : 400,
                                            color: isActive(item.path) ? 'primary.main' : 'text.primary',
                                        }}
                                    />
                                )}
                                {isActive(item.path) && open && (
                                    <Box sx={{
                                      position: 'absolute',
                                      right: 0,
                                      top: '50%',
                                      transform: 'translateY(-50%)',
                                      width: '4px',
                                      height: '20px',
                                      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                      borderRadius: '2px'
                                    }} />
                                )}
                            </ListItemButton>
                        </ListItem>
                    </Slide>
                ))}
            </List>

            <Divider sx={{ my: 2 }} />

            <List sx={{ padding: '0.5rem 0' }}>
                {bottomMenuItems.map((item, index) => (
                    <Slide 
                        key={item.name} 
                        direction="right" 
                        in={true} 
                        timeout={400 + (index * 50)}
                    >
                        <ListItem disablePadding sx={{ margin: '0.25rem 0.5rem', borderRadius: '12px', transition: 'all 0.3s ease', '&:hover': { background: 'rgba(99, 102, 241, 0.04)' } }}>
                            <ListItemButton
                                component={Link}
                                to={item.path}
                                sx={{
                                  borderRadius: '12px',
                                  padding: '0.75rem 1rem',
                                  position: 'relative',
                                  transition: 'all 0.3s ease',
                                  ...(isActive(item.path) && {
                                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                                    '&:hover': {
                                      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)'
                                    }
                                  })
                                }}
                            >
                                <ListItemIcon sx={{ minWidth: 40 }}>
                                    <Box 
                                        color={isActive(item.path) ? 'primary.main' : 'text.secondary'}
                                        sx={{ transition: 'all 0.3s ease' }}
                                    >
                                        {item.icon}
                                    </Box>
                                </ListItemIcon>
                                {open && (
                                    <ListItemText 
                                        primary={item.name}
                                        primaryTypographyProps={{
                                            fontWeight: isActive(item.path) ? 600 : 400,
                                            color: isActive(item.path) ? 'primary.main' : 'text.primary',
                                        }}
                                    />
                                )}
                            </ListItemButton>
                        </ListItem>
                    </Slide>
                ))}
            </List>

            <Box sx={{ padding: '0.5rem 0' }}>
                <Divider sx={{ my: 2 }} />
                <ListItem disablePadding sx={{ margin: '0.25rem 0.5rem', borderRadius: '12px', transition: 'all 0.3s ease', '&:hover': { background: 'rgba(99, 102, 241, 0.04)' } }}>
                    <ListItemButton component={Link} to="/logout" sx={{ borderRadius: '12px', padding: '0.75rem 1rem' }}>
                        <ListItemIcon sx={{ minWidth: 40 }}>
                            <LogoutIcon color="error" />
                        </ListItemIcon>
                        {open && (
                            <ListItemText 
                                primary="Logout"
                                primaryTypographyProps={{
                                    color: 'error.main',
                                    fontWeight: 500,
                                }}
                            />
                        )}
                    </ListItemButton>
                </ListItem>
            </Box>
        </Box>
    );
};



export default ModernSideBar;