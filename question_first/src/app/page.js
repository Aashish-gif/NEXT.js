"use client";

import Link from "next/link";
import { Box, Typography, List, ListItem, ListItemText } from "@mui/material";

export default function Home() {
  const routes = [
    "/mui/drawer",
    "/mui/button",
    "/mui/card",
    "/mui/dialog",
    "/mui/typography",
    "/mui/navigation/appbar",
    "/mui/navigation/tabs",
    "/profile/jenil",
    "/blog/101",
  ];

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Next.js + MUI Routes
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
