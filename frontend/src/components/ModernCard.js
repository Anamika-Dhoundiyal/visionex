import React from 'react';
import {
    Card,
    CardContent,
    CardHeader,
    Typography,
    Box,
    Chip,
    Avatar,
    IconButton,
    Divider,
    Stack,
    Button,
    Fade,
    Slide
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { 
    Edit as EditIcon,
    Delete as DeleteIcon,
    Visibility as ViewIcon,
    MoreVert as MoreIcon
} from '@mui/icons-material';

const StyledCard = styled(Card)(({ theme, variant = 'default' }) => ({
    borderRadius: '16px',
    boxShadow: variant === 'elevated' 
        ? '0 8px 32px rgba(0, 0, 0, 0.12)' 
        : '0 4px 20px rgba(0, 0, 0, 0.08)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    background: variant === 'gradient' 
        ? 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
        : variant === 'outlined'
        ? 'transparent'
        : '#ffffff',
    border: variant === 'outlined' 
        ? `1px solid ${theme.palette.divider}` 
        : 'none',
    overflow: 'hidden',
    position: 'relative',
    
    '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: variant === 'elevated'
            ? '0 16px 48px rgba(0, 0, 0, 0.16)'
            : '0 8px 32px rgba(0, 0, 0, 0.12)',
        '& .card-actions': {
            opacity: 1,
            transform: 'translateY(0)'
        }
    },
    
    '& .card-actions': {
        opacity: 0,
        transform: 'translateY(10px)',
        transition: 'all 0.3s ease',
        position: 'absolute',
        top: '12px',
        right: '12px'
    }
}));

const CardTitle = styled(Typography)(({ theme }) => ({
    fontWeight: 600,
    fontSize: '1.125rem',
    color: theme.palette.text.primary,
    letterSpacing: '-0.025em',
    lineHeight: 1.3,
    marginBottom: '8px'
}));

const CardSubtitle = styled(Typography)(({ theme }) => ({
    fontSize: '0.875rem',
    color: theme.palette.text.secondary,
    fontWeight: 400,
    lineHeight: 1.4
}));

const StatusChip = styled(Chip)(({ theme, status }) => ({
    fontSize: '0.75rem',
    fontWeight: 600,
    borderRadius: '8px',
    padding: '2px 8px',
    height: '24px',
    ...(status === 'active' && {
        backgroundColor: theme.palette.success.light + '20',
        color: theme.palette.success.main,
        border: `1px solid ${theme.palette.success.main}30`
    }),
    ...(status === 'inactive' && {
        backgroundColor: theme.palette.error.light + '20',
        color: theme.palette.error.main,
        border: `1px solid ${theme.palette.error.main}30`
    }),
    ...(status === 'pending' && {
        backgroundColor: theme.palette.warning.light + '20',
        color: theme.palette.warning.main,
        border: `1px solid ${theme.palette.warning.main}30`
    })
}));

const DataRow = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: `1px solid ${theme.palette.divider}`,
    '&:last-child': {
        borderBottom: 'none'
    }
}));

const DataLabel = styled(Typography)(({ theme }) => ({
    fontSize: '0.875rem',
    color: theme.palette.text.secondary,
    fontWeight: 500
}));

const DataValue = styled(Typography)(({ theme }) => ({
    fontSize: '0.875rem',
    color: theme.palette.text.primary,
    fontWeight: 600
}));

