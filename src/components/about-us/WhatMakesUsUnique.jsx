import React from "react";
import { Box, Typography, Grid, Container, Card, CardContent } from "@mui/material";
import { motion } from "framer-motion";
import Image1 from "../../assets/images/about-us-img/Image1.jpg";
import Image2 from "../../assets/images/about-us-img/Image2.jpg";
import Image3 from "../../assets/images/about-us-img/Image3.jpg";
import { useTheme } from "@mui/material/styles";

const uniqueAspects = [
  {
    title: "Leading Service Provider",
    description: (
      <>
        <strong>Hems Corporation Services India Limited</strong> is a leading
        service provider with expertise in handling, operation, and maintenance
        of plants, including power, cement, and steel manufacturing units, as
        well as auxiliaries, mines, and public areas like hospitals and fire
        stations.
      </>
    ),
    image: Image1,
  },
  {
    title: "Reputation for Excellence",
    description:
      "With over 16 years of experience in unloading, loading, transportation, and handling of coal, iron, ash, and ores, HEMS has established a solid reputation for excellence.",
    image: Image2,
  },
  {
    title: "Comprehensive Services",
    description:
      "HEMS undertakes overhauling, construction, fabrication, erection, and commissioning of projects and is known for its indigenous spare parts supply, maintaining a large stock of fast-moving spares for various plant machinery.",
    image: Image3,
  },
];

const WhatMakesUsUnique = () => {
  const theme = useTheme();

  return (
    <Box sx={{ py: 6, backgroundColor: theme.palette.background.default }}>
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          component="h2"
          fontWeight={600}
          sx={{
            mb: 4,
            textAlign: "center",
            color: theme.palette.text.primary,
            fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }, // Responsive font size
            lineHeight: { xs: 1.3, md: 1.5 }, // Responsive line height
          }}
        >
          What Makes Hems Corporation Services India Limited Unique
        </Typography>
        <Grid container spacing={4}>
          {uniqueAspects.map((service, index) => (
            <Grid item xs={12} md={4} key={index} sx={{ display: "flex" }}>
              <motion.div
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
                }} // Apply hover animation
                transition={{ type: "spring", stiffness: 300 }}
                style={{ display: "flex", flexGrow: 1 }}
              >
                <Card sx={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        mb: 2,
                      }}
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        style={{
                          width: "100%",
                          height: "200px", // Fixed height for images
                          objectFit: "cover", // Ensures images cover the area
                          borderRadius: theme.shape.borderRadius,
                        }}
                      />
                    </Box>
                    <Typography
                      variant="h6"
                      component="h3"
                      sx={{ mb: 2, color: theme.palette.text.primary, textAlign:{xs:"center", md:"left"} }}
                    >
                      {service.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ mb: 2, color: theme.palette.text.secondary, textAlign: {xs:"center", md:"justify"} }}
                    >
                      {service.description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default WhatMakesUsUnique;
