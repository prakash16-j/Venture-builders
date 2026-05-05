'use client';

import React, { useEffect, useState } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  TextField, 
  InputAdornment, 
  Select, 
  MenuItem, 
  FormControl, 
  InputLabel,
  Rating,
  Stack,
  Pagination,
  CircularProgress,
  Button
} from '@mui/material';
import { Search, FilterList } from '@mui/icons-material';
import Navbar from '@/components/Navbar';
import { useProductStore } from '@/store/useProductStore';
import Link from 'next/link';
import { ProductGridSkeleton } from '@/components/SkeletonLoaders';

export default function ProductsPage() {
  const { products, categories, total, loading, fetchProducts, fetchCategories } = useProductStore();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const limit = 12;

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts(limit, (page - 1) * limit, search, category);
  }, [page, search, category, fetchProducts]);

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8fafc' }}>
      <Navbar />
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 4 }}>
          Product Catalog
        </Typography>

        <Paper sx={{ p: 3, mb: 4, borderRadius: 4, boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)' }}>
          <Grid container spacing={3} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <TextField
                fullWidth
                placeholder="Search products..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search />
                      </InputAdornment>
                    ),
                  }
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormControl fullWidth>
                <InputLabel id="category-label">Category</InputLabel>
                <Select
                  labelId="category-label"
                  value={category}
                  label="Category"
                  onChange={(e) => { setCategory(e.target.value); setPage(1); }}
                >
                  <MenuItem value="">All Categories</MenuItem>
                  {categories.map((cat) => (
                    <MenuItem key={cat} value={cat} sx={{ textTransform: 'capitalize' }}>
                      {cat.replace('-', ' ')}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 2 }}>
              <Button 
                fullWidth 
                variant="outlined" 
                startIcon={<FilterList />}
                onClick={() => { setSearch(''); setCategory(''); setPage(1); }}
              >
                Clear
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {loading ? (
          <ProductGridSkeleton count={12} />
        ) : products.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant="h6" color="text.secondary">No products found</Typography>
          </Box>
        ) : (
          <>
            <Grid container spacing={3}>
              {products.map((product) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
                  <Card 
                    component={Link}
                    href={`/products/${product.id}`}
                    sx={{ 
                      height: '100%', 
                      display: 'flex', 
                      flexDirection: 'column',
                      textDecoration: 'none',
                      transition: 'transform 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                      }
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={product.thumbnail}
                      alt={product.title}
                      sx={{ objectFit: 'contain', p: 2, bgcolor: '#f1f5f9' }}
                    />
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="caption" color="primary" sx={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>
                        {product.category}
                      </Typography>
                      <Typography variant="h6" sx={{ mt: 1, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical' }}>
                        {product.title}
                      </Typography>
                      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 1 }}>
                        <Rating value={product.rating} precision={0.5} size="small" readOnly />
                        <Typography variant="body2" color="text.secondary">({product.rating})</Typography>
                      </Stack>
                      <Typography variant="h5" color="primary" sx={{ mt: 2, fontWeight: 800 }}>
                        ${product.price}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
              <Pagination 
                count={Math.ceil(total / limit)} 
                page={page} 
                onChange={handlePageChange} 
                color="primary" 
                size="large"
              />
            </Box>
          </>
        )}
      </Container>
    </Box>
  );
}

// Wrapping in Paper for the search section
import { Paper } from '@mui/material';
