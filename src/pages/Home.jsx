import { Box, Stack, Typography } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import { GoPeople } from "react-icons/go";
import "./Home.css";

function Home() {
  return (
    <Box
      sx={{
        px: { xs: 3, sm: 5, md: 8 },
        py: 8,
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: 38, sm: 52, md: 68 },
          fontWeight: 800,
          lineHeight: 1.15,
          letterSpacing:0.5,
          color: "#172033",
        }}
      >
        All Your Contacts <br />
        in 
        <Typography component="span" sx={{ color: "#0353F0", fontSize: { xs: 38, sm: 52, md: 68 },
          fontWeight: 800,}}> One Place.</Typography>
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: "#555555",
          fontSize: { xs: 16, md: 18 },
          lineHeight: 1.8,
          maxWidth: "500px",
          mt: 3,
        }}
      >
        Keep your connections organized, accessible and all in one place.
      </Typography>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          mt: 4,
          justifyContent: "center",
        }}
      >
        <Link className="home-viewBtn" to="/my-contacts">
          <GoPeople size={21} />
          View All Contacts
        </Link>

        <Link className="home-addBtn" to="/add-contact">
          + Add Contact
        </Link>
      </Stack>
    </Box>
  );
}

export default Home;
