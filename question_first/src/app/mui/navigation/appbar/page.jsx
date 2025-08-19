"use client";

import { AppBar, Toolbar, IconButton, Typography, Box } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

export default function AppBarPage() {
  return (
    <Box>
      <Typography variant="h5" sx={{ p: 3 }}>
        Route: /mui/navigation/appbar
      </Typography>

      <AppBar position="static">
        <Toolbar>
          <IconButton edge="start" aria-label="menu" sx={{ mr: 2 }} color="inherit">
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Demo AppBar
          </Typography>
        </Toolbar>
      </AppBar>

      <Box p={3}>
        <Typography>Below the AppBar content.</Typography>
      </Box>
    </Box>
  );
}
