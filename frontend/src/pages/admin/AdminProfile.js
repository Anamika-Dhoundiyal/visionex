import React, { useState } from 'react';
import {
    Container,
    Typography,
    Box,
    Grid,
    Card,
    CardContent,
    Avatar,
    Button,
    TextField,
    Chip,
    Alert,
    Fade,
    Slide,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Divider
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { updateUser } from '../../redux/userRelated/userHandle';
import { authLogout } from '../../redux/userRelated/userSlice';
import {
    Person as PersonIcon,
    School as SchoolIcon,
    Email as EmailIcon,
    Edit as EditIcon,
    Save as SaveIcon,
    Cancel as CancelIcon,
    Delete as DeleteIcon,
    Security as SecurityIcon
} from '@mui/icons-material';



const AdminProfile = () => {
    const theme = useTheme();
    const { currentUser } = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const [isEditing, setIsEditing] = useState(false);
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [saved, setSaved] = useState(false);
    const [saving, setSaving] = useState(false);
    
    const [formData, setFormData] = useState({
        name: currentUser?.name || '',
        email: currentUser?.email || '',
        schoolName: currentUser?.schoolName || '',
        phone: currentUser?.phone || '',
        address: currentUser?.address || '',
        password: ''
    });

    const handleInputChange = (field) => (event) => {
        setFormData(prev => ({
            ...prev,
            [field]: event.target.value
        }));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const updateData = { ...formData };
            if (!updateData.password) {
                delete updateData.password;
            }
            
            await dispatch(updateUser(updateData, currentUser._id, "Admin"));
            setIsEditing(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (error) {
            console.error('Update failed:', error);
        } finally {
            setSaving(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            name: currentUser?.name || '',
            email: currentUser?.email || '',
            schoolName: currentUser?.schoolName || '',
            phone: currentUser?.phone || '',
            address: currentUser?.address || '',
            password: ''
        });
        setIsEditing(false);
    };

    const handleDelete = async () => {
        try {
            // Dispatch delete actions
            dispatch(authLogout());
            navigate('/');
        } catch (error) {
            console.error('Delete failed:', error);
        }
    };

    const getInitials = (name) => {
        return name ? name.charAt(0).toUpperCase() : 'A';
    };

    const getRoleColor = (role) => {
        switch (role) {
            case 'Admin': return '#6366f1';
            case 'Teacher': return '#10b981';
            case 'Student': return '#f59e0b';
            default: return '#6b7280';
        }
    };

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Fade in={true} timeout={600}>
                <Box>
                    <Typography variant="h4" gutterBottom sx={{ 
                        mb: 1, 
                        color: theme.palette.primary.main,
                        fontWeight: 600,
                        letterSpacing: '-0.025em'
                    }}>
                        Admin Profile
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                        Manage your account information and preferences
                    </Typography>

                    {saved && (
                        <Slide in={saved} direction="down">
                            <Alert severity="success" sx={{ mb: 3, borderRadius: 3 }}>
                                Profile updated successfully!
                            </Alert>
                        </Slide>
                    )}

                    <Grid container spacing={4}>
                        {/* Profile Overview */}
                        <Grid item xs={12} md={4}>
                            <Slide in={true} direction="up" timeout={600}>
                                <Card sx={{ 
                                    borderRadius: 4,
                                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.15)',
                                    }
                                }}>
                                    <CardContent sx={{ textAlign: 'center', py: 4 }}>
                                        <Avatar sx={{ 
                                            width: 120, 
                                            height: 120,
                                            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                            margin: '0 auto 1rem',
                                            fontSize: '3rem'
                                        }}>
                                            {getInitials(currentUser?.name)}
                                        </Avatar>
                                        <Typography variant="h5" fontWeight="600" gutterBottom>
                                            {currentUser?.name}
                                        </Typography>
                                        <Chip 
                                            label={currentUser?.role || 'Admin'}
                                            sx={{ 
                                                margin: '0.25rem',
                                                borderRadius: 2,
                                                background: `linear-gradient(135deg, ${getRoleColor(currentUser?.role)}20 0%, ${getRoleColor(currentUser?.role)}10 100%)`,
                                                color: getRoleColor(currentUser?.role),
                                                fontWeight: 500
                                            }}
                                        />
                                        <Box sx={{ mt: 3 }}>
                                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                                <EmailIcon sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                                                {currentUser?.email}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary" gutterBottom>
                                                <SchoolIcon sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                                                {currentUser?.schoolName}
                                            </Typography>
                                        </Box>
                                        <Divider sx={{ my: 3 }} />
                                        <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
                                            <Button
                                                variant="contained"
                                                startIcon={isEditing ? <CancelIcon /> : <EditIcon />}
                                                onClick={() => setIsEditing(!isEditing)}
                                                sx={{ 
                                                    mb: 1, 
                                                    borderRadius: 3,
                                                    padding: '12px 24px',
                                                    textTransform: 'none',
                                                    fontWeight: 600,
                                                    transition: 'all 0.3s ease',
                                                    margin: '0.5rem'
                                                }}
                                            >
                                                {isEditing ? 'Cancel' : 'Edit Profile'}
                                            </Button>
                                            <Button
                                                variant="outlined"
                                                color="error"
                                                startIcon={<DeleteIcon />}
                                                onClick={() => setShowDeleteDialog(true)}
                                                sx={{ 
                                                    borderRadius: 3,
                                                    padding: '12px 24px',
                                                    textTransform: 'none',
                                                    fontWeight: 600,
                                                    transition: 'all 0.3s ease',
                                                    margin: '0.5rem'
                                                }}
                                            >
                                                Delete Account
                                            </Button>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Slide>
                        </Grid>

                        {/* Profile Details */}
                        <Grid item xs={12} md={8}>
                            <Slide in={true} direction="up" timeout={800}>
                                <Card sx={{ 
                                    borderRadius: 4,
                                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                        boxShadow: '0 12px 30px rgba(0, 0, 0, 0.15)',
                                    }
                                }}>
                                    <CardContent sx={{ p: 4 }}>
                                        <Typography variant="h6" fontWeight="600" gutterBottom sx={{ mb: 3 }}>
                                            <PersonIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                                            Personal Information
                                        </Typography>
                                        
                                        <Grid container spacing={3}>
                                            <Grid item xs={12} md={6}>
                                                <TextField
                                                    fullWidth
                                                    label="Full Name"
                                                    value={formData.name}
                                                    onChange={handleInputChange('name')}
                                                    disabled={!isEditing}
                                                    variant={isEditing ? "outlined" : "standard"}
                                                    InputProps={{
                                                        readOnly: !isEditing,
                                                    }}
                                                />
                                            </Grid>
                                            <Grid item xs={12} md={6}>
                                                <TextField
                                                    fullWidth
                                                    label="Email Address"
                                                    value={formData.email}
                                                    onChange={handleInputChange('email')}
                                                    disabled={!isEditing}
                                                    variant={isEditing ? "outlined" : "standard"}
                                                    InputProps={{
                                                        readOnly: !isEditing,
                                                    }}
                                                />
                                            </Grid>
                                            <Grid item xs={12} md={6}>
                                                <TextField
                                                    fullWidth
                                                    label="School Name"
                                                    value={formData.schoolName}
                                                    onChange={handleInputChange('schoolName')}
                                                    disabled={!isEditing}
                                                    variant={isEditing ? "outlined" : "standard"}
                                                    InputProps={{
                                                        readOnly: !isEditing,
                                                    }}
                                                />
                                            </Grid>
                                            <Grid item xs={12} md={6}>
                                                <TextField
                                                    fullWidth
                                                    label="Phone Number"
                                                    value={formData.phone}
                                                    onChange={handleInputChange('phone')}
                                                    disabled={!isEditing}
                                                    variant={isEditing ? "outlined" : "standard"}
                                                    InputProps={{
                                                        readOnly: !isEditing,
                                                    }}
                                                />
                                            </Grid>
                                            <Grid item xs={12}>
                                                <TextField
                                                    fullWidth
                                                    label="Address"
                                                    value={formData.address}
                                                    onChange={handleInputChange('address')}
                                                    disabled={!isEditing}
                                                    variant={isEditing ? "outlined" : "standard"}
                                                    InputProps={{
                                                        readOnly: !isEditing,
                                                    }}
                                                    multiline
                                                    rows={3}
                                                />
                                            </Grid>
                                            {isEditing && (
                                                <Grid item xs={12}>
                                                    <TextField
                                                        fullWidth
                                                        label="New Password (leave blank to keep current)"
                                                        type="password"
                                                        value={formData.password}
                                                        onChange={handleInputChange('password')}
                                                        variant="outlined"
                                                        helperText="Enter a new password only if you want to change it"
                                                    />
                                                </Grid>
                                            )}
                                        </Grid>

                                        {isEditing && (
                                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
                                                <Button
                                                    variant="outlined"
                                                    onClick={handleCancel}
                                                    sx={{ 
                                                        mr: 2,
                                                        borderRadius: 3,
                                                        padding: '12px 24px',
                                                        textTransform: 'none',
                                                        fontWeight: 600,
                                                        transition: 'all 0.3s ease'
                                                    }}
                                                >
                                                    Cancel
                                                </Button>
                                                <Button
                                                    variant="contained"
                                                    startIcon={<SaveIcon />}
                                                    onClick={handleSave}
                                                    disabled={saving}
                                                    sx={{ 
                                                        borderRadius: 3,
                                                        padding: '12px 24px',
                                                        textTransform: 'none',
                                                        fontWeight: 600,
                                                        transition: 'all 0.3s ease'
                                                    }}
                                                >
                                                    {saving ? 'Saving...' : 'Save Changes'}
                                                </Button>
                                            </Box>
                                        )}
                                    </CardContent>
                                </Card>
                            </Slide>
                        </Grid>
                    </Grid>
                </Box>
            </Fade>

            {/* Delete Account Dialog */}
            <Dialog
                open={showDeleteDialog}
                onClose={() => setShowDeleteDialog(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle sx={{ fontWeight: 600, color: 'error.main' }}>
                    Delete Account
                </DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete your account? This action cannot be undone and will permanently remove all your data from the system.
                    </DialogContentText>
                    <Box sx={{ mt: 2, p: 2, backgroundColor: 'error.light', borderRadius: 2 }}>
                        <Typography variant="body2" color="error.dark" fontWeight="500">
                            <SecurityIcon sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                            This action will log you out and delete your account permanently.
                        </Typography>
                    </Box>
                </DialogContent>
                <DialogActions sx={{ p: 3 }}>
                    <Button 
                        onClick={() => setShowDeleteDialog(false)}
                        variant="outlined"
                    >
                        Cancel
                    </Button>
                    <Button 
                        onClick={handleDelete}
                        color="error"
                        variant="contained"
                        startIcon={<DeleteIcon />}
                    >
                        Delete Account
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default AdminProfile;