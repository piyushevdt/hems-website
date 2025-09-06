import { Box, Typography, Container, useMediaQuery } from "@mui/material";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { useTheme } from "@mui/material/styles";

const CustomRowCards = ({
  title,
  subtitle,
  description,
  imageSrc,
  isRow,
  isBgBlue,
}) => {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
  const isSmDown = useMediaQuery(theme.breakpoints.down("sm"));
  
  // Animation settings
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 50,
        damping: 15,
      },
    },
  };

  const viewportOptions = {
    once: true,
    amount: isSmDown ? 0.1 : 0.4, // Trigger earlier on small screens
  };

  return (
    <Box>
      <Container maxWidth="xl">
        <Box
          sx={{
            width: "100%",
            height: "auto",
            display: "flex",
            flexDirection: {
              xs: "column-reverse",
              md: isRow ? "row" : "row-reverse",
            },
            justifyContent: "center",
            alignItems: "center",
            padding: { xs: 2, md: 4 },
            background: isBgBlue
              ? theme.palette.secondary.main
              : "inherit",
            gap: 4,
            marginTop: 4,
            borderRadius: 4,
          }}
          component={motion.div}
          initial="hidden"
          whileInView="visible"
          variants={variants}
          viewport={viewportOptions} // Use adjusted viewport options
        >
          <Box
            sx={{
              maxWidth: { xs: "90%", md: "45%" },
              mb: { xs: 3, md: 0 },
            }}
            component={motion.div}
            initial="hidden"
            whileInView="visible"
            variants={variants}
            viewport={viewportOptions} // Use adjusted viewport options
          >
            <Box
              sx={{
                width: "100%",
                textAlign: { xs: "left", md: "left" },
                mb: { xs: 3, md: 0 },
              }}
            >
              <Typography
                variant="body1"
                color={isBgBlue ? theme.palette.text.white : theme.palette.text.primary}
                textAlign={{ xs: "center", md: "left" }}
                sx={{ fontSize: { xs: "1.2rem", sm: "1.5rem", md: "2rem" } }}
              >
                {title}
              </Typography>
              <Typography
                variant="h3"
                fontWeight="bold"
                color={isBgBlue ? theme.palette.text.white : theme.palette.text.primary}
                textAlign={{ xs: "left", md: "left" }}
                gutterBottom
                sx={{ fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2rem" } }}
              >
                {subtitle}
              </Typography>
            </Box>

            <Box
              sx={{
                bgcolor: "inherit",
                padding: 0,
                borderRadius: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 2,
                mt: 2,
                width: "100%",
              }}
            >
              {Array.isArray(description)
                ? description.map((desc, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: "flex",
                        justifyContent: "start",
                        gap: "10px",
                        mb: 2,
                        textAlign: {xs:"left", md:"justify"},
                      }}
                    >
                      <RadioButtonCheckedIcon
                        sx={{
                          color: isBgBlue ? theme.palette.text.white : theme.palette.text.secondary,
                        }}
                      />
                      <Typography
                        variant="body1"
                        color={isBgBlue ? theme.palette.text.white : theme.palette.text.secondary}
                      >
                        {desc}
                      </Typography>
                    </Box>
                  ))
                : (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "start",
                        gap: "10px",
                        textAlign: "justify",
                      }}
                    >
                      <RadioButtonCheckedIcon
                        sx={{
                          color: isBgBlue ? theme.palette.text.white : theme.palette.text.secondary,
                        }}
                      />
                      <Typography
                        variant="body1"
                        sx={{ mb: 2, color: isBgBlue ? theme.palette.text.white : theme.palette.text.secondary }}
                      >
                        {description}
                      </Typography>
                    </Box>
                  )}
            </Box>
          </Box>

          <Box
            sx={{
              bgcolor: "inherit",
              width: "auto",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-end",
            }}
            component={motion.div}
            initial="hidden"
            whileInView="visible"
            variants={variants}
            viewport={viewportOptions} // Use adjusted viewport options
          >
            <Box
              component="img"
              src={imageSrc}
              alt={imageSrc}
              sx={{
                width: { xs: "100%", md: "100%" },
                maxWidth: imageSrc.includes("path/to/specific-image")
                  ? { xs: "100%", sm: "auto" }
                  : { xs: "100%", sm: "500px" },
                maxHeight: imageSrc.includes("path/to/specific-image")
                  ? { xs: "auto", sm: "300px" }
                  : { xs: "auto", sm: "auto" },
                borderRadius: "20px", 
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

CustomRowCards.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  description: PropTypes.oneOfType([PropTypes.string, PropTypes.array])
    .isRequired,
  imageSrc: PropTypes.string.isRequired,
  isRow: PropTypes.bool,
  isBgBlue: PropTypes.bool,
};

CustomRowCards.defaultProps = {
  isRow: false,
  isBgBlue: false,
};

export default CustomRowCards;
