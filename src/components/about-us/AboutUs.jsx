import React, { useEffect } from "react";
import { Box, Typography, Container } from "@mui/material";
import { motion } from "framer-motion";
import aboutUsBgImg from "../../assets/images/about-us-img/about-us-img.jpg";
import WhatMakesUsUnique from "./WhatMakesUsUnique";
import OurTeam from "./OurTeam";

const AboutUsHeroSection = () => {
  useEffect(() => {
    document.title = "Hems Corporation Services India Limited | Who We Are";
  }, []);

  return (
    <>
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
            backgroundImage: `url(${aboutUsBgImg})`,
            backgroundSize: "cover",
            height: { xs: "auto", md: "600px" },
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            display: "flex",
            alignItems: "center",
            py: { xs: 2, md: 4 },
            my: 12,
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundColor: "rgba(0, 0, 0, 0.6)",
              backdropFilter: "blur(2px)",
              zIndex: 0,
            }}
          />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
            <Box sx={{ py: 4, px: 2, color: "#fff", textAlign: "center" }}>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Typography
                  variant="h2"
                  component="h1"
                  sx={{
                    fontSize: {
                      xs: "1.5rem",
                      sm: "2rem",
                      md: "2.5rem",
                      lg: "3rem",
                    },
                    fontWeight: "bold",
                    marginBottom: { xs: 1, sm: 2 },
                  }}
                >
                  Driving Industrial Excellence: Our Story and Commitment
                </Typography>
              </motion.div>
              <motion.Box
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Typography
                  variant="h5"
                  component="p"
                  sx={{
                    fontSize: {
                      xs: "0.875rem",
                      sm: "1rem",
                      md: "1.125rem",
                      lg: "1.25rem",
                    },
                    marginBottom: { xs: 2, sm: 3 },
                    lineHeight: 1.6,
                    textAlign: "justify",
                    hyphens: "auto",
                  }}
                >
                  <strong >Hems Corporation Services India Limited</strong> stands as
                  a premier service provider with extensive expertise in the
                  handling, operation, and maintenance of industrial plants,
                  including those in power, cement, and steel manufacturing
                  sectors. Over the past 24 years, we have garnered a solid
                  reputation for excellence in the unloading, loading,
                  transportation, and handling of coal, iron, ash, ores, and
                  other critical materials. Our services encompass a wide range
                  of activities including overhauling, construction,
                  fabrication, erection, and commissioning of complex projects.{" "}
                  <strong >Hems Corporation Services India Limited</strong> is also a renowned supplier of indigenous spare
                  parts for plant machinery and equipment, matching the
                  standards of Original Equipment Manufacturers (OEM) to ensure
                  the highest quality and reliability. With a trusted presence
                  throughout India, including states such as Chhattisgarh,
                  Madhya Pradesh, Jharkhand, Orissa, Delhi, Uttar Pradesh,
                  Punjab, Maharashtra, Telangana, Karnataka, West Bengal, and
                  Bihar, <strong >Hems Corporation Services India Limited</strong> has proven
                  itself as a dependable partner with a dedicated team of over
                  4,828 skilled personnel capable of rapid deployment to meet
                  our clients' needs promptly and effectively.
                </Typography>
              </motion.Box>
            </Box>
          </Container>
        </Box>
      </motion.div>
      <Container>
        {/* What Makes Us Unique Section */}
        <Box sx={{ my: 4 }}>
          <WhatMakesUsUnique />
        </Box>

        {/* Our Team Section */}
        <Box sx={{ my: 4 }}>
          <OurTeam />
        </Box>

        {/* Achievements Section */}
        {/* <Box sx={{ my: 4 }}>
          <Achievements />
        </Box> */}
      </Container>
    </>
  );
};

export default AboutUsHeroSection;
