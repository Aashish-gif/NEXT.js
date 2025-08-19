"use client";

import { Box, Typography } from "@mui/material";

export default function TypographyPage() {
  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>
        Route: /mui/typography
      </Typography>

      <Typography variant="h1">h1. Heading</Typography>
      <Typography variant="h2">h2. Heading</Typography>
      <Typography variant="h3">h3. Heading</Typography>
      <Typography variant="subtitle1">Subtitle 1</Typography>
      <Typography variant="body1">Body 1 text paragraph.</Typography>
      <Typography variant="caption">Caption text</Typography>
    </Box>
  );
}
