import { Box, Button, Container, Typography } from "@mui/material";
import Brochure from "../../assets/pdf/Brochure.pdf";
import RunningWork from "../../assets/pdf/RUNNINGWORK.pdf";
import FleetList from "../../assets/pdf/FLEETLIST1.pdf";
import DownloadIcon from "@mui/icons-material/Download";
import { useTheme } from "@mui/material/styles";
import React from "react";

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

const Download = () => {
    const theme = useTheme();
  return (
    <Container>
      <Typography
        variant="h3"
        sx={{
          textAlign: "center",
          color: "text.primary",
          fontWeight: "bold",
          fontSize: { xs: "1.5rem", sm: "2rem" },
        }}
      >
        Downloadable Resources
      </Typography>

      <Box>
      <Box sx={{ paddingTop: "30px" , display:'flex', flexWrap:'wrap', justifyContent:'space-evenly', gap:"20px"}}>
              <Button
                variant="contained"
                endIcon={<DownloadIcon />}
                onClick={handleDownload}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  backgroundColor: theme.palette.secondary.main,
                  color: theme.palette.common.white,
                  "&:hover": {
                    backgroundColor: theme.palette.secondary.dark,
                  },
                  py: 1.5,
                  px: 3,
                  width:"230px"
                }}
              >
                <Typography sx={{ fontSize: "10px" }}>
                  Download Brochure
                </Typography>
              </Button>
              <Button
                variant="contained"
                endIcon={<DownloadIcon />}
                onClick={handleDownload1}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  backgroundColor: theme.palette.secondary.main,
                  color: theme.palette.common.white,
                  "&:hover": {
                    backgroundColor: theme.palette.secondary.dark,
                  },
                  py: 1.5,
                  px: 3,
                  width:"230px"
                }}
              >
                <Typography sx={{ fontSize: "10px" }}>
                  Download Running Work
                </Typography>
              </Button>
              <Button
                variant="contained"
                endIcon={<DownloadIcon />}
                onClick={handleDownload2}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  backgroundColor: theme.palette.secondary.main,
                  color: theme.palette.common.white,
                  "&:hover": {
                    backgroundColor: theme.palette.secondary.dark,
                  },
                  py: 1.5,
                  px: 3,
                  width:"230px"
                }}
              >
                <Typography sx={{ fontSize: "10px" }}>
                Download Fleet List
                </Typography>
              </Button>
            </Box>
      </Box>
    </Container>
  );
};

export default Download;
