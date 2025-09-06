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
import { useTheme } from "@mui/material/styles";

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

const AllImages = () => {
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
    <Container sx={{ marginTop: "120px" }}>
      <Typography
        variant="h3"
        sx={{
          textAlign: "left",
          color: theme.palette.text.primary,
        }}
      >
        Image Showcase
      </Typography>
      <Grid
        container
        spacing={2}
        justifyContent="center"
        sx={{
          marginTop: "50px",
          display: "flex",
          flexWrap: "wrap",
        }}
      >
        {images.map((image, index) => (
          <Grid
            item
            md={4}
            sm={6}
            xs={6}
            key={index}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Box
                component="img"
                src={image}
                alt={`Image ${index + 1}`}
                onClick={() => handleClickOpen(image)} // Open dialog on click
                sx={{
                  width: "100%",
                  height: "auto",
                  maxWidth: "350px", // Increased size
                  maxHeight: "250px", // Increased size
                  objectFit: "cover",
                  borderRadius: 1,
                  boxShadow: 3,
                  transition: "box-shadow 0.3s ease-in-out",
                  "&:hover": {
                    boxShadow: 10,
                    cursor: "pointer", // Change cursor to pointer on hover
                  },
                }}
              />
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Dialog for showing the image */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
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

export default AllImages;
