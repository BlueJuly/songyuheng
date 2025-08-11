import * as React from 'react';
import { useState, useEffect } from 'react'
import axios from 'axios';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import { useNavigate } from 'react-router-dom';
import Grid from '@mui/material/Grid';

import NavBar from './NavBar';

import pumpon from '../public/shuibengon.png';
import pumpoff from '../public/shuibengoff.png';
import aeratoron from '../public/zengyangon.png';
import aeratoroff from '../public/zengyangoff.png';

// serverURL 为陈军IP地址加端口号
import { serverURL } from './Config';
const pumpapi = serverURL + "/device/pump";
const aeratorapi = serverURL + "/device/aerator";


export default function MultiActionAreaCard() {
        const navigate = useNavigate();
        // 声明水泵状态文字描述
        const [pumptext, setpumptext] = useState('当前水泵处于关闭状态。可点击开启按钮打开水泵。');
        // 声明水泵状态图片
        const [pumppic, setpumppic] = useState(pumpoff);
        const [aeratortext, setaeratortext] = useState('当前增氧机处于关闭状态。可点击开启按钮打开增氧机。');
        const [aeratorpic, setaeratorpic] = useState(aeratoroff);
        // 打开水泵函数
        const startpump = () => {
                axios.post(pumpapi, {state:'on'});
                setpumppic(pumpon);
                setpumptext('当前水泵处于开启状态。可点击开启按钮关闭水泵。');
        }
        // 关闭水泵函数
        const closepump =  () => {
                axios.post(pumpapi, {state:'off'});
                setpumppic(pumpoff);
                setpumptext('当前水泵处于关闭状态。可点击开启按钮开启水泵。');
        }
        const startaerator = () => {
            axios.post(aeratorapi, {state:'on'});
            setaeratorpic(aeratoron);
            setaeratortext('当前增氧机处于开启状态。可点击开启按钮关闭增氧机。');
        }
        const closeaerator = () => {
            axios.post(aeratorapi, {state:'off'});
            setaeratorpic(aeratoroff);
            setaeratortext('当前增氧机处于关闭状态。可点击开启按钮开启增氧机。');
        }
  return (
    <>
    <NavBar />
    <Box>
        <Grid container spacing={2} sx={{ paddingTop:'100px', justifyContent: 'center', alignItems: 'center' }}>
            <Grid size={6} sx={{ display: 'flex', justifyContent: 'center' }}>
                <Card sx={{ maxWidth: 560, opacity:0.9  }}  > 
                    <CardActionArea >
                        <CardMedia
                        component="img"
                        height="200"
                        image={pumppic}
                        alt="green iguana"
                        />
                        <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            稻田水泵1
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary'}}>
                            {pumptext}
                        </Typography>
                        </CardContent>
                    </CardActionArea>
                    <CardActions>
                        <Button size="small" onClick={startpump}>开启</Button>
                        <Button size="small" onClick={closepump}>关闭</Button>
                    </CardActions>
                </Card>
            </Grid>
        </Grid>
        <Grid container spacing={2} sx={{ paddingTop:'100px', justifyContent: 'center', alignItems: 'center' }}>
            <Grid size={6} sx={{ display: 'flex', justifyContent: 'center' }}>
                <Card sx={{ maxWidth: 560, opacity:0.9  }}  > 
                    <CardActionArea >
                        <CardMedia
                        component="img"
                        height="200"
                        image={aeratorpic}
                        alt="green iguana"
                        />
                        <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            养殖池塘增氧机1
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary'}}>
                            {aeratortext}
                        </Typography>
                        </CardContent>
                    </CardActionArea>
                    <CardActions>
                        <Button size="small" onClick={startaerator}>开启</Button>
                        <Button size="small" onClick={closeaerator}>关闭</Button>
                    </CardActions>
                </Card>
            </Grid>
        </Grid>
    </Box>
    </>
    
  );
}