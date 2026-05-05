'use client';

import React, { useEffect, useState } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Paper, 
  Button, 
  Rating, 
  Stack, 
  Divider,
  Chip,
  CircularProgress
} from '@mui/material';
import { ArrowBack, ShoppingCart, LocalShipping, Security, Inventory } from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import { useProductStore } from '@/store/useProductStore';
import { useRouter, useParams } from 'next/navigation';
import { DetailSkeleton } from '@/components/SkeletonLoaders';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { currentProduct, loading, fetchProductById } = useProductStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (id) fetchProductById(id as string);
  }, [id, fetchProductById]);

  if (loading || !currentProduct) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
        <Navbar />
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
          <DetailSkeleton />
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
      <Navbar />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => router.back()}
          sx={{ mb: 4 }}
        >
          Back to Products
        </Button>

        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box>
              <Paper sx={{ p: 4, borderRadius: 4, bgcolor: 'white', mb: 2 }}>
                <Box 
                  component="img"
                  src={(currentProduct.images && currentProduct.images[selectedImage]) || currentProduct.thumbnail}
                  alt={currentProduct.title}
                  sx={{ width: '100%', height: 400, objectFit: 'contain' }}
                />
              </Paper>
              <Grid container spacing={2}>
                {currentProduct.images && currentProduct.images.map((img, index) => (
                  <Grid size={{ xs: 3 }} key={index}>
                    <Paper 
                      onClick={() => setSelectedImage(index)}
                      sx={{ 
                        p: 1, 
                        cursor: 'pointer', 
                        border: selectedImage === index ? '2px solid #2563eb' : '2px solid transparent',
                        borderRadius: 2
                      }}
                    >
                      <Box 
                        component="img"
                        src={img}
                        sx={{ width: '100%', height: 60, objectFit: 'contain' }}
                      />
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Box>
              <Typography variant="caption" color="primary" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: 2 }}>
                {currentProduct.category}
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 800, mt: 1, mb: 2 }}>
                {currentProduct.title}
              </Typography>
              <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 3 }}>
                <Rating value={currentProduct.rating} precision={0.5} readOnly />
                <Typography variant="body1" color="text.secondary">({currentProduct.rating} Rating)</Typography>
              </Stack>
              <Typography variant="h4" color="primary" sx={{ fontWeight: 800, mb: 3 }}>
                ${currentProduct.price}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
                {currentProduct.description}
              </Typography>

              <Divider sx={{ mb: 4 }} />

              <Grid container spacing={2} sx={{ mb: 4 }}>
                <Grid size={{ xs: 6 }}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Inventory color="action" />
                    <Typography variant="body2">Stock: <strong>{(currentProduct as any).stock}</strong></Typography>
                  </Stack>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <LocalShipping color="action" />
                    <Typography variant="body2">Free Delivery</Typography>
                  </Stack>
                </Grid>
              </Grid>

              <Stack direction="row" spacing={2}>
                <Button variant="contained" size="large" startIcon={<ShoppingCart />} sx={{ px: 4, py: 1.5, borderRadius: 2 }}>
                  Add to Cart
                </Button>
                <Button variant="outlined" size="large" sx={{ px: 4, py: 1.5, borderRadius: 2 }}>
                  Buy Now
                </Button>
              </Stack>

              <Box sx={{ mt: 6, p: 3, bgcolor: '#f1f5f9', borderRadius: 4 }}>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <Security sx={{ fontSize: 20, color: 'text.secondary' }} />
                    <Typography variant="body2">1 Year Brand Warranty</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <LocalShipping sx={{ fontSize: 20, color: 'text.secondary' }} />
                    <Typography variant="body2">7 Days Return Policy</Typography>
                  </Stack>
                </Stack>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
