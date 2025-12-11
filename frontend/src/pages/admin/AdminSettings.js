import React, { useState } from 'react';
import {
    Container,
    Typography,
    Box,
    Grid,
    Card,
    CardContent,
    Switch,
    FormControlLabel,
    Button,
    TextField,
    Alert,
    Fade,
    Slide
} from '@mui/material';

import { 
    Notifications as NotificationsIcon,
    Security as SecurityIcon,
    Palette as PaletteIcon,
    Backup as BackupIcon,
    Save as SaveIcon,
    Refresh as RefreshIcon
} from '@mui/icons-material';



const AdminSettings = () => {
    const [settings, setSettings] = useState({
        notifications: {
            email: true,
            push: false,
            sms: false,
            attendanceAlerts: true,
            gradeUpdates: true,
            systemUpdates: true
        },
        security: {
            twoFactorAuth: false,
            sessionTimeout: 30,
            passwordExpiry: 90,
            loginAlerts: true
        },
        appearance: {
            theme: 'light',
            language: 'en',
            dateFormat: 'MM/DD/YYYY',
            timezone: 'UTC'
        },
        backup: {
            autoBackup: true,
            backupFrequency: 'daily',
            retentionPeriod: 30
        }
    });

    const [saved, setSaved] = useState(false);
    const [saving, setSaving] = useState(false);

    const handleNotificationChange = (setting) => {
        setSettings(prev => ({
            ...prev,
            notifications: {
                ...prev.notifications,
                [setting]: !prev.notifications[setting]
            }
        }));
    };

    const handleSecurityChange = (setting, value) => {
        setSettings(prev => ({
            ...prev,
            security: {
                ...prev.security,
                [setting]: value
            }
        }));
    };

    const handleAppearanceChange = (setting, value) => {
        setSettings(prev => ({
            ...prev,
            appearance: {
                ...prev.appearance,
                [setting]: value
            }
        }));
    };

    const handleBackupChange = (setting, value) => {
        setSettings(prev => ({
            ...prev,
            backup: {
                ...prev.backup,
                [setting]: value
            }
        }));
    };

    const handleSave = async () => {
        setSaving(true);
        // Simulate API call
        setTimeout(() => {
            setSaving(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        }, 1500);
    };

    const handleReset = () => {
        setSettings({
            notifications: {
                email: true,
                push: false,
                sms: false,
                attendanceAlerts: true,
                gradeUpdates: true,
                systemUpdates: true
            },
            security: {
                twoFactorAuth: false,
                sessionTimeout: 30,
                passwordExpiry: 90,
                loginAlerts: true
            },
            appearance: {
                theme: 'light',
                language: 'en',
                dateFormat: 'MM/DD/YYYY',
                timezone: 'UTC'
            },
            backup: {
                autoBackup: true,
                backupFrequency: 'daily',
                retentionPeriod: 30
            }
        });
    };

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Fade in={true} timeout={600}>
                <Box>
                    <Typography variant="h4" fontWeight="700" gutterBottom color="primary.main">
                        Admin Settings
                    </Typography>
                    <Typography variant="body1" color="text.secondary" mb={4}>
                        Manage your dashboard preferences and system configurations
                    </Typography>

                    {saved && (
                        <Slide in={saved} direction="down">
                            <Alert severity="success" sx={{ mb: 3, borderRadius: 3 }}>
                                Settings saved successfully!
                            </Alert>
                        </Slide>
                    )}

                    {/* Notifications Settings */}
                    <Card sx={{ 
                        marginBottom: '2rem',
                        borderRadius: 4,
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)'
                        }
                    }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem', padding: '1.5rem 2rem 0' }}>
                            <Box sx={{ 
                                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                borderRadius: '12px',
                                padding: '12px',
                                marginRight: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <NotificationsIcon sx={{ color: 'white', fontSize: 24 }} />
                            </Box>
                            <Typography variant="h6" fontWeight="600">
                                Notifications
                            </Typography>
                        </Box>
                        <CardContent sx={{ pt: 0 }}>
                            <Grid container spacing={3}>
                                <Grid item xs={12} md={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={settings.notifications.email}
                                                onChange={() => handleNotificationChange('email')}
                                                color="primary"
                                            />
                                        }
                                        label="Email Notifications"
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={settings.notifications.push}
                                                onChange={() => handleNotificationChange('push')}
                                                color="primary"
                                            />
                                        }
                                        label="Push Notifications"
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={settings.notifications.sms}
                                                onChange={() => handleNotificationChange('sms')}
                                                color="primary"
                                            />
                                        }
                                        label="SMS Notifications"
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={settings.notifications.attendanceAlerts}
                                                onChange={() => handleNotificationChange('attendanceAlerts')}
                                                color="primary"
                                            />
                                        }
                                        label="Attendance Alerts"
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={settings.notifications.gradeUpdates}
                                                onChange={() => handleNotificationChange('gradeUpdates')}
                                                color="primary"
                                            />
                                        }
                                        label="Grade Updates"
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={settings.notifications.systemUpdates}
                                                onChange={() => handleNotificationChange('systemUpdates')}
                                                color="primary"
                                            />
                                        }
                                        label="System Updates"
                                    />
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    {/* Security Settings */}
                    <Card sx={{ 
                        marginBottom: '2rem',
                        borderRadius: 4,
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)'
                        }
                    }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem', padding: '1.5rem 2rem 0' }}>
                            <Box sx={{ 
                                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                borderRadius: '12px',
                                padding: '12px',
                                marginRight: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <SecurityIcon sx={{ color: 'white', fontSize: 24 }} />
                            </Box>
                            <Typography variant="h6" fontWeight="600">
                                Security
                            </Typography>
                        </Box>
                        <CardContent sx={{ pt: 0 }}>
                            <Grid container spacing={3}>
                                <Grid item xs={12} md={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={settings.security.twoFactorAuth}
                                                onChange={() => handleSecurityChange('twoFactorAuth', !settings.security.twoFactorAuth)}
                                                color="primary"
                                            />
                                        }
                                        label="Two-Factor Authentication"
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={settings.security.loginAlerts}
                                                onChange={() => handleSecurityChange('loginAlerts', !settings.security.loginAlerts)}
                                                color="primary"
                                            />
                                        }
                                        label="Login Alerts"
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        label="Session Timeout (minutes)"
                                        type="number"
                                        value={settings.security.sessionTimeout}
                                        onChange={(e) => handleSecurityChange('sessionTimeout', parseInt(e.target.value))}
                                        size="small"
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        label="Password Expiry (days)"
                                        type="number"
                                        value={settings.security.passwordExpiry}
                                        onChange={(e) => handleSecurityChange('passwordExpiry', parseInt(e.target.value))}
                                        size="small"
                                    />
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    {/* Appearance Settings */}
                    <Card sx={{ 
                        marginBottom: '2rem',
                        borderRadius: 4,
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)'
                        }
                    }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem', padding: '1.5rem 2rem 0' }}>
                            <Box sx={{ 
                                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                borderRadius: '12px',
                                padding: '12px',
                                marginRight: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <PaletteIcon sx={{ color: 'white', fontSize: 24 }} />
                            </Box>
                            <Typography variant="h6" fontWeight="600">
                                Appearance
                            </Typography>
                        </Box>
                        <CardContent sx={{ pt: 0 }}>
                            <Grid container spacing={3}>
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        select
                                        label="Theme"
                                        value={settings.appearance.theme}
                                        onChange={(e) => handleAppearanceChange('theme', e.target.value)}
                                        SelectProps={{ native: true }}
                                        size="small"
                                    >
                                        <option value="light">Light</option>
                                        <option value="dark">Dark</option>
                                        <option value="auto">Auto</option>
                                    </TextField>
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        select
                                        label="Language"
                                        value={settings.appearance.language}
                                        onChange={(e) => handleAppearanceChange('language', e.target.value)}
                                        SelectProps={{ native: true }}
                                        size="small"
                                    >
                                        <option value="en">English</option>
                                        <option value="es">Spanish</option>
                                        <option value="fr">French</option>
                                    </TextField>
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        select
                                        label="Date Format"
                                        value={settings.appearance.dateFormat}
                                        onChange={(e) => handleAppearanceChange('dateFormat', e.target.value)}
                                        SelectProps={{ native: true }}
                                        size="small"
                                    >
                                        <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                        <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                        <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                                    </TextField>
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        select
                                        label="Timezone"
                                        value={settings.appearance.timezone}
                                        onChange={(e) => handleAppearanceChange('timezone', e.target.value)}
                                        SelectProps={{ native: true }}
                                        size="small"
                                    >
                                        <option value="UTC">UTC</option>
                                        <option value="EST">Eastern Time</option>
                                        <option value="PST">Pacific Time</option>
                                    </TextField>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    {/* Backup Settings */}
                    <Card sx={{ 
                        marginBottom: '2rem',
                        borderRadius: 4,
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12)'
                        }
                    }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem', padding: '1.5rem 2rem 0' }}>
                            <Box sx={{ 
                                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                                borderRadius: '12px',
                                padding: '12px',
                                marginRight: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                <BackupIcon sx={{ color: 'white', fontSize: 24 }} />
                            </Box>
                            <Typography variant="h6" fontWeight="600">
                                Backup & Recovery
                            </Typography>
                        </Box>
                        <CardContent sx={{ pt: 0 }}>
                            <Grid container spacing={3}>
                                <Grid item xs={12} md={6}>
                                    <FormControlLabel
                                        control={
                                            <Switch
                                                checked={settings.backup.autoBackup}
                                                onChange={() => handleBackupChange('autoBackup', !settings.backup.autoBackup)}
                                                color="primary"
                                            />
                                        }
                                        label="Automatic Backup"
                                    />
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        select
                                        label="Backup Frequency"
                                        value={settings.backup.backupFrequency}
                                        onChange={(e) => handleBackupChange('backupFrequency', e.target.value)}
                                        SelectProps={{ native: true }}
                                        size="small"
                                        disabled={!settings.backup.autoBackup}
                                    >
                                        <option value="daily">Daily</option>
                                        <option value="weekly">Weekly</option>
                                        <option value="monthly">Monthly</option>
                                    </TextField>
                                </Grid>
                                <Grid item xs={12} md={6}>
                                    <TextField
                                        fullWidth
                                        label="Retention Period (days)"
                                        type="number"
                                        value={settings.backup.retentionPeriod}
                                        onChange={(e) => handleBackupChange('retentionPeriod', parseInt(e.target.value))}
                                        size="small"
                                        disabled={!settings.backup.autoBackup}
                                    />
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    {/* Action Buttons */}
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 4 }}>
                        <Button
                            variant="outlined"
                            onClick={handleReset}
                            disabled={saving}
                            startIcon={<RefreshIcon />}
                            sx={{
                                borderRadius: '12px',
                                padding: '12px 24px',
                                textTransform: 'none',
                                fontWeight: 600,
                                transition: 'all 0.3s ease'
                            }}
                        >
                            Reset to Defaults
                        </Button>
                        <Button
                            variant="contained"
                            onClick={handleSave}
                            disabled={saving}
                            startIcon={<SaveIcon />}
                            sx={{
                                borderRadius: '12px',
                                padding: '12px 24px',
                                textTransform: 'none',
                                fontWeight: 600,
                                transition: 'all 0.3s ease'
                            }}
                        >
                            {saving ? 'Saving...' : 'Save Settings'}
                        </Button>
                    </Box>
                </Box>
            </Fade>
        </Container>
    );
};

export default AdminSettings;