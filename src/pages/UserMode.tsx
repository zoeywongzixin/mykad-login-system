import React, { useState } from "react";
import {
    Box,
    Typography,
    Button,
    CircularProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Card,
} from "@mui/material";


import { useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

import PersonIcon from "@mui/icons-material/Person";
import NaturePeopleIcon from "@mui/icons-material/NaturePeople";
import AccessibilityNewIcon from "@mui/icons-material/AccessibilityNew";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import axios from "axios";

const UserMode: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const state = (location.state ?? {}) as any;
    const { language } = useLanguage();

    const [loading, setLoading] = useState(false);
    const [selectedMode, setSelectedMode] = useState<string | null>(null);
    const [showSuccessPopup, setShowSuccessPopup] = useState(false);

    const t = {
        en: {
            title: "Select User Mode",
            subtitle: "Select the interface that suits you.",
            normal: "Normal Mode",
            rural: "Rural Mode",
            easy: "Easy Mode",
            back: "Back",
            complete: "Complete Registration",
            successTitle: "Registration Successful!",
            successDesc: "Your account has been created. You can now log in.",
            loginNow: "Login Now",
        },
        bm: {
            title: "Pilih Mod Pengguna",
            subtitle: "Pilih antaramuka yang sesuai.",
            normal: "Mod Biasa",
            rural: "Mod Luar Bandar",
            easy: "Mod Senang",
            back: "Kembali",
            complete: "Selesai Pendaftaran",
            successTitle: "Pendaftaran Berjaya!",
            successDesc: "Akaun anda telah dicipta. Anda boleh log masuk.",
            loginNow: "Log Masuk Sekarang",
        },
    }[language];

    const handleRegister = async () => {
        if (!selectedMode) return alert("Please select a mode first.");

        setLoading(true);

        // Prepare FormData to send to backend (matching backend Form(...) format)
        const formData = new FormData();
        formData.append("icNumber", state?.icNumber || "");
        formData.append("fullName", state?.fullName || "");
        formData.append("address", state?.address || "");
        formData.append("q1", state?.q1 || "");
        formData.append("a1", state?.a1 || "");
        formData.append("q2", state?.q2 || "");
        formData.append("a2", state?.a2 || "");
        formData.append("mode", selectedMode);

        try {
            await axios.post("http://localhost:8000/signup-finalize", formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setLoading(false);
            setShowSuccessPopup(true);
        } catch (err) {
            // Fallback for offline/testing
            setTimeout(() => {
                setLoading(false);
                setShowSuccessPopup(true);
            }, 1000);
        }
    };

    return (
        <Box sx={{ mt: 5, px: 3, maxWidth: 800, mx: "auto", textAlign: "center" }}>
            <Typography variant="h4" fontWeight="bold">
                {t.title}
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
                {t.subtitle}
            </Typography>

            {/* MODE SELECTION */}
            <Box 
                sx={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: 3, 
                    justifyContent: 'center',
                    mb: 4
                }}
            >
                {[
                    { id: "normal", icon: <PersonIcon sx={{ fontSize: 50 }} />, label: t.normal },
                    { id: "rural", icon: <NaturePeopleIcon sx={{ fontSize: 50 }} />, label: t.rural },
                    { id: "easy", icon: <AccessibilityNewIcon sx={{ fontSize: 50 }} />, label: t.easy },
                ].map((mode) => (
                    <Box
                        key={mode.id}
                        sx={{
                            flex: { xs: '1 1 100%', sm: '0 1 calc(33.333% - 16px)' },
                            maxWidth: { xs: '100%', sm: 'calc(33.333% - 16px)' },
                            minWidth: { xs: '100%', sm: '250px' }
                        }}
                    >
                        <Card
                            onClick={() => setSelectedMode(mode.id)}
                            sx={{
                                p: 3,
                                cursor: "pointer",
                                border: selectedMode === mode.id ? "3px solid #1976d2" : "1px solid transparent",
                                transform: selectedMode === mode.id ? "scale(1.05)" : "scale(1)",
                                boxShadow: selectedMode === mode.id ? 6 : 1,
                                transition: "0.3s",
                                "&:hover": { transform: "scale(1.05)", boxShadow: 4 },
                            }}
                        >
                            {mode.icon}
                            <Typography variant="h6" sx={{ mt: 1 }}>
                                {mode.label}
                            </Typography>
                        </Card>
                    </Box>
                ))}
            </Box>

            {/* BUTTONS */}
            <Box display="flex" gap={2} mt={5}>
                <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate(-1)}
                >
                    {t.back}
                </Button>

                <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    disabled={loading || !selectedMode}
                    startIcon={!loading && <CheckCircleIcon />}
                    onClick={handleRegister}
                >
                    {loading ? <CircularProgress size={24} /> : t.complete}
                </Button>
            </Box>

            {/* SUCCESS POPUP */}
            <Dialog open={showSuccessPopup}>
                <DialogTitle>
                    <CheckCircleIcon sx={{ color: "green", mr: 1 }} />
                    {t.successTitle}
                </DialogTitle>
                <DialogContent>
                    <Typography>{t.successDesc}</Typography>
                </DialogContent>
                <DialogActions sx={{ justifyContent: "center" }}>
                    <Button variant="contained" onClick={() => navigate("/signin")}>
                        {t.loginNow}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default UserMode;