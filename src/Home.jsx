import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActionArea from '@mui/material/CardActionArea';
import { useNavigate } from 'react-router-dom';
import Grid from '@mui/material/Grid';
import jiancePic from '../public/jiance.png';
import kongzhiPic from '../public/kongzhi.png';
import suyuanPic from '../public/suyuan.png';
import wendaPic from '../public/wenda.png';
import shibiePic from '../public/shibie.png';
import shangwuPic from '../public/shangwu.png';
import NavBar from './NavBar';
export default function Home() {
    const navigate = useNavigate();
    const jiance = () => {
        // Handle the click event for "智慧监测"
        console.log("智慧监测 clicked");
        navigate('/skill1');
    }
        const kongzhi = () => {
        // Handle the click event for "智慧控制"
        console.log("智慧控制 clicked");
        navigate('/skill2');
    }
    const suyuan = () => {
        // Handle the click event for "智慧溯源"
        console.log("智慧溯源 clicked");
        navigate('/skill3');
    }
    const wenda = () => {
        // Handle the click event for "智慧问答"
        console.log("智慧问答 clicked");
        navigate('/skill4');
    }
    const shibie = () => {
        // Handle the click event for "智慧识别"
        console.log("智慧识别 clicked");
        navigate('/skill5');
    }
    const shangwu = () => {
        // Handle the click event for "电子商务"
        console.log("电子商务 clicked");
        navigate('/skill6');
    }
    return (
        <Box>
            <NavBar />
            
            <Box sx={{backgroundImage: "url('../public/homebg.png')", height: '100vh', backgroundSize: 'cover'}}>
                <Grid container spacing={2} sx={{ paddingTop:'100px', justifyContent: 'center', alignItems: 'center' }}>
                    <Grid size={4} sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Card sx={{ maxWidth: 320, opacity:0.9  }} onClick={jiance} > 
                            <CardActionArea >
                                <CardMedia
                                component="img"
                                height="140"
                                image={jiancePic}
                                alt="green iguana"
                                />
                                <CardContent>
                                <Typography gutterBottom variant="h5" component="div">
                                    智慧监测
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary'}}>
                                    实时监测土壤，水质，空气等环境数据，确保种植和养殖环境的健康和安全。
                                </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    </Grid>
                    <Grid size={4} sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Card sx={{ maxWidth: 320, opacity:0.9  }} onClick={kongzhi} > 
                            <CardActionArea >
                                <CardMedia
                                component="img"
                                height="140"
                                image={kongzhiPic}
                                alt="green iguana"
                                />
                                <CardContent>
                                <Typography gutterBottom variant="h5" component="div">
                                    智慧控制
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary'}}>
                                    实时监测土壤，水质，空气等环境数据，确保种植和养殖环境的健康和安全。
                                </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    </Grid>
                    <Grid size={4} sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Card sx={{ maxWidth: 320, opacity:0.9  }} onClick={suyuan} > 
                            <CardActionArea >
                                <CardMedia
                                component="img"
                                height="140"
                                image={suyuanPic}
                                alt="green iguana"
                                />
                                <CardContent>
                                <Typography gutterBottom variant="h5" component="div">
                                    智慧溯源
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary'}}>
                                    全程跟踪农渔产品每一个环节，确保产品的质量和安全。
                                </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    </Grid>
                    
                </Grid>
                <Grid container spacing={2} sx={{ paddingTop:'100px', justifyContent: 'center', alignItems: 'center' }}>
                    <Grid size={4} sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Card sx={{ maxWidth: 320, opacity:0.9  }} onClick={wenda} > 
                            <CardActionArea >
                                <CardMedia
                                component="img"
                                height="140"
                                image={wendaPic}
                                alt="green iguana"
                                />
                                <CardContent>
                                <Typography gutterBottom variant="h5" component="div">
                                    智慧问答
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary'}}>
                                    实时监测土壤，水质，空气等环境数据，确保种植和养殖环境的健康和安全。
                                </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    </Grid>
                    <Grid size={4} sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Card sx={{ maxWidth: 320, opacity:0.9  }} onClick={shibie} > 
                            <CardActionArea >
                                <CardMedia
                                component="img"
                                height="140"
                                image={shibiePic}
                                alt="green iguana"
                                />
                                <CardContent>
                                <Typography gutterBottom variant="h5" component="div">
                                    智慧识别
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary'}}>
                                    通过上传图片，视频，智能识别内容，提供精准的识别结果。
                                </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    </Grid>
                    
                    <Grid size={4} sx={{ display: 'flex', justifyContent: 'center' }}>
                        <Card sx={{ maxWidth: 320, opacity:0.9  }} onClick={shangwu} > 
                            <CardActionArea >
                                <CardMedia
                                component="img"
                                height="140"
                                image={shangwuPic}
                                alt="green iguana"
                                />
                                <CardContent>
                                <Typography gutterBottom variant="h5" component="div">
                                    电子商务
                                </Typography>
                                <Typography variant="body2" sx={{ color: 'text.secondary'}}>
                                    提供便捷的在线交易平台，连接农渔产品生产者和消费者。
                                </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>
                    </Grid>
                </Grid>
            </Box>
        </Box>
        
        
    );
}