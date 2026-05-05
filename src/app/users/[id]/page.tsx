'use client';

import React, { useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Paper, 
  Grid, 
  Avatar, 
  Button, 
  Divider,
  Stack,
  CircularProgress,
  IconButton
} from '@mui/material';
import { ArrowBack, Mail, Phone, Home, Business, Person, CalendarMonth } from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import { useUserStore } from '@/store/useUserStore';
import { useRouter, useParams } from 'next/navigation';
import { DetailSkeleton } from '@/components/SkeletonLoaders';

export default function UserDetailsPage() {
  const { id } = useParams();
  const { currentUser, loading, fetchUserById } = useUserStore();
  const router = useRouter();

  useEffect(() => {
    if (id) fetchUserById(id as string);
  }, [id, fetchUserById]);

  if (loading || !currentUser) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
        <Navbar />
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <DetailSkeleton />
        </Container>
      </Box>
    );
  }

  const DetailItem = ({ icon, label, value }: { icon: any, label: string, value: string }) => (
    <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
      <Box sx={{ color: 'primary.main', display: 'flex', alignItems: 'center' }}>
        {icon}
      </Box>
      <Box>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', fontWeight: 600 }}>
          {label}
        </Typography>
        <Typography variant="body1" sx={{ fontWeight: 500 }}>
          {value}
        </Typography>
      </Box>
    </Stack>
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => router.back()}
          sx={{ mb: 4 }}
        >
          Back to Users
        </Button>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 4, textAlign: 'center', borderRadius: 4 }}>
              <Avatar 
                src={currentUser.image} 
                sx={{ width: 150, height: 150, margin: '0 auto 24px', border: '4px solid #f1f5f9' }} 
              />
              <Typography variant="h5" sx={{ fontWeight: 800 }} gutterBottom>
                {currentUser.firstName} {currentUser.lastName}
              </Typography>
              <Typography variant="body1" color="text.secondary" gutterBottom>
                {currentUser.email}
              </Typography>
              <Typography variant="body2" sx={{ mt: 2, px: 2, py: 0.5, bgcolor: 'primary.light', color: 'white', borderRadius: 10, display: 'inline-block' }}>
                Admin User
              </Typography>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            <Paper sx={{ p: 4, borderRadius: 4 }}>
              <Typography variant="h6" sx={{ mb: 4, fontWeight: 700 }}>
                Personal Information
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <DetailItem icon={<Person />} label="Full Name" value={`${currentUser.firstName} ${currentUser.lastName}`} />
                  <DetailItem icon={<Mail />} label="Email Address" value={currentUser.email} />
                  <DetailItem icon={<Phone />} label="Phone Number" value={currentUser.phone} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <DetailItem icon={<CalendarMonth />} label="Birth Date" value={(currentUser as any).birthDate} />
                  <DetailItem icon={<Business />} label="Company" value={currentUser.company.name} />
                  <DetailItem icon={<Home />} label="Address" value={(currentUser as any).address?.address + ', ' + (currentUser as any).address?.city} />
                </Grid>
              </Grid>
              
              <Divider sx={{ my: 4 }} />
              
              <Typography variant="h6" sx={{ mb: 4, fontWeight: 700 }}>
                Employment Details
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <DetailItem icon={<Business />} label="Department" value={(currentUser as any).company?.department} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <DetailItem icon={<Person />} label="Title" value={(currentUser as any).company?.title} />
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
