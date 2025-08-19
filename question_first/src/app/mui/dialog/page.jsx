"use client";

import * as React from "react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
} from "@mui/material";

export default function DialogPage() {
  const [open, setOpen] = React.useState(false);

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>
        Route: /mui/dialog
      </Typography>

      <Button variant="contained" onClick={() => setOpen(true)}>
        Open Dialog
      </Button>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Simple Dialog</DialogTitle>
        <DialogContent>
          <Typography>Hi from a Material UI Dialog!</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
