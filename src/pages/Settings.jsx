import React from 'react';
import { Box, Typography, Paper, TextField, Button, Grid } from '@mui/material';

const Settings = () => {
    return (
        <Box>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
                Configuración
            </Typography>

            <Paper sx={{ p: 4 }}>
                <Typography variant="h6" gutterBottom>
                    Información del Salón (Próximamente)
                </Typography>
                <Typography variant="body2" color="text.secondary" paragraph>
                    Aquí podrás configurar los horarios, servicios y respuestas automáticas de GoogleBot.
                </Typography>

                <Grid container spacing={3} sx={{ mt: 1, opacity: 0.6, pointerEvents: 'none' }}>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="Nombre del Salón" defaultValue="Mi Salón" />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <TextField fullWidth label="Teléfono" defaultValue="+123456789" />
                    </Grid>
                    <Grid item xs={12}>
                        <Button variant="contained">Guardar Cambios</Button>
                    </Grid>
                </Grid>
            </Paper>
        </Box>
    );
};

export default Settings;
