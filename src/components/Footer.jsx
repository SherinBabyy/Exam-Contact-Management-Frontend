import { Box, Stack, Typography, Divider } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import { RiContactsBook3Line } from "react-icons/ri";
import "./Footer.css";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#0353F0",
        color: "#ffffff",
        px: { xs: 3, md: 8 },
        py: 5,
      }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={4}
        sx={{ justifyContent: "space-between" }}
      >
        <Box sx={{ maxWidth: 380 }}>
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", mb: 2 }}
          >
            <RiContactsBook3Line size={30} />

            <Typography
              sx={{
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              ContactDiary
            </Typography>
          </Stack>

          <Typography sx={{ color: "#e2ebff", mb: 1 }}>
            Your personal contact management system.
          </Typography>

          <Typography
            sx={{
              color: "#e2ebff",
              fontSize: 14,
              lineHeight: 1.8,
            }}
          >
            Keep your connections organized and the people who matter closer.
          </Typography>
        </Box>

        <Box sx={{ minWidth: 180 }}>
          <Typography
            sx={{
              fontSize: 18,
              fontWeight: 600,
              mb: 2,
            }}
          >
            Quick Links
          </Typography>

          <Stack spacing={1.5}>
            <Link to="/" className="footer-link">
              Home
            </Link>

            <Link to="/my-contacts" className="footer-link">
              My Contacts
            </Link>

            <Link to="/add-contact" className="footer-link">
              Add Contact
            </Link>
          </Stack>
        </Box>
      </Stack>

      <Divider
        sx={{
          my: 4,
          borderColor: "rgba(255,255,255,0.25)",
        }}
      />

      <Typography sx={{ fontSize: 13, color: "#e2ebff", textAlign: "center" }}>
        © ContactDiary.All rights reserved.
      </Typography>
    </Box>
  );
}

export default Footer;
