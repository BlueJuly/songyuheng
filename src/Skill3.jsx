import * as React from 'react';
import { useState, useEffect } from 'react'
import axios from 'axios';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Pic1 from '../public/1.png';

import NavBar from './NavBar';
// serverURL 为陈军IP地址加端口号
import { serverURL } from './Config';

const qrcodeRoute = "/qrcode";
const api = serverURL + qrcodeRoute;
const url = "https://www.baidu.com";

export default function Suyuan() {
    const [qr, setqr] = useState('');
      useEffect(() => {
        // 从服务器获取二维码图片
        const getqr = async () => {
            const res = await axios.post(api, {url});
            setqr(res.data.qr);
        }
        // 运行获取二维码图片的函数
        getqr();
  }, []);
  return (
    <>
    <NavBar />
    <Box>
        <Typography gutterBottom variant="h4" component="div">
            小龙虾产品溯源二维码
        </Typography>
        <br />
        <img src={Pic1} style={{ width: '55%' }} />
        <img src={qr} style={{ width: '55%' }} />
    </Box>
    </>
    
  );
}