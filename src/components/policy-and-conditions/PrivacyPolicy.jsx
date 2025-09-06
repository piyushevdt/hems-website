import { Box, Container, Typography } from "@mui/material";
import React from "react";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

const PrivacyPolicy = () => {
  const data = [
    {
      title: "1. Introduction",
      desc:(
        <>
         Welcome to <strong>Hems Corporation Services India Limited</strong> PVT LTD. We are committed to protecting your privacy and ensuring that your personal data is handled in a safe and responsible manner. This Privacy Policy explains how we collect, use, disclose, and protect your personal information in relation to our manpower and our services.
        </>
      ),
    },
    {
      title: "2. Information We Collect",
      desc: "We may collect various types of personal information, including but not limited to:",
      subtitle1: "Contact Information:",
      description1: "Name, phone number, email address, and mailing address.",
      subtitle2: "Professional Information:",
      description2:
        "Job title, employment history, qualifications, and skills.",
      subtitle3: "Financial Information:",
      description3: "Bank details for payment processing.",
      subtitle4: "Usage Data:",
      description4:
        "Information on how you use our website and services, including IP addresses, browser types, and access times.",
      subtitle5: "Compliance Data:",
      description5:
        "Information required for regulatory compliance and safety audits.",
    },
    {
      title: "3. How We Use Your Information",
      desc: "We use the information we collect for the following purposes:",
      subtitle1: "To Provide Services:",
      description1:
        "To deliver manpower and power generation services, manage contracts, and ensure the effective operation of our services.",
      subtitle2: "To Communicate:",
      description2:
        "To contact you with updates, respond to inquiries, and provide customer support.",
      subtitle3: "To Process Payments:",
      description3: "To handle billing and payment transactions.",
      subtitle4: "To Improve Our Services:",
      description4:
        "To analyse data and improve our service offerings and business operations.",
      subtitle5: "To Comply with Legal Obligations:",
      description5:
        "To adhere to regulatory requirements, safety standards, and legal obligations.",
    },
    {
      title: "4. How We Share Your Information",
      desc: "We may share your personal information in the following circumstances:",
      subtitle1: " With Service Providers:",
      description1:
        " We may engage third-party vendors and service providers who perform services on our behalf, such as payment processors and IT support.",
      subtitle2: " For Legal Reasons:",
      description2:
        " We may disclose information if required by law, or to comply with legal processes, protect our rights, or respond to requests from law enforcement.",
      subtitle3: " Business Transfers:",
      description3:
        " In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the transaction.",
    },
    {
      title: "5. Data Security",
      desc: "We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no data transmission over the internet or electronic storage system can be guaranteed to be 100% secure.",
    },
    {
      title: "6. Your Rights",
      desc: "You have the following rights regarding your personal data:",
      subtitle1: "Access:",
      description1:
        " You can request access to the personal information we hold about you.",
      subtitle2: "Correction: ",
      description2:
        " You can request that we correct or update inaccurate or incomplete information",
      subtitle3: " Deletion:",
      description3:
        " You can request the deletion of your personal information, subject to legal and contractual obligations.",
      subtitle4: " Objection:",
      description4:
        " You can object to the processing of your data in certain circumstances.",
      desc1:
        "To exercise these rights, please contact us using the details provided below",
    },
    {
      title: "7. Changes to This Privacy Policy",
      desc: "We may update this Privacy Policy from time to time. Any changes will be posted on our website with the updated effective date. We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information.",
    },
  ];

  return (
    <Box
      sx={{
        backgroundColor: "#f7f7f2",
        marginTop: "100px",
        padding: "50px 10px 50px 10px",
      }}
    >
      <Container>
        <Typography variant="h3" sx={{ textAlign: "center" }}>
          Privacy Policy
        </Typography>
        {data.map((item, index) => (
          <Box key={index} sx={{ marginBottom: "20px" }}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              {item.title}
            </Typography>
            <Typography
              variant="body1"
              sx={{ marginBottom: "10px", paddingLeft: "10px" }}
            >
              {item.desc}
            </Typography>
            {item.subtitle1 && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "5px",
                  paddingLeft: "10px",
                }}
              >
                <FiberManualRecordIcon sx={{ fontSize: "12px" }} />
                <Typography variant="body1">
                  <span style={{ fontWeight: "bold" }}>{item.subtitle1}</span>{" "}
                  {item.description1}
                </Typography>
              </Box>
            )}
            {item.subtitle2 && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "5px",
                  paddingLeft: "10px",
                }}
              >
                <FiberManualRecordIcon sx={{ fontSize: "12px" }} />
                <Typography variant="body1">
                  <span style={{ fontWeight: "bold" }}>{item.subtitle2}</span>{" "}
                  {item.description2}
                </Typography>
              </Box>
            )}
            {item.subtitle3 && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "5px",
                  paddingLeft: "10px",
                }}
              >
                <FiberManualRecordIcon sx={{ fontSize: "12px" }} />
                <Typography variant="body1">
                  <span style={{ fontWeight: "bold" }}>{item.subtitle3}</span>{" "}
                  {item.description3}
                </Typography>
              </Box>
            )}
            {item.subtitle4 && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "5px",
                  paddingLeft: "10px",
                }}
              >
                <FiberManualRecordIcon sx={{ fontSize: "12px" }} />
                <Typography variant="body1">
                  <span style={{ fontWeight: "bold" }}>{item.subtitle4}</span>{" "}
                  {item.description4}
                </Typography>
              </Box>
            )}
            {item.subtitle5 && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "5px",
                  paddingLeft: "10px",
                }}
              >
                <FiberManualRecordIcon sx={{ fontSize: "12px" }} />
                <Typography variant="body1">
                  <span style={{ fontWeight: "bold" }}>{item.subtitle5}</span>{" "}
                  {item.description5}
                </Typography>
              </Box>
            )}
            <Typography
              variant="body1"
              sx={{ marginBottom: "10px", paddingLeft: "10px" }}
            >
              {item.desc1}
            </Typography>
          </Box>
        ))}
        <Box sx={{ marginBottom: "20px" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            8. Contact Us
          </Typography>
          <Typography
            variant="body1"
            sx={{ marginBottom: "10px", paddingLeft: "10px" }}
          >
            If you have any questions or concerns about this Privacy Policy or
            our data practices, please contact us at:
          </Typography>
          <Typography variant="body1" sx={{ paddingLeft: "10px" }}>
          <strong>Hems Corporation Services India Limited</strong> 
          </Typography>
          <Typography variant="body1" sx={{ paddingLeft: "10px" }}>
            110 SHARDA VIHAR
          </Typography>
          <Typography variant="body1" sx={{ paddingLeft: "10px" }}>
            KORBA C.G. 495677
          </Typography>
          <Typography variant="body1" sx={{ paddingLeft: "10px" }}>
            hemscrpn@yahoo.co.in
          </Typography>
          <Typography variant="body1" sx={{ paddingLeft: "10px" }}>
            +91-98931-90016, 98935-41415
          </Typography>
        </Box>
        <br />
      </Container>
    </Box>
  );
};

export default PrivacyPolicy;
