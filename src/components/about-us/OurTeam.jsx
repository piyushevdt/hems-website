import React from 'react';
import { Box, Typography, Grid, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';
import TeamImg1 from "../../assets/images/about-us-img/TeamImg1.jpg";
import TeamImg2 from "../../assets/images/about-us-img/TeamImg2.jpg";
import TeamImg3 from "../../assets/images/about-us-img/TeamImg3.jpg";
import TeamImg4 from "../../assets/images/about-us-img/TeamImg4.jpg";
import TeamImg5 from "../../assets/images/about-us-img/TeamImg5.jpg";
import TeamImg6 from "../../assets/images/about-us-img/TeamImg6.jpg";
import TeamImg7 from "../../assets/images/about-us-img/TeamImg7.jpg";
import TeamImg8 from "../../assets/images/about-us-img/TeamImg8.jpg";

const teamMembers = [
  { name: 'KASHINATH', position: 'FOUNDER', image: TeamImg1 },
  { name: 'CHITRAKET GUPTA', position: 'CEO', image: TeamImg2 },
  { name: 'HARIKET GUPTA', position: 'MANAGING DIRECTOR', image: TeamImg3 },
  { name: 'ANAND PRAKASH', position: 'DIRECTOR INTERNATIONAL BUSSINESS', image: TeamImg4 },
  { name: 'DIVYA PRAKASH', position: 'DIRECTOR O&M', image: TeamImg5 },
  { name: 'SHRUTI GUPTA', position: 'DIRECTOR FINANCE', image: TeamImg6 },
  { name: 'CHETAN GUPTA', position: 'DIRECTOR F&A', image: TeamImg7 },
  { name: 'DEVESH GUPTA', position: 'DIRECTOR ADMIN', image: TeamImg8 },
 
];

const OurTeam = () => {
  const theme = useTheme();

  return (
    <Box sx={{ my: 6, px: 2 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Typography
          variant="h4"
          component="h2"
          sx={{ fontWeight: 'bold', color: theme.palette.text.primary, textAlign: 'center' }}
          gutterBottom
        >
          Meet Our Team
        </Typography>
      </motion.div>
      <Grid container spacing={4}>
        {teamMembers.map((member, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Box sx={{ textAlign: 'center' }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Avatar
                  alt={member.name}
                  src={member.image}
                  sx={{
                    width: 180,
                    height: 180,
                    margin: 'auto',
                    borderRadius: '50%',
                    boxShadow: `0 4px 8px ${theme.palette.grey[600]}`,
                    mt:4
                  }}
                />
                <Typography
                  variant="h6"
                  component="h3"
                  sx={{ mt: 2, fontWeight: 'bold', color: theme.palette.text.primary }}
                >
                  {member.name}
                </Typography>
                <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
                  {member.position}
                </Typography>
              </motion.div>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default OurTeam;
