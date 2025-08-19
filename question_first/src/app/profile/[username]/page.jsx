"use client";

import { Box, Typography } from "@mui/material";

export default function ProfilePage({ params }) {
  return (
    <Box p={3}>
      <Typography variant="h5">Profile Page: {params.username}</Typography>
    </Box>
  );
}
