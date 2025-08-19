"use client";

import { useEffect, useState } from "react";
import { Box, Typography, Paper } from "@mui/material";

export default function SinglePostPage({ params }) {
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${params.id}`)
      .then((res) => res.json())
      .then((data) => setPost(data));
  }, [params.id]);

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom color="secondary">
        GET Request → /api/posts/{params.id}
      </Typography>

      {post && (
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6">{post.title}</Typography>
          <Typography variant="body2">{post.body}</Typography>
        </Paper>
      )}
    </Box>
  );
}
