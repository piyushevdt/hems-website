import React from "react";
import OurVisionImg from "../../../assets/images/our-vision.jpg";
import { motion } from "framer-motion";
import { Box, Typography, Container } from "@mui/material";
import { useTheme } from "@mui/material/styles"; // Import useTheme to access theme colors

const FadeUp = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay },
});

const OurVision = () => {
  const theme = useTheme(); // Access the theme

  return (
    <Container maxWidth="lg">
      <section>
        <Box
          sx={{
            py: 4,
            display: "flex",
            flexDirection: { xs: "column", md: "row-reverse" }, // Change direction based on screen size
            alignItems: "center",
            gap: 4, // Adjust gap between image and text
          }}
        >
          {/* Banner Image */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center", // Center align the image
              alignItems: "center",
            }}
          >
            <motion.img
              initial={{ opacity: 0, y: 50, scale:0 }} // Change x direction for animation
              whileInView={{ opacity: 1, y: 0, scale:1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              src={OurVisionImg}
              alt="Our Vision"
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
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: {xs:"center", md:"start"},
              textAlign: { xs: "center", md: "left" },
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
                    color: theme.palette.text.primary,
                    textAlign:"center"
                  }}
                >
                  Our Vision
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
                  color: theme.palette.text.secondary,
                  fontSize: "1rem",
                  lineHeight: 1.5,
                  textAlign:{xs:"center", md:"justify"}
                }}
              >
               <strong>Hems Corporation Services India Limited</strong> vision is to be the preferred partner for our
                customers and a source of pride for our employees. We aim to
                achieve this by consistently delivering precise performance,
                upholding high standards of workmanship, providing reliable
                products, fostering innovation, ensuring prompt delivery,
                maintaining competitive pricing, and ensuring complete client
                satisfaction.
              </Typography>
            </motion.div>
          </Box>
        </Box>
      </section>
    </Container>
  );
};

export default OurVision;
