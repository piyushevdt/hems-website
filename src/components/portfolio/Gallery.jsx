import React, { useState, useEffect } from "react";
import { useTheme } from "@mui/material/styles";
import { Box, Typography, IconButton, Button } from "@mui/material";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import img1 from "../../assets/images/portfolio-images/img1.jpeg";
import img2 from "../../assets/images/portfolio-images/img2.jpg";
import img3 from "../../assets/images/portfolio-images/img3.jpeg";
import img4 from "../../assets/images/portfolio-images/img4.jpg";
import img5 from "../../assets/images/portfolio-images/img5.jpg";
import img6 from "../../assets/images/portfolio-images/img6.jpg";
import img7 from "../../assets/images/portfolio-images/img7.jpeg";
import img8 from "../../assets/images/portfolio-images/img8.jpeg";
import img9 from "../../assets/images/portfolio-images/img9.jpeg";
import img10 from "../../assets/images/portfolio-images/img10.jpeg";
import img11 from "../../assets/images/portfolio-images/img11.jpg";
import img12 from "../../assets/images/portfolio-images/img12.jpeg";
import img13 from "../../assets/images/portfolio-images/img13.jpeg";
import img14 from "../../assets/images/portfolio-images/img14.jpg";
import img15 from "../../assets/images/portfolio-images/img15.jpg";
import img16 from "../../assets/images/portfolio-images/img16.jpg";
import img17 from "../../assets/images/portfolio-images/img17.jpeg";
import img18 from "../../assets/images/portfolio-images/img18.jpeg";
import img20 from "../../assets/images/portfolio-images/img20.jpg";
import img21 from "../../assets/images/portfolio-images/img21.jpeg";
import img22 from "../../assets/images/portfolio-images/img22.jpg";
import img23 from "../../assets/images/portfolio-images/img23.jpg";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link as RouterLink } from "react-router-dom";

const images = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
  img11,
  img12,
  img13,
  img14,
  img15,
  img16,
  img17,
  img18,
  img20,
  img21,
  img22,
  img23,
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
        Achievements and Gallery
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
                  boxShadow: "0 10px 20px rgba(0, 0, 0, 0.3)",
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
        to="/portfolio/allimages"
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