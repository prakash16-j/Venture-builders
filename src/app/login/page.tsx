'use client';

import React, { useState } from 'react';
import { 
  Box, 
  Button, 
  Container, 
  TextField, 
  Typography, 
  Alert,
  IconButton,
  InputAdornment,
  CircularProgress,
  Stack,
  Divider,
  Paper
} from '@mui/material';
import { Visibility, VisibilityOff, School, ArrowForward } from '@mui/icons-material';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';

export default function LoginPage() {
  const [username, setUsername] = useState('emilys');
  const [password, setPassword] = useState('emilyspass');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await signIn('credentials', {
        username,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Invalid username or password');
      } else {
        const sessionRes = await fetch('/api/auth/session');
        const session = await sessionRes.json();
        
        if (session) {
          setAuth(session.user, session.accessToken);
          router.push('/dashboard');
        }
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'white' }}>
      {/* Left Panel - Image and Brand */}
      <Box 
        sx={{ 
          flex: { xs: 0, md: 1 }, 
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'center',
          position: 'relative',
          backgroundImage: `linear-gradient(rgba(37, 99, 235, 0.4), rgba(0, 0, 0, 0.6)), url("/study_abroad_side_panel_1777995694387.png")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          p: 8,
          color: 'white'
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 2 }}>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 4 }}>
            <Box 
              sx={{ 
                width: 48, 
                height: 48, 
                bgcolor: '#ffc107', 
                borderRadius: 2, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center'
              }}
            >
              <School sx={{ color: 'black' }} />
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>StudyAbroad</Typography>
          </Stack>
          
          <Typography variant="h2" sx={{ fontWeight: 800, mb: 2, lineHeight: 1.1 }}>
            Unlock Your <br />
            <span style={{ color: '#ffc107' }}>Global Potential</span>
          </Typography>
          <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.8)', fontWeight: 400, maxWidth: 500 }}>
            Join thousands of students achieving their dreams in top universities worldwide.
          </Typography>
        </Box>
        
        <Box sx={{ mt: 'auto', position: 'relative', zIndex: 2 }}>
          <Typography variant="body2" sx={{ opacity: 0.6 }}>
            © 2026 StudyAbroad Platform. All rights reserved.
          </Typography>
        </Box>
      </Box>

      {/* Right Panel - Login Form */}
      <Box 
        sx={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center',
          alignItems: 'center',
          p: { xs: 4, md: 8 },
          bgcolor: '#fafafa'
        }}
      >
        <Container maxWidth="xs" sx={{ p: 0 }}>
          <Box sx={{ mb: 5 }}>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#1e293b', mb: 1 }}>
              Welcome back
            </Typography>
            <Typography color="text.secondary">
              Please enter your credentials to access the admin portal.
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 4, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <TextField
                fullWidth
                label="Username"
                variant="outlined"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                slotProps={{
                  input: { sx: { borderRadius: 3, bgcolor: 'white' } }
                }}
              />
              <TextField
                fullWidth
                label="Password"
                type={showPassword ? 'text' : 'password'}
                variant="outlined"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                slotProps={{
                  input: {
                    sx: { borderRadius: 3, bgcolor: 'white' },
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }
                }}
              />
              
              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Typography variant="body2" color="primary" sx={{ cursor: 'pointer', fontWeight: 600 }}>
                  Forgot password?
                </Typography>
              </Box>

              <Button
                fullWidth
                type="submit"
                variant="contained"
                disabled={loading}
                endIcon={!loading && <ArrowForward />}
                sx={{ 
                  py: 1.8, 
                  borderRadius: 3, 
                  bgcolor: '#1e293b', 
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '1rem',
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#0f172a' },
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign in to account'}
              </Button>
            </Stack>
          </form>

          <Box sx={{ mt: 6 }}>
            <Divider sx={{ mb: 4 }}>
              <Typography variant="body2" color="text.secondary">TEST CREDENTIALS</Typography>
            </Divider>
            <Paper 
              sx={{ 
                p: 2, 
                bgcolor: '#f1f5f9', 
                borderRadius: 3, 
                border: '1px dashed #cbd5e1',
                textAlign: 'center'
              }}
            >
              <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                user: <strong>emilys</strong> | pass: <strong>emilyspass</strong>
              </Typography>
            </Paper>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
