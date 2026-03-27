import React, { useState, useRef, useEffect } from 'react';
import {
    Box,
    Paper,
    TextField,
    IconButton,
    Typography,
    Avatar,
    CircularProgress,
    useTheme
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PersonIcon from '@mui/icons-material/Person';
import FaceRetouchingNaturalIcon from '@mui/icons-material/FaceRetouchingNatural';
import ContentCutIcon from '@mui/icons-material/ContentCut';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { sendChatMessage } from '../services/api';

const AGENT_NAMES = {
    aesthetic_agent: 'Asesor de Belleza',
    hair_agent: 'Asesor de Cabello',
    promo_agent: 'Asesor de promociones',
    root_agent: 'Recepcionista'
};

const AGENT_ICONS = {
    aesthetic_agent: <FaceRetouchingNaturalIcon />,
    hair_agent: <ContentCutIcon />,
    promo_agent: <LocalOfferIcon />,
    root_agent: <SupportAgentIcon />
};

const formatMessage = (text) => {
    if (!text) return { __html: '' };

    // Escape HTML for safety
    let safeText = text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    // Replace Markdown-like syntax
    let formatted = safeText
        .replace(/\*\*([^\s].*?[^\s]|[^\s])\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^\s][^*]*?[^\s]|[^\s])\*/g, '<strong>$1</strong>')
        .replace(/_([^\s][^_]*?[^\s]|[^\s])_/g, '<em>$1</em>');

    return { __html: formatted };
};

const Chat = () => {
    const theme = useTheme();
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hola, soy GoogleBot. ¿En qué te puedo ayudar hoy?' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSendMessage = async (e) => {
        e?.preventDefault();

        if (!inputValue.trim() || isLoading) return;

        const userText = inputValue.trim();
        setInputValue('');

        // Add user message to state
        setMessages(prev => [...prev, { role: 'user', content: userText }]);
        setIsLoading(true);

        try {
            const response = await sendChatMessage(userText);
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: response?.response || 'Sin respuesta del agente.',
                agent: response?.current_agent
            }]);
        } catch (error) {
            console.error('Error sending message:', error);
            setMessages(prev => [...prev, {
                role: 'system',
                content: 'Error al conectar con GoogleBot.'
            }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            height: 'calc(100vh - 110px)', // Adjust for header padding
            maxWidth: '900px',
            margin: '0 auto',
            width: '100%'
        }}>
            <Box sx={{ mb: 2 }}>
                <Typography variant="h5" fontWeight="bold" color="primary.main">Chat</Typography>
                <Typography variant="body2" color="text.secondary">
                    Prueba la interacción directa con GoogleBot.
                </Typography>
            </Box>

            {/* Chat Messages Area */}
            <Paper
                elevation={0}
                sx={{
                    flexGrow: 1,
                    overflowY: 'auto',
                    p: 2,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 3,
                    bgcolor: 'background.default',
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: 3,
                    mb: 3
                }}
            >
                {messages.map((msg, index) => {
                    const isUser = msg.role === 'user';
                    const isSystem = msg.role === 'system';

                    return (
                        <Box
                            key={index}
                            sx={{
                                display: 'flex',
                                flexDirection: isUser ? 'row-reverse' : 'row',
                                gap: 2,
                                alignItems: 'flex-start'
                            }}
                        >
                            <Avatar
                                sx={{
                                    bgcolor: isSystem ? 'error.main' : isUser ? theme.palette.secondary.main : theme.palette.primary.main,
                                    width: 40,
                                    height: 40
                                }}
                            >
                                {isSystem ? '!' : isUser ? <PersonIcon /> : (AGENT_ICONS[msg.agent] || <SmartToyIcon />)}
                            </Avatar>

                            <Box sx={{
                                maxWidth: '75%',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: isUser ? 'flex-end' : 'flex-start'
                            }}>
                                <Paper
                                    elevation={0}
                                    sx={{
                                        p: 2,
                                        borderRadius: 3,
                                        borderTopRightRadius: isUser ? 0 : 3,
                                        borderTopLeftRadius: isUser ? 3 : 0,
                                        bgcolor: isSystem
                                            ? 'error.light'
                                            : isUser
                                                ? theme.palette.primary.light + '20'
                                                : theme.palette.background.paper,
                                        color: isSystem ? 'error.contrastText' : 'text.primary',
                                        border: isUser ? 'none' : `1px solid ${theme.palette.divider}`,
                                    }}
                                >
                                    <Typography
                                        variant="body1"
                                        component="div"
                                        sx={{ whiteSpace: 'pre-wrap' }}
                                        dangerouslySetInnerHTML={formatMessage(msg.content)}
                                    />
                                </Paper>
                                {!isUser && !isSystem && msg.agent && (
                                    <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, px: 1 }}>
                                        Atendido por: {AGENT_NAMES[msg.agent] || msg.agent}
                                    </Typography>
                                )}
                            </Box>
                        </Box>
                    );
                })}

                {isLoading && (
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                        <Avatar sx={{ bgcolor: theme.palette.primary.main, width: 40, height: 40 }}>
                            <SmartToyIcon />
                        </Avatar>
                        <Box sx={{ display: 'flex', alignItems: 'center', p: 2, borderRadius: 3, bgcolor: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}` }}>
                            <CircularProgress size={20} thickness={4} sx={{ color: theme.palette.primary.main }} />
                            <Typography variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                                GoogleBot está escribiendo...
                            </Typography>
                        </Box>
                    </Box>
                )}
                <div ref={messagesEndRef} />
            </Paper>

            {/* Input Area */}
            <Paper
                component="form"
                onSubmit={handleSendMessage}
                elevation={0}
                sx={{
                    p: '8px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    border: `1px solid ${theme.palette.divider}`,
                    borderRadius: 8,
                    bgcolor: theme.palette.background.paper,
                    transition: 'box-shadow 0.2s',
                    '&:focus-within': {
                        boxShadow: `0 0 0 2px ${theme.palette.primary.light}`,
                        borderColor: 'transparent'
                    }
                }}
            >
                <TextField
                    fullWidth
                    placeholder="Escribe un mensaje..."
                    variant="standard"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    multiline
                    maxRows={4}
                    disabled={isLoading}
                    sx={{
                        ml: 1,
                        flex: 1,
                        '& .MuiInput-root': {
                            padding: '8px 0',
                            '&::before, &::after': {
                                display: 'none'
                            }
                        }
                    }}
                />
                <IconButton
                    color="primary"
                    type="submit"
                    disabled={isLoading || !inputValue.trim()}
                    sx={{ p: '10px', ml: 1 }}
                >
                    {isLoading ? <CircularProgress size={24} /> : <SendIcon />}
                </IconButton>
            </Paper>
            <Typography variant="caption" align="center" color="text.secondary" sx={{ mt: 2 }}>
                GoogleBot puede cometer errores. Considera verificar la información importante.
            </Typography>
        </Box>
    );
};

export default Chat;
