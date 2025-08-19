"use client";

import { useEffect, useState } from "react";
import { Box, Typography, Paper } from "@mui/material";

export default function UpdatePostPage({ params }) {
  const [response, setResponse] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`, {
      method: "PUT",
      body: JSON.stringify({
        id: params.id,
        title: "Updated Title",
        body: "This post has been updated using PUT request",
        userId: 1,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((res) => res.json())
      .then((data) => setResponse(data));
  }, [params.id]);

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom color="secondary">
        PUT Request → /api/update/{params.id}
      </Typography>

      {response && (
        <Paper sx={{ p: 2 }}>
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </Paper>
      )}
    </Box>
  );
}
