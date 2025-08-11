import * as React from 'react';
import { useState, useEffect } from 'react'
import axios from 'axios';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Pic1 from '../public/1.png';

import NavBar from './NavBar';
// serverURL 为陈军IP地址加端口号
import { AIServerURL } from './Config';

const AILink = AIServerURL + "/?model=qwen2.5vl%3A7b";


export default function Shibie() {
  return (
    <>
    <NavBar />
    <Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', }}>
            <iframe  width={1860} height={920}  src={AILink}></iframe>
        </Box>
    </Box>
    </>
  );
}