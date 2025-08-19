"use client";

import * as React from "react";
import { Box, Tabs, Tab, Typography } from "@mui/material";

export default function TabsPage() {
  const [value, setValue] = React.useState(0);

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>
        Route: /mui/navigation/tabs
      </Typography>

      <Tabs value={value} onChange={(_, v) => setValue(v)} aria-label="tabs example">
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
      </Tabs>

      <Box mt={2}>
        <Typography>Selected tab index: {value}</Typography>
      </Box>
    </Box>
  );
}
