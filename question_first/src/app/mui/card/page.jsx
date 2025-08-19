"use client";

import { Box, Card, CardContent, CardActions, Button, Typography } from "@mui/material";

export default function CardPage() {
  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom>
        Route: /mui/card
      </Typography>

      <Card sx={{ maxWidth: 420 }}>
        <CardContent>
          <Typography gutterBottom variant="h6">
            MUI Card Title
          </Typography>
          <Typography variant="body2">
            This is a simple Material UI Card example.
          </Typography>
        </CardContent>
        <CardActions>
          <Button size="small">Share</Button>
          <Button size="small">Learn More</Button>
        </CardActions>
      </Card>
    </Box>
  );
}
