import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import { useNavigate } from 'react-router-dom';
import Shangwu from './Skill6';

export default function NavBar() {
    const navigate = useNavigate();

    const jiance = () => {
        navigate('/skill1');
    }
    const kongzhi = () => {
        navigate('/skill2');
    }
    const suyuan = () => {
        navigate('/skill3');
    }
    const wenda = () => {
        navigate('/skill4');
    }
    const shibie = () => {
        navigate('/skill5');
    }
    const shangwu = () => {
        navigate('/skill6');
    }
    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static">
                <Toolbar>
                <IconButton
                    size="large"
                    edge="start"
                    color="inherit"
                    aria-label="menu"
                    sx={{ mr: 2 }}
                    onClick={() => navigate('/')}
                >
                    <HomeIcon />
                </IconButton>
                <Button onClick={jiance} color="inherit">智慧监测</Button>
                <Button onClick={kongzhi} color="inherit">智慧控制</Button>
                <Button onClick={suyuan} color="inherit">智慧溯源</Button>
                <Button onClick={wenda} color="inherit">智慧问答</Button>
                <Button onClick={shibie} color="inherit">智慧识别</Button>
                <Button onClick={shangwu} color="inherit">电子商务</Button>
                </Toolbar>
            </AppBar>
        </Box>
    );
}