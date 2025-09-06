import React from "react";
import { Box, Typography, Container } from "@mui/material";
import { motion } from "framer-motion";
import bgImg from "../../assets/images/our-services-img/bgImg.jpg";

const HeroSection = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6 }}
    >
      <Box
        sx={{
          width: "100%",
          position: "relative",
          backgroundImage: `url(${bgImg})`,
          backgroundSize: "cover",
          height: { xs: "auto", md: "600px" },
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          alignItems: "center",
          py: { xs: 2, md: 4 }, // Adjust padding for smaller screens
          my: 12, // Adjust margin for smaller screens
        }}
      >
        {/* Overlay */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.6)", // Semi-transparent overlay
            backdropFilter: "blur(2px)", // Blurry effect
            zIndex: 0,
          }}
        />

        {/* Container for text and other components */}
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Box
            sx={{
              py: { xs: 2, md: 4 }, // Adjust padding for smaller screens
              px: { xs: 1, sm: 2 }, // Adjust padding for smaller screens
              color: "#fff", // White text color
              textAlign: "center",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  fontSize: { xs: "1.5rem", sm: "2rem", md: "3rem" },
                  fontWeight: "bold",
                  marginBottom: { xs: 1, md: 2 },
                  textAlign: "center",
                }}
              >
                Leading Industrial Services with Unmatched Expertise
              </Typography>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Typography
                variant="h5"
                component="p"
                sx={{
                  fontSize: { xs: "0.875rem", sm: "1rem", md: "1.25rem" },
                  marginBottom: { xs: 2, md: 3 },
                  lineHeight: 1.5,
                  textAlign: "justify",
                }}
              >
                <strong>Hems Corporation Services India Limited</strong> excels in providing a broad spectrum of industrial services, underpinned by over 24 years of expertise. Our comprehensive solutions encompass plant operations, maintenance, and material handling, ensuring seamless performance across diverse sectors. We manage critical infrastructure, including coal handling plants and heavy machinery, while also offering vital support services such as firefighting and paramedical staff. Committed to efficiency, safety, and reliability, <strong>Hems Corporation Services India Limited</strong> consistently delivers top-tier service and innovation, guaranteeing optimal operational success and client satisfaction. Trust us to meet your industrial needs with unparalleled proficiency and dedication.
              </Typography>
            </motion.div>
          </Box>
        </Container>
      </Box>
    </motion.div>
  );
};

export default HeroSection;
