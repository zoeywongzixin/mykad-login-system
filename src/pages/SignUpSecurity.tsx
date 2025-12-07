import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    Container, Typography, Box, Button, TextField,
    Card, MenuItem, Select, FormControl, InputLabel,
    CircularProgress, Stack
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useLanguage } from '../context/LanguageContext'; // ✅ Import Language Hook

const SignUpSecurity: React.FC = () => {
    const { state } = useLocation();
    const navigate = useNavigate();

    // ✅ Get translations
    const { t } = useLanguage();

    // Form State
    const [q1, setQ1] = useState('');
    const [a1, setA1] = useState('');
    const [q2, setQ2] = useState('');
    const [a2, setA2] = useState('');


    const handleSubmit = async () => {
        if (!q1 || !a1 || !q2 || !a2) {
            return alert("Please answer both security questions.");
        }

        // Navigate to User Mode Page (Passing all data forward)
        navigate('/user-mode', {
            state: {
                ...state, // Pass IC, Name, Address, Voice from previous steps
                q1, a1, q2, a2 // Pass Security Questions and Answers
            }
        });
    };

    // ✅ The 'return' is now correctly INSIDE the function
    return (
        <Container maxWidth="sm" sx={{ mt: 5 }}>
            <Card sx={{ p: 4, boxShadow: 3 }}>
                <Typography variant="h4" align="center" gutterBottom fontWeight="bold">
                    {t.securityTitle}
                </Typography>
                <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 4 }}>
                    {t.securityDesc}
                </Typography>

                <Stack spacing={3}>
                    {/* --- QUESTION 1 --- */}
                    <Box>
                        <FormControl fullWidth>
                            <InputLabel>{t.q1Label}</InputLabel>
                            <Select
                                value={q1}
                                label={t.q1Label}
                                onChange={(e) => setQ1(e.target.value)}
                            >
                                {t.questions.map((q) => (
                                    <MenuItem key={q} value={q}>{q}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <TextField
                            fullWidth
                            label={t.a1Label}
                            variant="outlined"
                            sx={{ mt: 1 }}
                            value={a1}
                            onChange={(e) => setA1(e.target.value)}
                        />
                    </Box>

                    {/* --- QUESTION 2 --- */}
                    <Box>
                        <FormControl fullWidth>
                            <InputLabel>{t.q2Label}</InputLabel>
                            <Select
                                value={q2}
                                label={t.q2Label}
                                onChange={(e) => setQ2(e.target.value)}
                            >
                                {t.questions.map((q) => (
                                    <MenuItem key={q} value={q}>{q}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <TextField
                            fullWidth
                            label={t.a2Label}
                            variant="outlined"
                            sx={{ mt: 1 }}
                            value={a2}
                            onChange={(e) => setA2(e.target.value)}
                        />
                    </Box>
                </Stack>

                {/* --- BUTTONS --- */}
                <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                    <Button
                        variant="outlined"
                        color="inherit"
                        startIcon={<ArrowBackIcon />}
                        fullWidth
                        onClick={() => navigate(-1)}
                    >
                        {t.back}
                    </Button>

                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        fullWidth
                        onClick={handleSubmit}
                    >
                        {t.next}
                    </Button>
                </Box>
            </Card>
        </Container>
    );
};

export default SignUpSecurity;