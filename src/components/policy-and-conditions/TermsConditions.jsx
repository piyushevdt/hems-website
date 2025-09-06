import { Box, Container, Typography } from "@mui/material";
import React from "react";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

const TermsConditions = () => {
  const data = [
    {
      title: "1. Introduction",
      desc: (
        <>
          Welcome to <strong>Hems Corporation Services India Limited</strong>.
          These Terms of Service govern your use of our power generation and
          manpower supply services ("Services"). By engaging with our Services,
          you agree to comply with and be bound by these Terms.
        </>
      ),
    },
    {
      title: "2. Services",
      desc: "We provide the following Services:",
      desc1:
        "Our company offers a wide range of services to ensure the efficient operation and maintenance of industrial facilities and equipment. We specialize in the operation, maintenance, and housekeeping of coal handling plants, as well as the operation and maintenance of locomotives, dozers, loaders, excavators, and other heavy earth-moving machinery (HEMM). Our expertise extends to the operation and maintenance of hydras, mobile cranes, and overhead EOT cranes, as well as industrial shovels, dumpers, and drills. We handle both mechanized and manual unloading of coal and oil rakes and manage the loading of coal, iron ore, ash, and other materials onto wagons using pay loaders. Our services include the loading and transportation of these materials by deploying pay loaders and tipper trucks, as well as the operation and maintenance of interlocking, track systems, and other railway infrastructure, including yard management. We undertake material handling jobs across India and provide maintenance for compressors, engines, and other assemblies. Our capabilities also include the operation and maintenance of boilers, turbines, and their auxiliaries, as well as housekeeping, cleaning, and upkeep in plant and public areas.",
      desc2:
        "Additionally, we manage the operation and maintenance of water treatment plants (WT, PT, DM, H2, RO, and CW) and offer housekeeping and upkeep services in hospitals. We provide paramedical staff and firefighting personnel, including drivers and pump operation staff. Our services encompass the operation and maintenance of ash handling plants, fire stations, and firefighting equipment. We also undertake structural fabrication, erection, and overhauling works, and handle the erection, commissioning, and operation of pipelines. Our portfolio includes the operation and maintenance of in-motion/weigh bridges and the rental deployment or hiring of HEMMs and vehicles. We supply manpower for both industrial and public sector needs, along with spares and accessories for HEMMs (including locos and dozers), fasteners (MS, HT, SS), hoses, belts, bearings, oil seals, and other rubber materials. Finally, we offer operation and maintenance services for biomass pellet plants, as well as the supply, erection, and maintenance of foundry and related jobs.",
    },
    {
      title: "3. Contract Formation",
      desc: "A binding contract is formed between you and us upon the execution of a service agreement. The service agreement, including these Terms, constitutes the entire agreement between the parties. Any changes or modifications to the agreement must be made in writing and signed by both parties.",
    },
    {
      title: "4. Client Responsibilities",
      desc: "You agree to:",
      subtitle1: " Provide Accurate Information:",
      description1:
        "  Ensure that all information provided to us is accurate and complete.",
      subtitle2: " Cooperate with Us:",
      description2:
        "  Provide access to facilities and resources necessary for the performance of our Services.",
      subtitle3: "  Adhere to Safety Standards:",
      description3:
        "  Comply with all relevant safety and regulatory standards in relation to our Services.",
    },
    {
      title: "5. Fees and Payment",
      subtitle1: "Free",
      description1:
        " The fees for our Services will be specified in the service agreement. Additional charges may apply for extra services or changes to the scope of work.",
      subtitle2: "Payment Terms:",
      description2:
        " Payments are due according to the schedule outlined in the service agreement. Late payments may incur interest charges as specified.",
    },
    {
      title: "6. Termination",
      desc: "Either party may terminate the service agreement under the following conditions:",
      subtitle1: " For Convenience:",
      description1:
        " With written notice as specified in the service agreement.",
      subtitle2: " For Cause: ",
      description2:
        "  If either party breaches a material term of the agreement and fails to remedy the breach within a reasonable time.",
      desc1:
        "Upon termination, you will be liable for payment of all Services rendered up to the termination date.",
    },
    {
      title: "7. Limitation of Liability",
      desc: "Our liability for any claims arising out of the provision of Services shall be limited to the maximum extent permitted by law. In no event shall we be liable for any indirect, incidental, or consequential damages.",
    },
    {
      title: "8. Indemnification",
      desc: "You agree to indemnify, defend, and hold us harmless from any claims, damages, liabilities, costs, and expenses arising out of your use of our Services or any breach of these Terms.",
    },
    {
      title: "9. Confidentiality",
      desc: "Both parties agree to keep confidential any proprietary or confidential information disclosed during the course of providing Services. This obligation will continue even after the termination of the service agreement.",
    },
    {
      title: "10. Intellectual Property",
      desc: "Any intellectual property developed or provided during the course of providing Services remains the property of the originating party unless otherwise specified in the service agreement.",
    },
    {
      title: "11. Governing Law",
      desc: "These Terms and the service agreement shall be governed by and construed in accordance with the laws of [Insert Jurisdiction], without regard to its conflict of law principles",
    },
    {
      title: "12. Dispute Resolution",
      desc: "Any disputes arising out of or related to these Terms or the service agreement will be resolved through binding arbitration in [Insert Location], in accordance with the rules of [Insert Arbitration Institution].",
    },
    {
      title: "13. Amendments",
      desc: "We reserve the right to amend these Terms from time to time. Any changes will be posted on our website or communicated to you directly. Your continued use of our Services constitutes acceptance of the revised Terms.",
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
          Terms of Services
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
            <Typography
              variant="body1"
              sx={{ marginBottom: "10px", paddingLeft: "10px" }}
            >
              {item.desc2}
            </Typography>
          </Box>
        ))}
        <Box sx={{ marginBottom: "20px" }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            14. Contact Information
          </Typography>
          <Typography
            variant="body1"
            sx={{ marginBottom: "10px", paddingLeft: "10px" }}
          >
            For any questions or concerns regarding these Terms, please contact
            us at:
          </Typography>
          <Typography variant="body1" sx={{ paddingLeft: "10px" }}>
            <strong>Hems Corporation Services India Limited</strong>{" "}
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

export default TermsConditions;
