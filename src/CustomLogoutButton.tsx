import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

const CustomLogoutButton: React.FC = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate('/standalone-login');
    };

    return (
        <Button
            onClick={handleLogout}
            startIcon={<ExitToAppIcon />}
            color="inherit"
        >
            Logout
        </Button>
    );
};

export default CustomLogoutButton;