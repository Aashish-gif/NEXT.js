"use client";

import * as React from "react";
import { Box, Button, Drawer, Typography } from "@mui/material";

export default function DrawerPage() {
  const [open, setOpen] = React.useState(false);

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>
        Route: /mui/drawer
      </Typography>
      <Button variant="contained" onClick={() => setOpen(true)}>
        Open Drawer
      </Button>

      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <Box p={2} width={260} role="presentation">
          <Typography variant="h6">I&apos;m a Material UI Drawer</Typography>
          <Typography variant="body2">Click outside to close.</Typography>
        </Box>
      </Drawer>
    </Box>
  );
}
