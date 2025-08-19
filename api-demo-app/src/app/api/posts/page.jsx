"use client";

import { useEffect, useState } from "react";
import { Box, Typography, Paper } from "@mui/material";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data.slice(0, 5))); // first 5
  }, []);

  return (
    <Box p={3}>
      <Typography variant="h5" gutterBottom color="secondary">
        GET Request → /api/posts
      </Typography>

      {posts.map((post) => (
        <Paper key={post.id} sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6">{post.title}</Typography>
          <Typography variant="body2">{post.body}</Typography>
        </Paper>
      ))}
    </Box>
  );
}
