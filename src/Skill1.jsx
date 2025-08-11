import * as React from 'react';
import { LineChart } from '@mui/x-charts/LineChart';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useState, useEffect } from 'react'
import axios from 'axios';
import { serverURL } from './Config';
import NavBar from './NavBar';
const margin = { right: 24 };

// serverURL 为陈军IP地址加端口号，例如 http://192.168.0.33:3000

const soilDataRoute = "/sensor/soildata";
const baseURL = serverURL + soilDataRoute;

export default function SimpleLineChart() {
    const [wendudata, setWendudata] = useState([]);
    const [wendutime, setWendutime] = useState([]);
    const [wendudate, setWendudate] = useState([]);
    const [shidudata, setShidudata] = useState([]);
    const [shidutime, setShidutime] = useState([]);
    const [shidudate, setShidudate] = useState([]);
    const [dandata, setDandata] = useState([]);
    const [dantime, setDantime] = useState([]);
    const [dandate, setDandate] = useState([]);
    const [lindata, setLindata] = useState([]);
    const [lintime, setLintime] = useState([]);
    const [lindate, setLindate] = useState([]);
    const [jiadata, setJiadata] = useState([]);
    const [jiatime, setJiatime] = useState([]);
    const [jiadate, setJiadate] = useState([]);
      useEffect(() => {
        const intervalId = setInterval(() => {
            axios.get(baseURL).then((response) => {
                setWendudata(response?.data?.wendudata);
                setWendutime(response?.data?.wendutime);
                setWendudate(response?.data?.wendudate);
                setShidudata(response?.data?.shidudata);
                setShidutime(response?.data?.shidutime);
                setShidudate(response?.data?.shidudate);
                setDandata(response?.data?.dandata);
                setDantime(response?.data?.dantime);
                setDandate(response?.data?.dandate);
                setLindata(response?.data?.lindata);
                setLintime(response?.data?.lintime);
                setLindate(response?.data?.lindate);
                setJiadata(response?.data?.jiadata);
                setJiatime(response?.data?.jiatime);
                setJiadate(response?.data?.jiadate);
            });
        }, 5000); // Poll every 5 seconds

        return () => clearInterval(intervalId);
        
    }, [wendutime[0]]);
  return (
    <Box>
        <NavBar />
        <br />
        <Typography variant="h4" component="div" >
            土壤温度变化趋势
        </Typography>
        <Typography variant="body1" sx={{ textAlign: 'left' }}>
            该图表展示了土壤温度在不同时间点的变化情况，数据来源于实际测量。
        </Typography>
        
        <br />  
        <Typography variant="body1" sx={{ textAlign: 'left' }}>
            {wendudate[0]}
        </Typography>
        <LineChart
            height={300}
            series={[
                { data: wendudata, label: '土壤温度' , color: '#FF5252' ,showMark:false}
            ]}
            xAxis={[{ scaleType: 'point', data: wendutime }]}
            yAxis={[{ width: 50 }]}
            width={600}
            margin={margin}
        />
        <Typography variant="h4" component="div" >
            土壤湿度变化趋势
        </Typography>
        <Typography variant="body1" sx={{ textAlign: 'left' }}>
            该图表展示了土壤温度在不同时间点的变化情况，数据来源于实际测量。
        </Typography>
        <br />  
        <Typography variant="body1" sx={{ textAlign: 'left' }}>
            {shidudate[0]}
        </Typography>
        <LineChart
            height={300}
            series={[
                { data: shidudata, label: '土壤湿度', color: '#42A5F5' ,showMark:false}
            ]}
            xAxis={[{ scaleType: 'point', data: shidutime }]}
            yAxis={[{ width: 50 }]}
            width={600}
            margin={margin}
        />
        <Typography variant="h4" component="div" >
            土壤含氮量变化趋势
        </Typography>
        <Typography variant="body1" sx={{ textAlign: 'left' }}>
            该图表展示了土壤温度在不同时间点的变化情况，数据来源于实际测量。
        </Typography>
        <br />  
        <Typography variant="body1" sx={{ textAlign: 'left' }}>
            {dandate[0]}
        </Typography>
        <LineChart
            height={300}
            series={[
                { data: dandata, label: '土壤含氮量', color: '#66BB6A' ,showMark:false}
            ]}
            xAxis={[{ scaleType: 'point', data: dantime }]}
            yAxis={[{ width: 50 }]}
            width={600}
            margin={margin}
        />
        <Typography variant="h4" component="div" >
            土壤含磷量变化趋势
        </Typography>
        <Typography variant="body1" sx={{ textAlign: 'left' }}>
            该图表展示了土壤温度在不同时间点的变化情况，数据来源于实际测量。
        </Typography>
        <br />  
        <Typography variant="body1" sx={{ textAlign: 'left' }}>
            {lindate[0]}
        </Typography>
        <LineChart
            height={300}
            series={[
                { data: lindata, label: '土壤含磷量', color: '#AB47BC',showMark:false}
            ]}
            xAxis={[{ scaleType: 'point', data: lintime }]}
            yAxis={[{ width: 50 }]}
            width={600}
            margin={margin}
        />
        <Typography variant="h4" component="div" >
            土壤含钾量变化趋势
        </Typography>
        <Typography variant="body1" sx={{ textAlign: 'left' }}>
            该图表展示了土壤温度在不同时间点的变化情况，数据来源于实际测量。
        </Typography>
        <br />  
        <Typography variant="body1" sx={{ textAlign: 'left' }}>
            {jiadate[0]}
        </Typography>
        <LineChart
            height={300}
            series={[
                { data: jiadata, label: '土壤含钾量', color: '#FFA726' ,showMark:false}
            ]}
            xAxis={[{ scaleType: 'point', data: jiatime }]}
            yAxis={[{ width: 50 }]}
            width={600}

            margin={margin}
        />
    </Box>
    
  );
}