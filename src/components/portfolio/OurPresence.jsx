import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { useTheme } from "@emotion/react";
import mapImage from "../../assets/images/portfolio-images/our-presence.png"; // Update with the path to your map image

const OurPresence = () => {
  const theme = useTheme();

  return (
    <Container
      sx={{
        padding: { xs: 2, sm: 4 },
        backgroundColor: theme.palette.background.paper,
      }}
    >
      <Typography
        variant="h3"
        sx={{
          textAlign: "center",
          color: theme.palette.text.primary,
          fontWeight: "bold",
          mb: 4,
          fontSize: { xs: "1.5rem", sm: "2rem" },
        }}
      >
        Our Presence
      </Typography>
      <Typography
        variant="body1"
        sx={{
          textAlign: "center",
          color: theme.palette.text.secondary,
          mb: 4,
          fontSize: { xs: "1rem", sm: "1.25rem" },
        }}
      >
        With a widespread presence across India, <strong>Hems Corporation Services India Limited</strong> is
        well-equipped to handle various industrial services across multiple
        states.
      </Typography>
      <Box
        sx={{
          width: "100%",
          height: { xs: "180px", sm: "400px",md:'600px',lg:'600px' },
          backgroundImage: `url(${mapImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "8px",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
          marginBottom: 6,
        }}
      />
    </Container>
  );
};

export default OurPresence;
