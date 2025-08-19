"use client";

import { Box, Button, Typography } from "@mui/material";

export default function ButtonPage() {
  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>
        Route: /mui/button
      </Typography>
      <Button variant="contained">Material UI Button</Button>
    </Box>
  );
}

