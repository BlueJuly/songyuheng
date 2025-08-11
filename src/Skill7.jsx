import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import Box from '@mui/material/Box';
import TimelineConnector from '@mui/lab/TimelineConnector';
import Timeline from '@mui/lab/Timeline';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineItem, { timelineItemClasses } from '@mui/lab/TimelineItem';
import HomeIcon from '@mui/icons-material/Home';
import ContactPhoneIcon from '@mui/icons-material/ContactPhone';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Pic1 from '../public/1.png';
import Pic2 from '../public/2.png';
import Pic3 from '../public/3.png';
import Pic4 from '../public/4.png';
import Pic5 from '../public/5.png';
import Pic6 from '../public/6.png';
import Pic7 from '../public/7.png';
import Pic8 from '../public/8.png';
import Pic9 from '../public/9.png';
import Pic10 from '../public/10.png';


export default function MultiActionAreaCard() {
  return (
    <>
    
    <Box>
        <img src={Pic1} alt="SongyuHeng Logo" style={{ width: '100%', borderRadius:'15px' }} />
        <br />
        <br />
        <br />
        <Typography gutterBottom variant="h4" component="div">
            有机绿色养殖小龙虾5KG10斤真空礼盒装
        </Typography>
        <br />
        <Typography variant="body1" sx={{textAlign:"left"}} >
            <HomeIcon sx={{ verticalAlign: 'middle', color:"#4caf50" }} > </HomeIcon>
            生产地址：A市A县A村
        </Typography>
        <Typography variant="body1" sx={{textAlign:"left"}} >
            <ContactPhoneIcon sx={{ verticalAlign: 'middle', color:"#4caf50" }} > </ContactPhoneIcon>
            联系人：A养殖户 13912345678
        </Typography>
        <br />
        <Typography variant="body1" sx={{textAlign:"left"}} >
            产品批次：20250503112708
        </Typography>
        <Typography variant="body1" sx={{textAlign:"left"}}>
            品牌：A市A县A村绿色小龙虾
        </Typography>
        <Typography variant="body1" sx={{textAlign:"left"}}>
            净含量：5KG
        </Typography>
        <br />
        <Typography variant="body1" sx={{textAlign:"left"}}>
            产品简介： 鲜活美味，安心之选！ 我们的小龙虾精选优质水源养殖，个个鲜活饱满，壳红肉白，肉质Q弹紧实，鲜美回甘。从苗种培育、水质管控到科学投喂、生态养殖环境，每个关键环节均可精准追溯。严格的质量把控，确保安全无虞。全程透明，让您吃得明白，品得安心。这份自然的馈赠，邀您尽情品尝！
        </Typography>
        <br /><br />
        <Stack direction="row" spacing={2}>
            <Avatar alt="Remy Sharp" src={Pic5} sx={{height:50, width:50}}/>
            <Typography variant="h6" sx={{alignItems:"center", display:"flex"}} >
            空气温度：18
        </Typography>
        </Stack>
        <br />
        <Stack direction="row" spacing={2}>
            <Avatar alt="Remy Sharp" src={Pic6} sx={{height:50, width:50}}/>
            <Typography variant="h6" sx={{alignItems:"center", display:"flex"}} >
            土壤温度：18
        </Typography>
        </Stack>
        <br />
        <Stack direction="row" spacing={2}>
            <Avatar alt="Remy Sharp" src={Pic7} sx={{height:50, width:50}}/>
            <Typography variant="h6" sx={{alignItems:"center", display:"flex"}} >
            空气湿度：18
        </Typography>
        </Stack>
        <br />
        <Stack direction="row" spacing={2}>
            <Avatar alt="Remy Sharp" src={Pic8} sx={{height:50, width:50}}/>
            <Typography variant="h6" sx={{alignItems:"center", display:"flex"}} >
            土壤湿度：18
        </Typography>
        </Stack>
        <br />
        <Stack direction="row" spacing={2}>
            <Avatar alt="Remy Sharp" src={Pic9} sx={{height:50, width:50}}/>
            <Typography variant="h6" sx={{alignItems:"center", display:"flex"}} >
            土壤PH值：18
        </Typography>
        </Stack>
        <br />
        <Stack direction="row" spacing={2}>
            <Avatar alt="Remy Sharp" src={Pic10} sx={{height:50, width:50}}/>
            <Typography variant="h6" sx={{alignItems:"center", display:"flex"}} >
            光照强度：18
        </Typography>
        </Stack>
         
        <Timeline  sx={{
        [`& .${timelineItemClasses.root}:before`]: {
          flex: 0,
          padding: 0,
        },
      }}>
      <TimelineItem>
        <TimelineSeparator>
             <TimelineDot />
          <TimelineConnector sx={{ bgcolor: '#4caf50' }} />
        </TimelineSeparator>
        <TimelineContent>
            <Card >
      <CardActionArea>
        <CardMedia
          component="img"
          height="160"
          image={Pic4}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            五月-收获龙虾
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            地点：A市A县A村
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            操作人：养殖户A
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            时间：2025年5月5日 10:17:33
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button size="small" color="primary">
          Share
        </Button>
      </CardActions>
    </Card>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
             <TimelineDot />
          <TimelineConnector sx={{ bgcolor: '#4caf50' }} />
        </TimelineSeparator>
        <TimelineContent>
            <Card >
      <CardActionArea>
        <CardMedia
          component="img"
          height="160"
          image={Pic3}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            四月-快速成长
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            地点：A市A县A村
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            操作人：养殖户A
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            时间：2025年4月5日 9:27:33
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button size="small" color="primary">
          Share
        </Button>
      </CardActions>
    </Card>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineSeparator>
             <TimelineDot />
          <TimelineConnector sx={{ bgcolor: '#4caf50' }} />
        </TimelineSeparator>
        <TimelineContent>
            <Card >
      <CardActionArea>
        <CardMedia
          component="img"
          height="160"
          image={Pic2}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            三月-虾苗养殖
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            地点：A市A县A村
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            操作人：养殖户A
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            时间：2025年3月2日 14:18:33
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button size="small" color="primary">
          Share
        </Button>
      </CardActions>
    </Card>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
        
    

    </Box>
    </>
    
    
  );
}