import React from "react";
import { Box, Typography, Container } from "@mui/material";
import { motion } from "framer-motion";
import portfolioBgImg from "../../assets/images/portfolio-images/background.jpg";

const PortfolioHeroSection = () => {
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
          backgroundImage: `url(${portfolioBgImg})`,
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
          <Box sx={{ py: { xs: 2, md: 4 }, px: { xs: 1, sm: 2 }, color: "#fff", textAlign: "center" }}>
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
                }}
              >
                Showcasing Milestones: Our Achievements and Innovations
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
                Discover the milestones and visual highlights of HEMS
                Corporation’s journey. Our portfolio showcases our commitment to
                excellence and innovation in handling, operation, and
                maintenance of industrial plants. Featuring images and stories
                from various projects, including power plants, cement
                manufacturing units, steel plants, and public areas like
                hospitals and fire stations, our gallery demonstrates our
                expertise in managing complex operations, from unloading and
                transporting raw materials to fabricating and commissioning new
                facilities. <strong>Hems Corporation Services India Limited</strong> achievements are a testament to
                our dedication and the trust our clients place in us. With a
                strong presence across multiple states in India and a workforce
                of over 4,828 skilled personnel, we continue to set new
                standards in industrial services, delivering unparalleled
                service and innovation in every project.
              </Typography>
            </motion.div>
          </Box>
        </Container>
      </Box>
    </motion.div>
  );
};

export default PortfolioHeroSection;
