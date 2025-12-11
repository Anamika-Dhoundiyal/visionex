import { useEffect, useState } from 'react';
import { IconButton, Box, Menu, MenuItem, ListItemIcon, Tooltip, Card, CardContent, Grid, Typography, Container, Chip } from '@mui/material';
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { getAllSclasses } from '../../../redux/sclassRelated/sclassHandle';
import { deleteUser } from '../../../redux/userRelated/userHandle';
import { BlueButton, GreenButton, PurpleButton } from '../../../components/buttonStyles';

import SpeedDialIcon from '@mui/material/SpeedDialIcon';
import PostAddIcon from '@mui/icons-material/PostAdd';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import AddCardIcon from '@mui/icons-material/AddCard';
import ClassIcon from '@mui/icons-material/Class';
import GroupIcon from '@mui/icons-material/Group';
import SchoolIcon from '@mui/icons-material/School';

import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';

const ShowClasses = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch();

  const { sclassesList, loading, error, getresponse } = useSelector((state) => state.sclass);
  const { currentUser } = useSelector(state => state.user)

  const adminID = currentUser._id

  useEffect(() => {
    dispatch(getAllSclasses(adminID, "Sclass"));
  }, [adminID, dispatch]);

  if (error) {
    console.log(error)
  }

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const deleteHandler = (deleteID, address) => {
    console.log(deleteID);
    console.log(address);
    
    dispatch(deleteUser(deleteID, address)).then(() => {
      dispatch(getAllSclasses(adminID, "Sclass"));
      setMessage("Class deleted successfully!");
      setShowPopup(true);
    }).catch((error) => {
      setMessage("Failed to delete class. Please try again.");
      setShowPopup(true);
    });
  }

  const ClassCard = ({ sclass, onDelete }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const actions = [
    { icon: <PostAddIcon />, name: 'Add Subjects', action: () => navigate("/Admin/addsubject/" + sclass._id) },
    { icon: <PersonAddAlt1Icon />, name: 'Add Student', action: () => navigate("/Admin/class/addstudents/" + sclass._id) },
  ];

  return (
    <Card 
      elevation={0} 
      sx={{ 
        borderRadius: 4, 
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
        border: '1px solid #e2e8f0',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
          border: '1px solid #cbd5e1',
        }
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <ClassIcon sx={{ color: '#3b82f6', mr: 2, fontSize: 28 }} />
          <Typography variant="h6" component="h2" sx={{ fontWeight: 600, color: '#1e293b' }}>
            {sclass.sclassName}
          </Typography>
        </Box>
        
        <Chip 
          icon={<SchoolIcon />}
          label="Class"
          size="small"
          sx={{ 
            backgroundColor: '#e0e7ff', 
            color: '#4338ca',
            fontWeight: 500,
            mb: 2
          }}
        />
        
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <BlueButton 
            variant="contained"
            onClick={() => navigate("/Admin/classes/class/" + sclass._id)}
            sx={{ 
              borderRadius: 3,
              px: 2,
              py: 0.8,
              fontSize: '0.875rem',
              fontWeight: 500,
              flex: 1,
              minWidth: '80px'
            }}
          >
            View Details
          </BlueButton>
          
          <PurpleButton 
            variant="contained"
            onClick={handleClick}
            sx={{ 
              borderRadius: 3,
              px: 2,
              py: 0.8,
              fontSize: '0.875rem',
              fontWeight: 500,
              minWidth: '60px'
            }}
          >
            <SpeedDialIcon />
          </PurpleButton>
          
          <IconButton 
            onClick={() => onDelete(sclass._id, "Sclass")} 
            sx={{ 
              color: '#ef4444',
              '&:hover': {
                backgroundColor: '#fee2e2',
              }
            }}
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      </CardContent>
      
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        PaperProps={{
          elevation: 0,
          sx: styles.styledPaper,
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {actions.map((action) => (
          <MenuItem key={action.name} onClick={action.action}>
            <ListItemIcon fontSize="small">
              {action.icon}
            </ListItemIcon>
            {action.name}
          </MenuItem>
        ))}
      </Menu>
    </Card>
  );
};

  const ActionMenu = ({ actions }) => {
    const [anchorEl, setAnchorEl] = useState(null);

    const open = Boolean(anchorEl);

    const handleClick = (event) => {
      setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
      setAnchorEl(null);
    };
    return (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center', textAlign: 'center' }}>
          <Tooltip title="Add Students & Subjects">
            <IconButton
              onClick={handleClick}
              size="small"
              sx={{ ml: 2 }}
              aria-controls={open ? 'account-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={open ? 'true' : undefined}
            >
              <h5>Add</h5>
              <SpeedDialIcon />
            </IconButton>
          </Tooltip>
        </Box>
        <Menu
          anchorEl={anchorEl}
          id="account-menu"
          open={open}
          onClose={handleClose}
          onClick={handleClose}
          PaperProps={{
            elevation: 0,
            sx: styles.styledPaper,
          }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          {actions.map((action) => (
            <MenuItem onClick={action.action}>
              <ListItemIcon fontSize="small">
                {action.icon}
              </ListItemIcon>
              {action.name}
            </MenuItem>
          ))}
        </Menu>
      </>
    );
  }

  const actions = [
    {
      icon: <AddCardIcon color="primary" />, name: 'Add New Class',
      action: () => navigate("/Admin/addclass")
    },
    {
      icon: <DeleteIcon color="error" />, name: 'Delete All Classes',
      action: () => deleteHandler(adminID, "Sclasses")
    },
  ];

  return (
    <>
      {loading ?
        <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
          <Card elevation={0} sx={{ 
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            borderRadius: 4,
            p: 4,
            textAlign: 'center'
          }}>
            <CardContent>
              <ClassIcon sx={{ fontSize: 48, color: '#64748b', mb: 2 }} />
              <Typography variant="h6" gutterBottom color="text.secondary" fontWeight="500">
                Loading Classes...
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Please wait while we fetch your classes
              </Typography>
            </CardContent>
          </Card>
        </Container>
        :
        <>
          {getresponse ?
            <Container maxWidth="lg" sx={{ py: 4 }}>
              <Card elevation={0} sx={{ 
                background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                borderRadius: 4,
                p: 4,
                textAlign: 'center'
              }}>
                <CardContent>
                  <ClassIcon sx={{ fontSize: 64, color: '#3b82f6', mb: 2 }} />
                  <Typography variant="h5" gutterBottom color="primary.main" fontWeight="600">
                    No Classes Found
                  </Typography>
                  <Typography variant="body1" color="text.secondary" paragraph>
                    You haven't created any classes yet. Start by adding your first class to get started.
                  </Typography>
                  <GreenButton 
                    variant="contained" 
                    onClick={() => navigate("/Admin/addclass")}
                    sx={{ 
                      mt: 2,
                      px: 4,
                      py: 1.5,
                      borderRadius: 3,
                      boxShadow: '0 4px 20px rgba(34, 197, 94, 0.3)',
                      '&:hover': {
                        boxShadow: '0 6px 25px rgba(34, 197, 94, 0.4)',
                      }
                    }}
                  >
                    Add Your First Class
                  </GreenButton>
                </CardContent>
              </Card>
            </Container>
            :
            <Container maxWidth="lg" sx={{ py: 4 }}>
              <Box sx={{ mb: 3 }}>
                <Typography variant="h5" fontWeight="700" color="text.primary">
                  Class Management
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Manage your school classes and student assignments
                </Typography>
              </Box>
              
              <Grid container spacing={3}>
                {Array.isArray(sclassesList) && sclassesList.map((sclass) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={sclass._id}>
                    <ClassCard sclass={sclass} onDelete={deleteHandler} />
                  </Grid>
                ))}
              </Grid>
              <SpeedDialTemplate actions={actions} />
            </Container>}
        </>
      }
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />

    </>
  );
};

export default ShowClasses;
const styles = {
  styledPaper: {
    overflow: 'visible',
    filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
    mt: 1.5,
    '& .MuiAvatar-root': {
      width: 32,
      height: 32,
      ml: -0.5,
      mr: 1,
    },
    '&:before': {
      content: '""',
      display: 'block',
      position: 'absolute',
      top: 0,
      right: 14,
      width: 10,
      height: 10,
      bgcolor: 'background.paper',
      transform: 'translateY(-50%) rotate(45deg)',
      zIndex: 0,
    },
  }
};
