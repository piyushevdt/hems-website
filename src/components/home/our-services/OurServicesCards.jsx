// import React from "react";
// import {
//   Box,
//   Container,
//   Typography,
//   Card,
//   CardContent,
//   Button,
//   Grid,
// } from "@mui/material";
// import { Link } from "react-router-dom";
// import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
// import { useTheme } from "@mui/material/styles";
// import { motion } from "framer-motion"; // Import Framer Motion
// import img1 from "../../../assets/images/our-services-img/image1.jpg";
// import img2 from "../../../assets/images/our-services-img/image2.jpg";
// import img3 from "../../../assets/images/our-services-img/image3.jpg";

// const services = [
//   {
//     title: "Operation, Maintenance & Housekeeping of Coal Handling Plant",
//     description:
//       "Expert management and upkeep of coal handling plants, including operational oversight, maintenance, and meticulous housekeeping to ensure optimal efficiency and safety.",
//     image: img1,
//   },
//   {
//     title:
//       "Operation & Maintenance of Loco, Dozer, Loader, Excavator and other HEMM’s.",
//     description:
//       "Comprehensive operation and maintenance services for heavy earth-moving machinery (HEMM), including locos, dozers, loaders, and excavators, ensuring reliable performance and longevity.",
//     image: img2,
//   },
//   {
//     title:
//       "Operation & Maintenance of Hydra, Mobile Crane and Overhead EOT Cranes.",
//     description:
//       "Specialized operation and maintenance for Hydra cranes, mobile cranes, and overhead EOT cranes, focusing on precision, safety, and sustained operational excellence.",
//     image: img3,
//   },
// ];

// const OurServicesCards = () => {
//   const theme = useTheme();

//   return (
//     <Box sx={{ py: 6, backgroundColor: theme.palette.background.default }}>
//       <Container maxWidth="lg">
//         <Typography
//           variant="h3"
//           component="h2"
//           fontWeight={600}
//           sx={{ mb: 4, textAlign: "center", color: theme.palette.text.primary }}
//         >
//           Our Services
//         </Typography>
//         <Grid container spacing={4}>
//           {services.map((service, index) => (
//             <Grid item xs={12} md={4} key={index}>
//               <motion.div
//                 whileHover={{
//                   scale: 1.05,
//                   boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
//                 }} // Apply hover animation
//                 transition={{ type: "spring", stiffness: 300 }}
//               >
//                 <Card sx={{ height: "100%" }}>
//                   <CardContent>
//                     <Box
//                       sx={{
//                         display: "flex",
//                         flexDirection: "column",
//                         alignItems: "center",
//                         mb: 2,
//                       }}
//                     >
//                       <img
//                         src={service.image}
//                         alt={service.title}
//                         style={{
//                           width: "100%",
//                           height: "200px", // Fixed height for images
//                           objectFit: "cover", // Ensures images cover the area
//                           borderRadius: theme.shape.borderRadius,
//                         }}
//                       />
//                     </Box>
//                     <Typography
//                       variant="h6"
//                       component="h3"
//                       sx={{ mb: 2, color: theme.palette.text.primary }}
//                     >
//                       {service.title}
//                     </Typography>
//                     <Typography
//                       variant="body2"
//                       sx={{ mb: 2, color: theme.palette.text.secondary, textAlign:"justify" }}
//                     >
//                       {service.description}
//                     </Typography>
//                   </CardContent>
//                 </Card>
//               </motion.div>
//             </Grid>
//           ))}
//         </Grid>
//         <Box sx={{ textAlign: "center", mt: 4 }}>
//           <Link to="/services" style={{ textDecoration: "none" }}>
//             <Button
//               variant="contained"
//               endIcon={<ArrowForwardRoundedIcon />}
//               sx={{
//                 backgroundColor: theme.palette.primary.main,
//                 color: theme.palette.background.paper,
//                 "&:hover": {
//                   backgroundColor: theme.palette.primary.dark,
//                 },
//               }}
//             >
//               See All
//             </Button>
//           </Link>
//         </Box>
//       </Container>
//     </Box>
//   );
// };

// export default OurServicesCards;

import React from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
} from "@mui/material";
import { Link } from "react-router-dom";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useTheme } from "@mui/material/styles";
import { motion } from "framer-motion"; // Import Framer Motion
import img1 from "../../../assets/images/our-services-img/image1.jpg";
import img2 from "../../../assets/images/our-services-img/image2.jpg";
import img3 from "../../../assets/images/our-services-img/image3.jpg";

const services = [
  {
    title: "Operation, Maintenance & Housekeeping of Coal Handling Plant",
    description:
      "Expert management and upkeep of coal handling plants, including operational oversight, maintenance, and meticulous housekeeping to ensure optimal efficiency and safety.",
    image: img1,
  },
  {
    title:
      "Operation & Maintenance of Loco, Dozer, Loader, Excavator and other HEMM’s.",
    description:
      "Comprehensive operation and maintenance services for heavy earth-moving machinery (HEMM), including locos, dozers, loaders, and excavators, ensuring reliable performance and longevity.",
    image: img2,
  },
  {
    title:
      "Operation & Maintenance of Hydra, Mobile Crane and Overhead EOT Cranes.",
    description:
      "Specialized operation and maintenance for Hydra cranes, mobile cranes, and overhead EOT cranes, focusing on precision, safety, and sustained operational excellence.",
    image: img3,
  },
];

const OurServicesCards = () => {
  const theme = useTheme();

  return (
    <Box sx={{ py: 6, backgroundColor: theme.palette.background.default }}>
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          component="h2"
          fontWeight={600}
          sx={{ mb: 4, textAlign: "center", color: theme.palette.text.primary }}
        >
          Our Services
        </Typography>
        <Grid container spacing={4}>
          {services.map((service, index) => (
            <Grid item xs={12} md={4} key={index}>
              <motion.div
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
                }} // Apply hover animation
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card sx={{ height: "100%" }}>
                  <CardContent sx={{ textAlign: { xs: "center", md: "justify" } }}>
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
                      sx={{ mb: 2, color: theme.palette.text.primary }}
                    >
                      {service.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        mb: 2,
                        color: theme.palette.text.secondary,
                        textAlign: { xs: "center", md: "justify" }, // Responsive text alignment
                      }}
                    >
                      {service.description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Link to="/services" style={{ textDecoration: "none" }}>
            <Button
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                backgroundColor: theme.palette.primary.main,
                color: theme.palette.background.paper,
                "&:hover": {
                  backgroundColor: theme.palette.primary.dark,
                },
              }}
            >
              See All
            </Button>
          </Link>
        </Box>
      </Container>
    </Box>
  );
};

export default OurServicesCards;
