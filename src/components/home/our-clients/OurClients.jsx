import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import Slider from "react-slick";
import { motion } from "framer-motion";
import { useTheme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

// Import client logos
import logo1 from "../../../assets/images/our-clients-img/adani-power.png";
import logo2 from "../../../assets/images/our-clients-img/BALCO.png";
import logo3 from "../../../assets/images/our-clients-img/BhusanPower.png";
import logo4 from "../../../assets/images/our-clients-img/Cgpcl.png";
import logo5 from "../../../assets/images/our-clients-img/dvc.png";
import logo6 from "../../../assets/images/our-clients-img/GAAR.webp";
import logo7 from "../../../assets/images/our-clients-img/Indian-Oil.png";
import logo8 from "../../../assets/images/our-clients-img/Indian-railway.png";
import logo9 from "../../../assets/images/our-clients-img/Jindal.png";
import logo10 from "../../../assets/images/our-clients-img/JSW.png";
import logo11 from "../../../assets/images/our-clients-img/lanco.png";
import logo12 from "../../../assets/images/our-clients-img/mcl.png";
import logo13 from "../../../assets/images/our-clients-img/Nalco.png";
import logo14 from "../../../assets/images/our-clients-img/NTPC.png";
import logo15 from "../../../assets/images/our-clients-img/Reliance-Power.png";
import logo16 from "../../../assets/images/our-clients-img/Sail.png";
import logo17 from "../../../assets/images/our-clients-img/SECL.png";
import logo18 from "../../../assets/images/our-clients-img/Steag.png";
import logo19 from "../../../assets/images/our-clients-img/Tata-Power.png";
import logo20 from "../../../assets/images/our-clients-img/UPL.png";
import logo21 from "../../../assets/images/our-clients-img/UPRVUNL.png";
import logo22 from "../../../assets/images/our-clients-img/Vedanta.png";
import logo23 from "../../../assets/images/our-clients-img/western-coal.webp";
import logo24 from "../../../assets/images/our-clients-img/logo24.png";
import logo25 from "../../../assets/images/our-clients-img/logo25.png";
import logo26 from "../../../assets/images/our-clients-img/logo26.png";
import logo27 from "../../../assets/images/our-clients-img/logo27.png";
import logo28 from "../../../assets/images/our-clients-img/logo28.jpg";
import logo29 from "../../../assets/images/our-clients-img/logo29.jpg";
import logo30 from "../../../assets/images/our-clients-img/logo30.jpg";

const logos = [
  logo1,
  logo2,
  logo3,
  logo4,
  logo5,
  logo6,
  logo7,
  logo8,
  logo9,
  logo10,
  logo11,
  logo12,
  logo13,
  logo14,
  logo15,
  logo16,
  logo17,
  logo18,
  logo19,
  logo20,
  logo21,
  logo22,
  logo23,
  logo24,
  logo25,
  logo26,
  logo27,
  logo28,
  logo29,
  logo30,
];

// Duplicate the logos array for seamless scrolling
const duplicatedLogos = [...logos, ...logos];

const sliderSettings = {
  infinite: true,
  slidesToShow: 4,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 0, // Set to 0 for continuous scroll
  speed: 3000, // Adjusted speed for faster scrolling
  cssEase: "linear",
  arrows: false,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 4,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
      },
    },
  ],
};

const OurClients = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg">
      <section>
        <Box sx={{ py: 4, textAlign: "center" }}>
          <Typography
            variant="h3"
            component="h2"
            sx={{
              fontWeight: "bold",
              mb: 4,
              color: theme.palette.text.primary,
            }}
          >
            Our Clients
          </Typography>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Slider {...sliderSettings}>
              {duplicatedLogos.map((logo, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    p: 2,
                  }}
                >
                  <img
                    src={logo}
                    alt={`Client Logo ${index + 1}`}
                    style={{
                      width: "100%",
                      maxWidth: 150,
                      height: 100, // Set a fixed height for the images
                      objectFit: "contain",
                    }}
                  />
                </Box>
              ))}
            </Slider>
          </motion.div>
          <Button
            variant="contained"
            color="primary"
            sx={{ mt: 4 }}
            onClick={() => navigate("/our-clients")}
          >
            View All Clients <ArrowForwardIcon sx={{ ml: 1 }} />
          </Button>
        </Box>
      </section>
    </Container>
  );
};

export default OurClients;