const ModernCard = ({
    title,
    subtitle,
    icon,
    status,
    statusText,
    children,
    actions,
    variant = 'default',
    animation = 'fade',
    animationDelay = 0,
    elevation,
    onEdit,
    onDelete,
    onView,
    headerActions,
    ...props
}) => {
    const renderAnimation = (children) => {
        if (animation === 'slide') {
            return (
                <Slide direction="up" in={true} timeout={600} style={{ transitionDelay: `${animationDelay}ms` }}>
                    {children}
                </Slide>
            );
        }
        return (
            <Fade in={true} timeout={600} style={{ transitionDelay: `${animationDelay}ms` }}>
                {children}
            </Fade>
        );
    };

    const cardContent = (
        <StyledCard variant={variant} elevation={elevation} {...props}>
            {(title || subtitle || icon || status || headerActions) && (
                <CardHeader
                    avatar={icon && (
                        <Avatar sx={{ 
                            bgcolor: 'primary.main',
                            width: 48,
                            height: 48
                        }}>
                            {icon}
                        </Avatar>
                    )}
                    title={title && <CardTitle>{title}</CardTitle>}
                    subheader={subtitle && <CardSubtitle>{subtitle}</CardSubtitle>}
                    action={
                        <Box className="card-actions" sx={{ display: 'flex', gap: 1 }}>
                            {status && (
                                <StatusChip 
                                    label={statusText || status} 
                                    status={status}
                                    size="small"
                                />
                            )}
                            {headerActions}
                            {onView && (
                                <IconButton 
                                    size="small" 
                                    onClick={onView}
                                    sx={{ color: 'primary.main' }}
                                >
                                    <ViewIcon />
                                </IconButton>
                            )}
                            {onEdit && (
                                <IconButton 
                                    size="small" 
                                    onClick={onEdit}
                                    sx={{ color: 'warning.main' }}
                                >
                                    <EditIcon />
                                </IconButton>
                            )}
                            {onDelete && (
                                <IconButton 
                                    size="small" 
                                    onClick={onDelete}
                                    sx={{ color: 'error.main' }}
                                >
                                    <DeleteIcon />
                                </IconButton>
                            )}
                            {!onView && !onEdit && !onDelete && actions && (
                                <IconButton size="small">
                                    <MoreIcon />
                                </IconButton>
                            )}
                        </Box>
                    }
                    sx={{ pb: 1 }}
                />
            )}
            
            {children && (
                <>
                    <Divider />
                    <CardContent sx={{ p: 3 }}>
                        {children}
                    </CardContent>
                </>
            )}
            
            {actions && !onEdit && !onDelete && !onView && (
                <>
                    <Divider />
                    <Box sx={{ p: 2, display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                        {actions}
                    </Box>
                </>
            )}
        </StyledCard>
    );

    return renderAnimation(cardContent);
};

export const ModernCardGrid = ({ 
    children, 
    spacing = 3, 
    columns = { xs: 1, sm: 2, md: 3, lg: 4 },
    ...props 
}) => {
    return (
        <Box sx={{ 
            display: 'grid',
            gap: spacing,
            gridTemplateColumns: {
                xs: `repeat(${columns.xs}, 1fr)`,
                sm: `repeat(${columns.sm}, 1fr)`,
                md: `repeat(${columns.md}, 1fr)`,
                lg: `repeat(${columns.lg}, 1fr)`,
            },
            ...props
        }}>
            {children}
        </Box>
    );
};

export const DataCard = ({ label, value, icon, trend, trendLabel, ...props }) => {
    return (
        <ModernCard variant="gradient" {...props}>
            <Stack direction="row" spacing={2} alignItems="center">
                {icon && (
                    <Avatar sx={{ 
                        bgcolor: 'primary.light',
                        width: 56,
                        height: 56
                    }}>
                        {icon}
                    </Avatar>
                )}
                <Box flex={1}>
                    <Typography variant="h6" component="div" fontWeight="600">
                        {value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {label}
                    </Typography>
                    {trend && (
                        <Typography 
                            variant="caption" 
                            color={trend > 0 ? 'success.main' : 'error.main'}
                            fontWeight="600"
                        >
                            {trend > 0 ? '+' : ''}{trend}% {trendLabel}
                        </Typography>
                    )}
                </Box>
            </Stack>
        </ModernCard>
    );
};

export const InfoCard = ({ data, title, ...props }) => {
    return (
        <ModernCard title={title} variant="gradient" {...props}>
            <Stack spacing={2}>
                {data.map((item, index) => (
                    <DataRow key={index}>
                        <DataLabel>{item.label}</DataLabel>
                        <DataValue>{item.value}</DataValue>
                    </DataRow>
                ))}
            </Stack>
        </ModernCard>
    );
};

export default ModernCard;
