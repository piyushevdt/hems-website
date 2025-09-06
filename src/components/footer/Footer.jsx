import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Link,
  IconButton,
  Button,
  Menu,
  MenuItem,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  Facebook,
  Instagram,
  YouTube,
  LinkedIn,
  Phone,
  Email,
} from "@mui/icons-material";
import DownloadIcon from "@mui/icons-material/Download";
import Brochure from "../../assets/pdf/Brochure.pdf";
import RunningWork from "../../assets/pdf/RUNNINGWORK.pdf";
import FleetList from "../../assets/pdf/FLEETLIST1.pdf";
import { Link as RouterLink } from "react-router-dom";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

const handleDownload = () => {
  const pdfUrl = Brochure;
  const pdfName = "Brochure.pdf";

  saveAs(pdfUrl, pdfName); 
};
const handleDownload1 = () => {
  const pdfUrl1 = RunningWork;
  const pdfName1 = "RunningWork.pdf";

  saveAs(pdfUrl1, pdfName1); 
};
const handleDownload2 = () => {
  const pdfUrl2 = FleetList;
  const pdfName2 = "FleeyList.pdf";

  saveAs(pdfUrl2, pdfName2); 
};

const Footer = () => {
  const theme = useTheme();

  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.primary.main, // Use the main color from the theme
        color: theme.palette.grey[300], // Set text color to a greyish tone
        py: 4,
        mt: 6,
        borderTop: `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: { xs: "block", md: "flex" },
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 4,
          }}
        >
          {/* Contact Information Section */}
          <Box sx={{ flex: 1 }}>
            <Typography
              variant="h6"
              component="h2"
              sx={{
                fontWeight: "bold",
                mb: 2,
                color: theme.palette.grey[50], // Use a lighter grey for headings
              }}
            >
              Contact Us
            </Typography>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
              Address:
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Office- 110 Sharda Vihar, Korba, Chhattisgarh 495677
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mb: 1,
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Phone sx={{ mr: 1, color: theme.palette.grey[50] }} />
              Phone:
            </Typography>
            <Typography variant="body2" sx={{ mb: 2 }}>
              <Link
                href="tel:+919893190016"
                color="inherit"
                sx={{ textDecoration: "none", color: theme.palette.grey[300] }}
              >
                +919893190016
              </Link>
              <span>, </span>
              <Link
                href="tel:+919893541415"
                color="inherit"
                sx={{ textDecoration: "none", color: theme.palette.grey[300] }}
              >
                +919893541415
              </Link>
              <span>, </span>
              <Link
                href="tel:+917987415704"
                color="inherit"
                sx={{ textDecoration: "none", color: theme.palette.grey[300] }}
              >
                +917987415704
              </Link>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mb: 1,
                fontWeight: "bold",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Email sx={{ mr: 1, color: theme.palette.grey[50] }} />
              Email:
            </Typography>
            <Typography variant="body2">
              <Link
                href="mailto:hemscrpn@yahoo.co.in"
                color="inherit"
                sx={{ textDecoration: "none", color: theme.palette.grey[300] }}
              >
                hemscrpn@yahoo.co.in
              </Link>
            </Typography>
          </Box>

          {/* About Us Section */}
          <Box sx={{ mb: { xs: 4, md: 0 }, flex: 1 }}>
            <Typography
              variant="h6"
              component="h2"
              sx={{
                fontWeight: "bold",
                mb: 2,
                color: theme.palette.grey[50], // Use a lighter grey for headings
              }}
            >
              About Us
            </Typography>
            <Typography variant="body2" sx={{ textAlign: "justify" }}>
            <strong>Hems Corporation Services India Limited</strong>  is a leading provider of innovative energy
              solutions. We are committed to delivering high-quality services
              and products to our clients, ensuring sustainability and
              efficiency.
            </Typography>
          </Box>

          {/* Quick Links Section */}
          <Box sx={{ mb: { xs: 4, md: 0 }, flex: 1 }}>
            <Typography
              variant="h6"
              component="h2"
              sx={{
                fontWeight: "bold",
                mb: 2,
                color: theme.palette.grey[50], // Use a lighter grey for headings
              }}
            >
              Quick Links
            </Typography>
            <Typography variant="body2">
            <Link
            component={RouterLink}
            to="/"
            color="inherit"
            sx={{
              textDecoration: "none",
              display: "block",
              mb: 1,
              color: theme.palette.grey[300],
            }}
          >
            Home
          </Link>
          <Link
          component={RouterLink}
          to="/services"
          color="inherit"
          sx={{
            textDecoration: "none",
            display: "block",
            mb: 1,
            color: theme.palette.grey[300],
          }}
        >
          Services
        </Link>
        <Link
        component={RouterLink}
        to="/about"
        color="inherit"
        sx={{
          textDecoration: "none",
          display: "block",
          mb: 1,
          color: theme.palette.grey[300],
        }}
      >
        About Us
      </Link>
      <Link
      component={RouterLink}
      to="/Contact"
      color="inherit"
      sx={{
        textDecoration: "none",
        display: "block",
        mb: 1,
        color: theme.palette.grey[300],
      }}
    >
      Contact
    </Link>
              {/* <Typography
                aria-controls="simple-menu"
                aria-haspopup="true"
                onClick={handleClick}
                color="inherit"
                variant='body2'
                sx={{
                  textDecoration: "none",
                  display: "block",
                  mb: 1,
                  color: theme.palette.grey[300],
                  cursor:'pointer',
                  display:'flex',
                  alignItems:'center'
                }}
              >
                Download <ArrowDropDownIcon/>
              </Typography>
              
              <Menu
                id="simple-menu"
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={handleClose}
                sx={{width:'250px'}}
              >
                <MenuItem onClick={() => { handleClose(); handleDownload1(Brochure, "RunningWork.pdf");}} sx={{display:'flex', justifyContent:'space-between'}}>
                  Running Work <DownloadIcon />
                </MenuItem>
                <MenuItem onClick={() => { handleClose(); handleDownload2(Brochure, "FleetList.pdf"); }} sx={{display:'flex', justifyContent:'space-between'}}>
                  Fleet List <DownloadIcon />
                </MenuItem>
              </Menu> */}
            </Typography>
          </Box>

          {/* Follow Us Section */}
          <Box sx={{ mb: { xs: 4, md: 0 }, flex: 1 }}>
            <Typography
              variant="h6"
              component="h2"
              sx={{
                fontWeight: "bold",
                mb: 2,
                color: theme.palette.grey[50], 
              }}
            >
              Follow Us
            </Typography>
            <Box sx={{ display: "flex", gap: 2 }}>
              <IconButton
                component={Link}
                href="https://www.facebook.com/hemscrpn"
                color="inherit"
                sx={{ p: 0 }}
              >
                <Facebook sx={{ color: theme.palette.grey[50] }} />
              </IconButton>
              <IconButton
                component={Link}
                href="https://www.instagram.com/hemscrpn_/"
                color="inherit"
                sx={{ p: 0 }}
              >
                <Instagram sx={{ color: theme.palette.grey[50] }} />
              </IconButton>
              <IconButton
                component={Link}
                href="http://www.youtube.com/@hemscorporation4969"
                color="inherit"
                sx={{ p: 0 }}
              >
                <YouTube sx={{ color: theme.palette.grey[50] }} />
              </IconButton>
              <IconButton
                component={Link}
                href="https://www.linkedin.com/company/hemscrpncoin/"
                color="inherit"
                sx={{ p: 0 }}
              >
                <LinkedIn sx={{ color: theme.palette.grey[50] }} />
              </IconButton>
            </Box>
 
          </Box>
        </Box>

        {/* Legal Information Section */}
        <Box
          sx={{
            textAlign: "center",
            mt: 4,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography
            variant="body2"
            as={RouterLink}
            to="/privacy-policy"
            color="inherit"
            sx={{
              textDecoration: "none",
              mr: 2,
              color: theme.palette.grey[300],
            }}
          >
            Privacy Policy
          </Typography>
          |
          <Typography
            variant="body2"
            as={RouterLink}
            to="/terms-of-service"
            color="inherit"
            sx={{
              textDecoration: "none",
              mr: 2,
              color: theme.palette.grey[300],
              marginLeft: "10px",
            }}
          >
            Terms & Conditions
          </Typography>
          |
          <Box sx={{  }}>
              <Button
                
                endIcon={<DownloadIcon />}
                onClick={handleDownload}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  color: theme.palette.common.white,
                  py: 1,
                  px: 3,
                }}
              >
                <Typography sx={{ fontSize: "10px" }}>
                  Download Brochure
                </Typography>
              </Button>
            </Box>
        </Box>

        {/* Footer Copyright */}
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Typography variant="body2">
            &copy; {new Date().getFullYear()} <strong>Hems Corporation Services India Limited</strong>. All rights
            reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
