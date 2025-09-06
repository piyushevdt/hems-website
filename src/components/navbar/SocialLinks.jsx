import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import React from "react";

const SocialLinks = () => (
  <Box sx={{ textAlign: "center" }}>
    <Typography variant="h6" sx={{ color: "white" }}>
      Connect with us
    </Typography>
    <Box sx={{ display: "flex", justifyContent: "center", gap: "10px", mt: 1 }}>
      <Link to="#" style={{ color: "white" }}>
        <FacebookIcon />
      </Link>
      <Link to="#" style={{ color: "white" }}>
        <XIcon />
      </Link>
      <Link to="#" style={{ color: "white" }}>
        <InstagramIcon />
      </Link>
      <Link to="#" style={{ color: "white" }}>
        <YouTubeIcon />
      </Link>
      <Link to="#" style={{ color: "white" }}>
        <LinkedInIcon />
      </Link>
    </Box>
  </Box>
);

export default SocialLinks;