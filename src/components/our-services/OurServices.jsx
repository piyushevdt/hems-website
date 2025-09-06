import React, { useState, useEffect } from "react";
import data from "./data";
import CustomRowCards from "./CustomRowCards";
import {
  Box,
  Button,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { motion } from "framer-motion";
import HeroSection from "./HeroSection";
import { useTheme } from "@emotion/react";

const PaginationControls = ({
  currentPage,
  totalPages,
  onPageChange,
  justifyContent,
  isDisabled,
}) => (
  <Box
    display="flex"
    justifyContent={justifyContent}
    mx={{ xs: 2, sm: 8 }}
    flexWrap="wrap"
    alignItems="center"
  >
    <Button
      disabled={isDisabled || currentPage === 1}
      onClick={() => onPageChange(currentPage - 1)}
      sx={{ my: 1 }}
    >
      Previous
    </Button>
    <Box mx={2} display="flex" alignItems="center" sx={{ my: 1 }}>
      Page {currentPage} of {totalPages}
    </Box>
    <Button
      disabled={isDisabled || currentPage === totalPages}
      onClick={() => onPageChange(currentPage + 1)}
      sx={{ my: 1 }}
    >
      Next
    </Button>
  </Box>
);

const OurServices = () => {
  const theme = useTheme()
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const itemsPerPage = 7;

  const handleChangePage = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  const filteredData = data.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalItems = filteredData.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const currentContents = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);
  useEffect(() => {
    document.title = "Hems Corporation Services India Limited  | Excellence in Services"
  }, [])

  return (
    <>
      <motion.div
        key={currentPage} // Key changes when page changes
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.6 }}
      >
        <HeroSection />
      </motion.div>

      <Box position="relative" my={4}>
        <Typography
          variant="h4"
          component="h2"
          align="center"
          sx={{ mb: 4, fontWeight:"bold", color:theme.palette.text.primary }}
        >
           Discover Our Expertise
        </Typography>

        {currentPage !== 1 && (
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handleChangePage}
            justifyContent="flex-end"
            isDisabled={totalItems === 0}
          />
        )}

        <Box>
          {filteredData.length === 0 ? (
            <Typography variant="h6" align="center">
              No services found for "{searchQuery}"
            </Typography>
          ) : (
            currentContents.map((content, index) => (
              <motion.div
                key={content.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <CustomRowCards
                  {...content}
                  index={index}
                  totalItems={totalItems}
                />
              </motion.div>
            ))
          )}
        </Box>

        {filteredData.length > 0 && (
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handleChangePage}
            justifyContent={{ xs: "center", sm: "center" }}
            isDisabled={totalItems === 0}
          />
        )}
      </Box>
    </>
  );
};

export default OurServices;
