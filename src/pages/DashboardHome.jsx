import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Box,
    Typography,
    Grid,
    Card,
    CardActionArea,
    CardContent,
    useTheme,
    Icon,
} from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import SettingsIcon from '@mui/icons-material/Settings';

const DashboardHome = () => {
    const navigate = useNavigate();
    const theme = useTheme();

    const actions = [
        {
            title: 'Ver Citas',
            icon: <CalendarMonthIcon sx={{ fontSize: 60, color: theme.palette.primary.main, mb: 2 }} />,
            path: '/appointments',
            description: 'Administra las citas agendadas',
        },
        {
            title: 'Configuración',
            icon: <SettingsIcon sx={{ fontSize: 60, color: theme.palette.secondary.main, mb: 2 }} />,
            path: '/settings',
            description: 'Ajustes del chatbot, cuenta y parametros del salon',
        },
    ];

    return (
        <Box>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 1, color: theme.palette.primary.dark }}>
                Bienvenida a Google Spa Admin
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 4 }}>
                Panel de control para la gestión de tu salón de belleza.
            </Typography>

            <Grid container spacing={3}>
                {actions.map((action) => (
                    <Grid item xs={12} sm={6} md={4} key={action.title}>
                        <Card sx={{ height: '100%' }}>
                            <CardActionArea
                                onClick={() => navigate(action.path)}
                                sx={{ height: '100%', p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
                            >
                                {action.icon}
                                <CardContent sx={{ textAlign: 'center' }}>
                                    <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: 600 }}>
                                        {action.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {action.description}
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default DashboardHome;
