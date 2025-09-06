import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { motion } from 'framer-motion';

// Import client logos
import logo1 from '../../../assets/images/our-clients-img/adani-power.png';
import logo2 from '../../../assets/images/our-clients-img/BALCO.png';
import logo3 from '../../../assets/images/our-clients-img/BhusanPower.png';
import logo4 from '../../../assets/images/our-clients-img/Cgpcl.png';
import logo5 from '../../../assets/images/our-clients-img/dvc.png';
import logo6 from '../../../assets/images/our-clients-img/GAAR.webp';
import logo7 from '../../../assets/images/our-clients-img/Indian-Oil.png';
import logo8 from '../../../assets/images/our-clients-img/Indian-railway.png';
import logo9 from '../../../assets/images/our-clients-img/Jindal.png';
import logo10 from '../../../assets/images/our-clients-img/JSW.png';
import logo11 from '../../../assets/images/our-clients-img/lanco.png';
import logo12 from '../../../assets/images/our-clients-img/mcl.png';
import logo13 from '../../../assets/images/our-clients-img/Nalco.png';
import logo14 from '../../../assets/images/our-clients-img/NTPC.png';
import logo15 from '../../../assets/images/our-clients-img/Reliance-Power.png';
import logo16 from '../../../assets/images/our-clients-img/Sail.png';
import logo17 from '../../../assets/images/our-clients-img/SECL.png';
import logo18 from '../../../assets/images/our-clients-img/Steag.png';
import logo19 from '../../../assets/images/our-clients-img/Tata-Power.png';
import logo20 from '../../../assets/images/our-clients-img/UPL.png';
import logo21 from '../../../assets/images/our-clients-img/UPRVUNL.png';
import logo22 from '../../../assets/images/our-clients-img/Vedanta.png';
import logo23 from '../../../assets/images/our-clients-img/western-coal.webp';
import logo24 from '../../../assets/images/our-clients-img/logo24.png';
import logo25 from '../../../assets/images/our-clients-img/logo25.png';
import logo26 from '../../../assets/images/our-clients-img/logo26.png';
import logo27 from '../../../assets/images/our-clients-img/logo27.png';
import logo28 from "../../../assets/images/our-clients-img/logo28.jpg";
import logo29 from "../../../assets/images/our-clients-img/logo29.jpg";
import logo30 from "../../../assets/images/our-clients-img/logo30.jpg";

const logos = [
  logo1, logo2, logo3, logo4, logo5, logo6, logo7, logo8, logo9, logo10,
  logo11, logo12, logo13, logo14, logo15, logo16, logo17, logo18, logo19,
  logo20, logo21, logo22, logo23, logo24, logo25, logo26, logo27,logo28,
  logo29,logo30,
];

const OurClientsPage = () => {
  const theme = useTheme();

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4, textAlign: 'center', mt: 16 }}>
        <Typography
          variant="h3"
          component="h2"
          sx={{
            fontWeight: 'bold',
            mb: 4,
            color: theme.palette.text.primary,
          }}
        >
          Clients Who Trust Us
        </Typography>
        <Grid container spacing={4}>
          {logos.map((logo, index) => (
            <Grid item xs={6} sm={4} md={3} key={index}>
              <Box
                component={motion.div}
                whileInView={{ opacity: 1, scale: 1 }}
                initial={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  p: 2,
                }}
              >
                <img
                  src={logo}
                  alt={`Client Logo ${index + 1}`}
                  style={{
                    width: '100%',
                    maxWidth: 150,
                    height: 100,
                    objectFit: 'contain',
                  }}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default OurClientsPage;
