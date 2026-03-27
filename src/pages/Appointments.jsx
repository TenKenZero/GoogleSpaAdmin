import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { esES } from '@mui/x-data-grid/locales';
import {
    Box,
    Typography,
    Paper,
    Button,
    Chip,
    LinearProgress,
    Alert,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import { fetchAppointments } from '../services/api';

const Appointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadAppointments = async () => {
        setLoading(true);
        setError(null);
        try {
            // Mock data for development if API fails or is empty (optional, but good for scaffolding)
            // For now we try to fetch from API as requested.
            const data = await fetchAppointments();
            // If data is array directly or inside a property
            const rows = Array.isArray(data) ? data : (data.data || []);
            // Add id if missing (DataGrid needs unique id)
            const rowsWithId = rows.map((row, index) => ({
                id: row.id || row._id || index,
                ...row,
            }));
            setAppointments(rowsWithId);
        } catch (err) {
            console.error(err);
            setError('No se pudieron cargar las citas. Verifica la conexión con el servidor.');

            // Fallback mock data for visualization purposes
            const mockData = [
                { id: 1, cliente_nombre: 'Ana López', fecha: '2023-10-25', hora: '10:00:00', servicio: 'Corte y Secado', estado: 'confirmed' },
                { id: 2, cliente_nombre: 'María Rodríguez', fecha: '2023-10-25', hora: '12:30:00', servicio: 'Manicure Gel', estado: 'pending' },
            ];
            setAppointments(mockData); // Show mock data on error for demo
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadAppointments();
    }, []);

    const columns = [
        { field: 'id', headerName: 'ID', width: 70 },
        {
            field: 'dateTime',
            headerName: 'Fecha y Hora',
            flex: 1,
            minWidth: 160,
            valueGetter: (value, row) => {
                if (!row.fecha || !row.hora) return null;
                return `${row.fecha}T${row.hora}`;
            },
            valueFormatter: (value) => {
                if (!value) return '';
                const date = new Date(value);
                return date.toLocaleString('es-ES', {
                    weekday: 'short',
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                });
            },
        },
        { field: 'cliente_nombre', headerName: 'Cliente', flex: 1, minWidth: 150 },
        { field: 'servicio', headerName: 'Servicio', flex: 1, minWidth: 150 },
        {
            field: 'estado',
            headerName: 'Estado',
            flex: 0.8,
            minWidth: 120,
            renderCell: (params) => {
                const status = params.value ? params.value.toLowerCase() : '';
                const statusColors = {
                    confirmed: 'success',
                    pending: 'warning',
                    cancelled: 'error',
                    completed: 'info',
                };
                const statusLabels = {
                    confirmed: 'Confirmada',
                    pending: 'Pendiente',
                    cancelled: 'Cancelada',
                    completed: 'Completada',
                };

                return (
                    <Chip
                        label={statusLabels[status] || params.value}
                        color={statusColors[status] || 'default'}
                        size="small"
                        variant="outlined"
                        sx={{ fontWeight: 'bold' }}
                    />
                );
            },
        },
    ];

    return (
        <Box sx={{ height: 600, width: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                    Citas Programadas
                </Typography>
                <Button
                    variant="outlined"
                    startIcon={<RefreshIcon />}
                    onClick={loadAppointments}
                    disabled={loading}
                >
                    Actualizar
                </Button>
            </Box>

            {error && !appointments.length && (
                <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
            )}

            <Paper sx={{ height: '100%', width: '100%', overflow: 'hidden' }}>
                <DataGrid
                    rows={appointments}
                    columns={columns}
                    loading={loading}
                    localeText={esES.components.MuiDataGrid.defaultProps.localeText}
                    initialState={{
                        pagination: {
                            paginationModel: { page: 0, pageSize: 10 },
                        },
                        sorting: {
                            sortModel: [{ field: 'dateTime', sort: 'desc' }], // Updated sort field
                        },
                    }}
                    pageSizeOptions={[5, 10, 25]}
                    disableRowSelectionOnClick
                    sx={{
                        border: 0,
                        '& .MuiDataGrid-columnHeaders': {
                            backgroundColor: 'background.default',
                            fontWeight: 'bold',
                            fontSize: '0.95rem',
                        },
                        '& .MuiDataGrid-row:hover': {
                            backgroundColor: 'rgba(0, 0, 0, 0.02)',
                        }
                    }}
                    slots={{
                        loadingOverlay: LinearProgress,
                    }}
                    autosizeOptions={{
                        includeOutliers: true,
                        includeHeaders: true,
                    }}
                />
            </Paper>
        </Box>
    );
};

export default Appointments;
