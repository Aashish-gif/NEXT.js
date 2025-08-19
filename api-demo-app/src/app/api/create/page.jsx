"use client";

import { useEffect, useState } from "react";
import { Box, Typography, Paper } from "@mui/material";

export default function CreatePostPage() {
  const [response, setResponse] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify({
        title: "Hello",
        body: "Next.js API test",
        userId: 1,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((res) => res.json())
      .then((data) => setResponse(data));
  }, []);

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom color="secondary">
        POST Request → /api/create
      </Typography>

      {response && (
        <Paper sx={{ p: 2 }}>
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </Paper>
      )}
    </Box>
  );
}
