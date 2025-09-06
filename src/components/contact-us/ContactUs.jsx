import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  Container,
  IconButton,
  Checkbox,
  FormControlLabel,
  Snackbar,
  Alert,
  Slide,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useFormik } from "formik";
import * as yup from "yup";
import emailjs from "emailjs-com";
import contactusBg from "../../assets/images/contact-us-img/contactusBg.jpg";
import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import InstagramIcon from "@mui/icons-material/Instagram";
import { Link as RouterLink } from "react-router-dom";

// Validation schema
const validationSchema = yup.object({
  fullName: yup.string().required("Full Name is required"),
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),
  mobile: yup
    .string()
    .matches(/^[0-9]+$/, "Must be only digits")
    .min(10, "Must be at least 10 digits")
    .required("Mobile number is required"),
  enquiry: yup.string().required("Your Inquiry is required"),
  agree: yup.bool().oneOf([true], "You must accept the terms and conditions"),
});

const TransitionDown = (props) => {
  return <Slide {...props} direction="down" />;
};

const ContactUs = () => {
  const theme = useTheme();
  const [notification, setNotification] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      mobile: "",
      enquiry: "",
      agree: false,
    },
    validationSchema: validationSchema,
    onSubmit: (values, { resetForm }) => {
      if (!values.agree) {
        setNotification({
          open: true,
          message: "You must agree to the terms and conditions.",
          severity: "warning",
        });
        return;
      }

      emailjs
        .send(
          "service_ii6tiuc",
          "template_n36dogu",
          values,
          "T5rgDuCcrg3J5XGVt"
        )
        .then((response) => {
          setNotification({
            open: true,
            message: "Email sent successfully!",
            severity: "success",
          });
          resetForm();
        })
        .catch((error) => {
          setNotification({
            open: true,
            message: "Failed to send email. Please try again.",
            severity: "error",
          });
        });
    },
  });

  const handleCloseNotification = () => {
    setNotification({ ...notification, open: false });
  };

  useEffect(() => {
    document.title = "Hems Corporation Services India Limited  | Get in Touch";
  }, []);

  const handleEmailClick = () => {
    const email = "hr.head@hemscrpn.com";
    const mailtoLink = `mailto:${email}`;
    const confirmEmail = window.confirm(
      `Do you want to send an email to ${email}?`
    );
    if (confirmEmail) {
      window.location.href = mailtoLink;
    }
  };

  return (
    <Container sx={{ my: 6, px: 2, overflow: "hidden" }}>
      <Typography
        variant="h4"
        component="h1"
        sx={{
          fontWeight: "bold",
          color: theme.palette.text.primary,
          textAlign: "center",
          mb: 4,
        }}
      >
        Contact Us
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              p: 4,
              borderRadius: "8px",
              color: theme.palette.common.white,
              backgroundImage: `url(${contactusBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              backgroundColor: "rgba(0, 0, 0, 0.6)",
              backgroundBlendMode: "darken",
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
              Contact Info
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mb: 1,
                fontSize: { xs: '0.875rem', sm: '1rem' },
                lineHeight: 1.5,
              }}
            >
              <strong>Registered Office:</strong> 110 Sharda Vihar, Korba,
              Chhattisgarh 495677
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mb: 1,
                fontSize: { xs: '0.875rem', sm: '1rem' },
                lineHeight: 1.5,
                display: 'flex',
                flexWrap: 'wrap',
                gap: 1,
              }}
            >
              <strong>Phone:</strong>
              <a
                href="tel:+919893190016"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                +919893190016
              </a>
              <a
                href="tel:+919893541415"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                +919893541415
              </a>
              <a
                href="tel:+917987415704"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                +917987415704
              </a>
            </Typography>
            <Typography
              variant="body1"
              sx={{
                mb: 1,
                fontSize: { xs: '0.875rem', sm: '1rem' },
                lineHeight: 1.5,
              }}
            >
              <strong>Email:</strong>
              <a
                href="mailto:hemscrpn@yahoo.co.in"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                {" "}hemscrpn@yahoo.co.in
              </a>
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
              <Typography variant="body1" sx={{ mr: 1 }}>
                Look for us on
              </Typography>
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                <IconButton
                  href="https://www.facebook.com/hemscrpn"
                  sx={{ color: "inherit" }}
                >
                  <FacebookIcon />
                </IconButton>
                <IconButton
                  href="https://www.instagram.com/hemscrpn_/"
                  sx={{ color: "inherit" }}
                >
                  <InstagramIcon />
                </IconButton>
                <IconButton
                  href="http://www.youtube.com/@hemscorporation4969"
                  sx={{ color: "inherit" }}
                >
                  <YouTubeIcon />
                </IconButton>
                <IconButton
                  href="https://www.linkedin.com/company/hemscrpncoin/"
                  sx={{ color: "inherit" }}
                >
                  <LinkedInIcon />
                </IconButton>
              </Box>
            </Box>
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box
            sx={{
              p: 4,
              borderRadius: "8px",
              boxShadow: `0 4px 8px ${theme.palette.grey[600]}`,
              backgroundColor: theme.palette.background.paper,
              overflow: "hidden",
            }}
          >
            <Typography
              variant="h6"
              component="h2"
              sx={{ fontWeight: "bold", mb: 2 }}
            >
              Get in Touch
            </Typography>
            <form onSubmit={formik.handleSubmit}>
              <TextField
                fullWidth
                label="Full Name"
                variant="outlined"
                margin="normal"
                required
                name="fullName"
                value={formik.values.fullName}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.fullName && Boolean(formik.errors.fullName)
                }
                helperText={formik.touched.fullName && formik.errors.fullName}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Email"
                type="email"
                variant="outlined"
                margin="normal"
                required
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Mobile"
                variant="outlined"
                margin="normal"
                required
                name="mobile"
                value={formik.values.mobile}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                helperText={formik.touched.mobile && formik.errors.mobile}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Your Inquiry"
                variant="outlined"
                margin="normal"
                required
                multiline
                rows={4}
                name="enquiry"
                value={formik.values.enquiry}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.enquiry && Boolean(formik.errors.enquiry)}
                helperText={formik.touched.enquiry && formik.errors.enquiry}
                sx={{ mb: 2 }}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    name="agree"
                    color="primary"
                    checked={formik.values.agree}
                    onChange={formik.handleChange}
                  />
                }
                label={
                  <Typography variant="body2">
                  I confirm that I have read and agree to your company's 
                  <span style={{ margin: '0 5px' }}>
                    <RouterLink
                      to="/privacy-policy"
                      style={{ color: theme.palette.primary.main,  }}
                    >
                      Privacy Policy
                    </RouterLink>
                  </span>
                  and
                  <span style={{ margin: '0 5px' }}>
                    <RouterLink
                      to="/terms-of-service"
                      style={{ color: theme.palette.primary.main, }}
                    >
                    Terms & Conditions
                    </RouterLink>
                  </span>
                  available on this website.
                </Typography>
                                  }
                                  sx={{ mb: 2 }}
                                />
              
              {formik.touched.agree && Boolean(formik.errors.agree) && (
                <Typography color="error" sx={{ mb: 2 }}>
                  {formik.errors.agree}
                </Typography>
              )}
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ py: 2 }}
              >
                Send
              </Button>
            </form>
          </Box>
        </Grid>
      </Grid>

      <Box
              sx={{
                mt: 4,
                p: 2,
                borderRadius: "8px",
                backgroundColor: theme.palette.background.paper,
                textAlign: 'center',
              }}
            >
              <Typography variant="h6" component="h2" sx={{ fontWeight: "bold", mb: 2 }}>
                FOR ANY RECRUITMENT ENQUIRY
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  mb: 2,
                  fontSize: { xs: '0.875rem', sm: '1rem' },
                  lineHeight: 1.5,
                }}
              >
                E-mail: <a href="mailto:hr.head@hemscrpn.com" style={{ color: theme.palette.primary.main }}>hr.head@hemscrpn.com</a>
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontSize: { xs: '0.75rem', sm: '0.875rem' },
                  lineHeight: 1.5,
                }}
              >
                “We never collect any charges on behalf of our Company for walk-in or for any type of interview and if we recruit through Man Power Agency then the service charges will be paid by our Company. Candidate need not pay any charges to appear for interview / recruitment.”
              </Typography>
            </Box>
      
            <Box sx={{ my: 4,height:"500px" }}>
              <Typography variant="h4" component="h2" sx={{ mb: 2, textAlign: "center", fontWeight:"bold" }}>
                Find Us Here
              </Typography>
              <Box
              component="iframe"
              title="Company Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3690.111508801694!2d82.70431137602318!3d22.349418041111814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a278f30bbb2965b%3A0xa231e1810e7ddf5a!2sHems%20Corporation!5e0!3m2!1sen!2sin!4v1723531213326!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: '8px' }}
              allowFullScreen
              loading="lazy"
            ></Box>
            
            </Box>

      <Snackbar
        open={notification.open}
        autoHideDuration={6000}
        onClose={handleCloseNotification}
        TransitionComponent={TransitionDown}
      >
        <Alert
          onClose={handleCloseNotification}
          severity={notification.severity}
          sx={{ width: "100%" }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default ContactUs;
