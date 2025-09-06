import React from "react";
import OurMissionImg from "../../../assets/images/our-mission.jpg";
import { motion } from "framer-motion";
import { Box, Typography, Container } from "@mui/material";
import { useTheme } from "@mui/material/styles"; // Import useTheme to access theme colors

const FadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

const OurMission = () => {
  const theme = useTheme(); // Access the theme

  return (
    <Box sx={{ bgcolor:theme.palette.secondary.main}}>
      <Container maxWidth="lg">
      <section>
        <Box
          sx={{
            py: 4,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, // Adjust grid layout based on screen size
            alignItems: "center",
            gap:4
          }}
        >
          {/* Banner Image */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent:"center"
            }}
          >
            <motion.img
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              src={OurMissionImg}
              alt="Our Mission"
              style={{
                width: "100%",
                maxWidth: 400,
                objectFit: "cover",
                // boxShadow: `0 4px 8px ${theme.palette.grey[800]}`,
                borderRadius: 10,
              }}
            />
          </Box>
          {/* Banner Text */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: {xs:"center", lg:"start"},
              textAlign: { xs: "center", lg: "left" },
              pt:2,
              borderRadius: 2,
            }}
          >
            <Box>
              <motion.h1
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Typography
                  variant="h3"
                  component="h1"
                  sx={{
                    fontWeight: "bold",
                    lineHeight: 1.5,
                    color: theme.palette.text.white,
                    
                  }}
                >
                  Our Mission
                </Typography>
              </motion.h1>
            </Box>
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Typography
                variant="body1"
                sx={{
                  color: theme.palette.text.white,
                  fontSize: "1rem",
                  lineHeight: 1.5,
                  textAlign:{xs:"center", md:"justify"}
                }}
              >
                Our commitment is to deliver exceptional workmanship and
                customer service while upholding the highest standards of
                professionalism, honesty, and fairness in all our relationships.
                We strive to continually enhance our offerings with valuable and
                impactful products, services, and solutions, not only within our
                existing markets but also by exploring new areas that leverage
                our expertise and meet our customers' evolving needs.
              </Typography>
            </motion.div>
          </Box>
        </Box>
      </section>
    </Container>
    </Box>
  );
};

export default OurMission;
