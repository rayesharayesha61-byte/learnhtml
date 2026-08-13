import React from 'react';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate(); // Hook to navigate programmatically

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1 style={{ color: 'red' }}>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>

      <Button
        variant="contained"
        color="primary"
        onClick={() => navigate('/')} // Redirect to home
        sx={{ mt: 2 }}
      >
        Go Back Home
      </Button>
    </div>
  );
}