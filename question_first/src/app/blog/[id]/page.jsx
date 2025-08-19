"use client";

import { Box, Typography } from "@mui/material";

export default function BlogPostPage({ params }) {
  return (
    <Box p={3}>
      <Typography variant="h5">Blog Post ID: {params.id}</Typography>
    </Box>
  );
}
