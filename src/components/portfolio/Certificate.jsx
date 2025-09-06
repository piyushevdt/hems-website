import React, { useState, useEffect } from "react";
import { useTheme } from "@mui/material/styles";
import { Box, Typography, IconButton, Button } from "@mui/material";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import certificate1 from "../../assets/images/portfolio-images/TURNOVER CERTIFICATE.jpg";
import certificate2 from "../../assets/images/portfolio-images/TURNOVER.jpg";
import certificate3 from "../../assets/images/portfolio-images/WorkingCapital.png";
import certificate4 from "../../assets/images/portfolio-images/ELECTRICAL LICENSE.jpg";
import certificate5 from "../../assets/images/portfolio-images/certificate5.jpg";
import certificate6 from "../../assets/images/portfolio-images/certificate6.jpg";
import certificate7 from "../../assets/images/portfolio-images/certificate7.jpg";
import certificate8 from "../../assets/images/portfolio-images/certificate8.jpg";
import certificate9 from "../../assets/images/portfolio-images/certificate9.jpg";
import certificate10 from "../../assets/images/portfolio-images/certificate10.jpg";
import certificate11 from "../../assets/images/portfolio-images/certificate11.jpg";
import certificate12 from "../../assets/images/portfolio-images/certificate12.jpg";
import certificate13 from "../../assets/images/portfolio-images/certificate13.jpg";
import certificate14 from "../../assets/images/portfolio-images/certificate14.jpg";
import certificate15 from "../../assets/images/portfolio-images/certificate15.jpg";
// import certificate16 from "../../assets/images/portfolio-images/certificate16.jpg";
import certificate17 from "../../assets/images/portfolio-images/certificate17.jpg";
import certificate18 from "../../assets/images/portfolio-images/certificate18.jpg";
import certificate19 from "../../assets/images/portfolio-images/certificate19.jpg";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link as RouterLink } from "react-router-dom";

const images = [
  certificate1,
  certificate2,
  // certificate3,
  // certificate4,
  // certificate5,
  // certificate6,
  // certificate7,
  // certificate8,
  // certificate9,
  // certificate10,
  certificate11,
  certificate12,
  certificate13,
  certificate14,
  certificate15,
  // certificate16,
  certificate17,
  certificate18,
  certificate19,
];

const Gallery = () => {
  const theme = useTheme();

  const [currentIndex, setCurrentIndex] = useState(1);

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    setCurrentIndex(1);
  }, []);

  const getTransformStyle = (index) => {
    const offset = index - currentIndex;
    const absOffset = Math.abs(offset);

    const scale = absOffset === 0 ? 1 : 0.8;
    const translateX = offset * 400; // Increase spacing for better 3D effect
    const zIndex = 1000 - absOffset;

    if (absOffset > 1) {
      return { display: "none" };
    }

    return {
      transform: `translateX(${translateX}px) scale(${scale})`,
      zIndex: zIndex,
      opacity: 1,
    };
  };

  return (
    <Box
      sx={{
        width: "100%",
        padding: { xs: 2, sm: 4 },
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Typography
        variant="h3"
        sx={{
          textAlign: "center",
          color: "text.primary",
          fontWeight: "bold",
          fontSize: { xs: "1.5rem", sm: "2rem" },
        }}
      >
        Recognitions and Credential
      </Typography>
      <Box
        sx={{
          perspective: "1000px",
          position: "relative",
          width: "100%",
          height: { xs: "300px", sm: "600px" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          marginBottom: 6,
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            transition: "transform 1s",
            transformStyle: "preserve-3d",
          }}
        >
          {images.map((image, index) => {
            const offset = index - currentIndex;
            const absOffset = Math.abs(offset);

            return (
              <Box
                key={index}
                sx={{
                  position: "absolute",
                  width:
                    absOffset === 0
                      ? { xs: "250px", sm: "350px" }
                      : { xs: "200px", sm: "250px" },
                  height:
                    absOffset === 0
                      ? { xs: "300px", sm: "450px" }
                      : { xs: "250px", sm: "350px" },
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  borderRadius: "10px",
                  // boxShadow: "0 10px 20px rgba(0, 0, 0, 0.3)",
                  backgroundImage: `url(${image})`,
                  transition: "transform 1s, opacity 1s, width 1s, height 1s",
                  cursor: "pointer",
                  "&:hover": {
                    transform: absOffset === 0 ? "scale(1.05)" : undefined,
                  },
                  ...getTransformStyle(index),
                }}
              ></Box>
            );
          })}
        </Box>
        <IconButton
          onClick={prevImage}
          sx={{
            position: "absolute",
            top: "50%",
            transform: "translateY(-50%)",
            backgroundColor: "rgba(255, 255, 255, 0.7)",
            zIndex: 10,
            padding: 1,
            left: { xs: "5%", sm: "2%" },
            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 0.9)",
            },
            fontSize: { xs: 30, sm: 40 },
          }}
        >
          <ArrowBackIosIcon />
        </IconButton>
        <IconButton
          onClick={nextImage}
          sx={{
            position: "absolute",
            top: "50%",
            transform: "translateY(-50%)",
            backgroundColor: "rgba(255, 255, 255, 0.7)",
            zIndex: 10,
            padding: 1,
            right: { xs: "5%", sm: "2%" },
            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 0.9)",
            },
            fontSize: { xs: 30, sm: 40 },
          }}
        >
          <ArrowForwardIosIcon />
        </IconButton>
      </Box>
       <Button
        variant="contained"
        component={RouterLink}
        to="/portfolio/allcertificates"
        endIcon={<ArrowForwardIcon />}
        sx={{
          gap: 1,
          width: "130px",
          backgroundColor: theme.palette.primary.main, // Use theme primary color
          color: theme.palette.common.white, // Use white color for text
          "&:hover": {
            backgroundColor: theme.palette.primary.dark,
          },
        }}
      >
        See All
      </Button> 
    </Box>
  );
};

export default Gallery;