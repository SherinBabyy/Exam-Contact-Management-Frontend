import {
  Avatar,
  Button,
  Card,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import axios from "axios";
import React from "react";
import { toast } from "react-toastify";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { Link } from "react-router-dom";

function ContactCard({ contactDetails, getData }) {
  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `https://exam-contact-management-backend.onrender.com/contacts/${id}`,
      );

      if (apiResponse.status === 200) {
        toast.success("Successfully deleted!");
        getData();
      } else {
        toast.error("Failed to delete!");
      }
    } catch (error) {
      console.log(error);
      toast.error("Api call Failed!");
    }
  };

  return (
    <Grid container spacing={3}>
      {contactDetails.map((eachContact) => (
        <Grid key={eachContact.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <Card
            sx={{
              p: 3,
              border: "1px solid #e0e0e0",
              borderRadius: "14px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.04)",
              height: "100%",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Avatar
              sx={{
                width: 56,
                height: 56,
                bgcolor: "#EDF3FF",
                color: "#0353F0",
                fontSize: 22,
                fontWeight: 700,
                mb: 2,
              }}
            >
              {eachContact?.name
              .slice(0, 1)
              .toUpperCase()}
            </Avatar>

            <Typography
              sx={{
                fontSize: 20,
                fontWeight: 700,
                color: "#172033",
                overflowWrap: "anywhere",
              }}
            >
              {eachContact?.name}
            </Typography>

            <Typography
              sx={{
                fontSize: 14,
                color: "#666666",
                mt: 0.5,
              }}
            >
              {eachContact?.relation}
            </Typography>

            <Stack
              direction="row"
              spacing={1.5}
              sx={{
                alignItems: "center",
                mt: 3,
                mb: 3,
                flexGrow: 1,
              }}
            >
              <FiPhone size={17} color="#0353F0" />

              <Typography
                sx={{
                  fontSize: 15,
                  color: "#555555",
                }}
              >
                {eachContact?.phone}
              </Typography>
            </Stack>

            <Stack
              direction="row"
              spacing={1.5}
              sx={{ alignItems: "center", mb: 2 }}
            >
              <FiMail size={17} color="#0353F0" />

              <Typography sx={{ fontSize: 14, color: "#555555" }}>
                {eachContact.email}
              </Typography>
            </Stack>

            <Stack
              direction="row"
              spacing={1.5}
              sx={{ alignItems: "center", mb: 3 }}
            >
              <FiMapPin size={17} color="#0353F0" />

              <Typography sx={{ fontSize: 14, color: "#555555" }}>
                {eachContact.address}
              </Typography>
            </Stack>

            <Divider sx={{ mb: 2 }} />

            <Stack direction="row" spacing={1.5}>
              <Button
                component={Link}
                to={`/${eachContact.id}/edit-contact`}
                variant="contained"
                fullWidth
                disableElevation
                sx={{
                  color: "#ffffff",
                  bgcolor: "#0353F0",
                  borderRadius: "6px",
                  fontWeight: 600,
                  textTransform: "none",
                  py: 1,
                  "&:hover": {
                    bgcolor: "#0242C0",
                  },
                }}
              >
                Edit
              </Button>

              <Button
                variant="outlined"
                color="error"
                fullWidth
                onClick={() => onDeleteClick(eachContact.id)}
                sx={{
                  borderRadius: "6px",
                  fontWeight: 600,
                  py: 1,
                }}
              >
                Delete
              </Button>
            </Stack>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default ContactCard;
