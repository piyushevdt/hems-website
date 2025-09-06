import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { motion } from "framer-motion";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Container,
  Box,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import logo from "../../assets/images/Logo.png";
import { useTheme } from "@mui/material/styles";

const NavbarMenu = [
  { id: 1, title: "Home", path: "/" },
  { id: 2, title: "Services", path: "/services" },
  { id: 3, title: "About Us", path: "/about" },
  { id: 4, title: "Portfolio", path: "/portfolio" },
  { id: 5, title: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const location = useLocation();
  const theme = useTheme();

  const handleDrawerOpen = () => {
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
  };

  const handleScroll = () => {
    if (window.scrollY > 50) {
      setScrolling(true);
    } else {
      setScrolling(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: theme.palette.background.default,
        transition: "all 0.5s ease",
        boxShadow: scrolling ? theme.shadows[4] : theme.shadows[0],
        transform: scrolling ? "translateY(0)" : "translateY(0)",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            <RouterLink to="/" style={{ textDecoration: "none" }}>
              <img
                src={logo}
                alt="Hems Corporation Services India Limited "
                style={{
                  height: "80px",
                  filter: "drop-shadow(2px 2px 5px rgba(0,0,0,0.3))",
                }}
              />
            </RouterLink>
          </Typography>
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
            {NavbarMenu.map((menu) => (
              <Button
                key={menu.id}
                component={RouterLink}
                to={menu.path}
                sx={{
                  color:
                    location.pathname === menu.path
                      ? theme.palette.primary.main
                      : theme.palette.text.primary,
                  textTransform: "none",
                  fontWeight: "500",
                  fontSize: "1.25rem",
                  position: "relative",
                  backgroundColor: "transparent",
                  "&:hover": {
                    backgroundColor: "transparent",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      left: 12,
                      right: 0,
                      bottom: -2,
                      height: "3px",
                      backgroundColor: theme.palette.primary.main,
                      animation: "borderExpand 0.3s ease-out forwards",
                    },
                  },
                  "@keyframes borderExpand": {
                    "0%": {
                      width: "0%",
                    },
                    "100%": {
                      width: "80%",
                    },
                  },
                }}
              >
                {menu.title}
              </Button>
            ))}
          </Box>
          <Box sx={{ display: { xs: "block", md: "none" } }}>
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={handleDrawerOpen}
              sx={{ color: theme.palette.text.primary }}
            >
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor="left"
              open={drawerOpen}
              onClose={handleDrawerClose}
              sx={{
                "& .MuiDrawer-paper": {
                  width: "300px",
                  backgroundColor: theme.palette.background.default,
                },
              }}
            >
              <motion.div
                initial={{ x: "-100%", opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: "-100%", opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ height: "100%" }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                    padding: 2,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 2,
                    }}
                  >
                    <RouterLink to="/" style={{ textDecoration: "none" }}>
                      <img
                        src={logo}
                        alt="Hems Corporation Services India Limited "
                        style={{
                          height: "60px",
                          filter: "drop-shadow(2px 2px 5px rgba(0,0,0,0.3))",
                        }}
                      />
                    </RouterLink>
                    <IconButton
                      onClick={handleDrawerClose}
                      sx={{
                        color: theme.palette.text.primary,
                      }}
                    >
                      <CloseIcon />
                    </IconButton>
                  </Box>
                  <List>
                    {NavbarMenu.map((menu) => (
                      <ListItem
                        button
                        key={menu.id}
                        component={RouterLink}
                        to={menu.path}
                        onClick={handleDrawerClose}
                        sx={{
                          color:
                            location.pathname === menu.path
                              ? theme.palette.primary.main
                              : theme.palette.text.primary,
                          "&:hover": {
                            backgroundColor: theme.palette.background.default,
                          },
                        }}
                      >
                        <ListItemText primary={menu.title} />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </motion.div>
            </Drawer>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
