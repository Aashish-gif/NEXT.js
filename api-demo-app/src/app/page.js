"use client";

import Link from "next/link";
import { Box, Typography, List, ListItem, ListItemText } from "@mui/material";

export default function Home() {
  const routes = [
    "/api/posts",
    "/api/posts/1",
    "/api/create",
    "/api/update/1",
    "/api/delete/1",
  ];

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom color="primary">
        Next.js API Demo
      </Typography>
      <Typography variant="body1" gutterBottom>
        Routes demonstrating GET, POST, PUT, DELETE with JSONPlaceholder API.
      </Typography>

      <List>
        {routes.map((r) => (
          <ListItem key={r} component={Link} href={r} style={{ textDecoration: "none" }}>
            <ListItemText primary={r} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
