import React from "react";
import DownloadIcon from '@mui/icons-material/Download';
import HeroPng from "../../../assets/images/HeroImg1.png";
import BackgroundPng from "../../../assets/images/Background.jpg"; 
import { motion } from "framer-motion";
import { Box, Button, Container, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles"; 
import { saveAs } from 'file-saver'; 
import Brochure from "../../../assets/pdf/Brochure.pdf"

const FadeUp = (delay) => {
  return {
    initial: {
      opacity: 0,
      y: 50,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        duration: 0.5,
        delay: delay,
        ease: "easeInOut",
      },
    },
  };
};

const handleDownload = () => {
  const pdfUrl = Brochure; // Use the imported Brochure directly
  const pdfName = 'Brochure.pdf';

  saveAs(pdfUrl, pdfName); // Trigger the download
};

const Hero = () => {
  const theme = useTheme(); // Access the theme

  return (
    <Box
      sx={{
        overflow: "hidden",
        position: "relative",
        backgroundColor: theme.palette.background.default, // Use theme background color
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "450px",
        mt: 14,
        backgroundImage: `url(${BackgroundPng})`, // Add the background image
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
          alignItems: "center",
          textAlign: { xs: "center", md: "left" },
          px: { xs: 2, md: 4 },
          gap: 3,
        }}
      >
        {/* Brand Info */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            py: { xs: 10, md: 5 },
            position: "relative",
            zIndex: 20,
          }}
        >
          <motion.div
            variants={FadeUp(0.6)}
            initial="initial"
            animate="animate"
          >
            <Typography
              variant="h3"
              component="h3"
              sx={{
                fontSize: { xs: "24px",sm:"36px", md: "48px" },
                fontWeight: "bold",
                lineHeight: 1.2,
                color: theme.palette.text.primary, // Use theme text color
                mb: 3,
              }}
            >
             Hems Corporation Services India Limited: Empowering Industries Through Excellence
            </Typography>
            <Typography
              variant="body2"
              component="p"
              sx={{
                fontSize: { xs: "sm", md: "lg" },
                fontWeight: "normal",
                color: theme.palette.text.secondary, // Use theme text color
                lineHeight: 1.6,
                mb: 4,
                textAlign: "justify",
              }}
            >
              With over 24 years of unparalleled experience, <strong>Hems Corporation Services India Limited </strong> 
               stands as a leader in handling, operation, and maintenance of
              critical industrial plants, including power, cement, and steel
              manufacturing units. Our expertise extends to mining operations,
              public area management, and comprehensive project services. For 16
              years, we have been the trusted partner for coal, iron, and ash
              handling, and we've established a reputation for excellence in
              overhauling, construction, fabrication, and commissioning. Our
              commitment to quality is evident in our role as a key supplier of
              indigenous spare parts, ensuring reliability and performance
              parallel to OEM standards. Serving a diverse range of sectors
              across India, we boast a workforce of over 6223 dedicated
              professionals ready to meet any challenge.
            </Typography>
          </motion.div>
          <motion.div
            variants={FadeUp(0.8)}
            initial="initial"
            animate="animate"
            sx={{
              display: "flex",
              justifyContent: "center",
              mt: 3,
            }}
          >
            <Button
              variant="contained"
              endIcon={<DownloadIcon />}
              onClick={handleDownload}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                backgroundColor: theme.palette.primary.main, // Use theme primary color
                color: theme.palette.common.white, // Use white color for text
                "&:hover": {
                  backgroundColor: theme.palette.primary.dark, // Darker blue for hover effect
                },
                py: 1.5,
                px: 3,
              }}
            >
              <Typography sx={{fontSize:'10px'}}>Download Brochure</Typography>
            </Button>
          </motion.div>
        </Box>
        {/* Hero Image */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            zIndex: 10,
          }}
        >
          <motion.img
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeInOut" }}
            src={HeroPng}
            alt="Hero"
            style={{
              width: "100%",
              maxWidth: "550px",
              position: "relative",
            }}
          />
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
