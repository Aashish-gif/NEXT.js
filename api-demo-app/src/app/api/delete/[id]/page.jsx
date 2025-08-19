"use client";

import { useEffect, useState } from "react";
import { Box, Typography, Paper } from "@mui/material";

export default function DeletePostPage({ params }) {
  const [response, setResponse] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.status === 200) return { message: "Deleted Successfully" };
        return { message: "Error Deleting" };
      })
      .then((data) => setResponse(data));
  }, [params.id]);

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom color="secondary">
        DELETE Request → /api/delete/{params.id}
      </Typography>

      {response && (
        <Paper sx={{ p: 2 }}>
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </Paper>
      )}
    </Box>
  );
}
