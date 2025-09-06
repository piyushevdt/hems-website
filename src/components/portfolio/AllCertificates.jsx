import React, { useState } from "react";
import {
  Box,
  Container,
  Grid,
  Typography,
  Dialog,
  DialogContent,
} from "@mui/material";
import { motion } from "framer-motion";
import certificate1 from "../../assets/images/portfolio-images/TURNOVER CERTIFICATE.jpg";
import certificate2 from "../../assets/images/portfolio-images/TURNOVER.jpg";
import certificate11 from "../../assets/images/portfolio-images/certificate11.jpg";
import certificate12 from "../../assets/images/portfolio-images/certificate12.jpg";
import certificate13 from "../../assets/images/portfolio-images/certificate13.jpg";
import certificate14 from "../../assets/images/portfolio-images/certificate14.jpg";
import certificate15 from "../../assets/images/portfolio-images/certificate15.jpg";
import certificate17 from "../../assets/images/portfolio-images/certificate17.jpg";
import certificate18 from "../../assets/images/portfolio-images/certificate18.jpg";
import certificate19 from "../../assets/images/portfolio-images/certificate19.jpg";
import { useTheme } from "@mui/material/styles";

const images = [
  certificate1,
  certificate2,
  certificate11,
  certificate12,
  certificate13,
  certificate14,
  certificate15,
  certificate17,
  certificate18,
  certificate19,
];

const AllCertificates = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleClickOpen = (image) => {
    setSelectedImage(image);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedImage(null);
  };

  return (
    <Container sx={{ marginTop: "150px" }}>
      <Typography
        variant={{ xs: "h4", sm: "h3", md: "h2" }} // Responsive typography variant
        sx={{
          textAlign: "center",
          color: theme.palette.text.primary,
          fontSize: {
            xs: "2rem",
            sm: "2.5rem",
            md: "3rem",
          },
        }}
      >
        Certificate Gallery
      </Typography>
      <Grid container spacing={4} sx={{ marginTop: "50px" }}>
        {images.map((image, index) => (
          <Grid item md={4} sm={6} xs={6} key={index}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Box
                component="img"
                src={image}
                alt={`Image ${index + 1}`}
                onClick={() => handleClickOpen(image)}
                sx={{
                  width: "100%",
                  height: "auto",
                  aspectRatio: "auto 1 / 1",
                  objectFit: "contain",
                  borderRadius: 1,
                  boxShadow: 3,
                  transition: "box-shadow 0.3s ease-in-out",
                  "&:hover": {
                    boxShadow: 10,
                    cursor: "pointer",
                  },
                }}
              />
            </motion.div>
          </Grid>
        ))}
      </Grid>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            backgroundColor: "transparent",
            boxShadow: "none", 
          },
        }}
      >
        <DialogContent>
          <Box
            component="img"
            src={selectedImage}
            alt="Selected Image"
            sx={{
              width: "100%",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default AllCertificates;
