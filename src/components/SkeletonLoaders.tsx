'use client';

import React from 'react';
import { 
  Box, 
  Grid, 
  Paper, 
  Skeleton, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  Card,
  CardContent,
  Stack,
  Divider
} from '@mui/material';

export const DashboardSkeleton = () => (
  <Grid container spacing={3}>
    {[1, 2, 3, 4].map((i) => (
      <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
        <Paper sx={{ p: 3, borderRadius: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Skeleton variant="circular" width={48} height={48} />
            <Box sx={{ flexGrow: 1 }}>
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="40%" height={32} />
            </Box>
          </Box>
        </Paper>
      </Grid>
    ))}
  </Grid>
);

export const TableSkeleton = ({ rows = 10 }: { rows?: number }) => (
  <TableContainer component={Paper} sx={{ borderRadius: 4, overflow: 'hidden' }}>
    <Table>
      <TableHead sx={{ bgcolor: '#f1f5f9' }}>
        <TableRow>
          <TableCell sx={{ fontWeight: 700 }}><Skeleton variant="text" width={100} /></TableCell>
          <TableCell sx={{ fontWeight: 700 }}><Skeleton variant="text" width={150} /></TableCell>
          <TableCell sx={{ fontWeight: 700 }}><Skeleton variant="text" width={60} /></TableCell>
          <TableCell sx={{ fontWeight: 700 }}><Skeleton variant="text" width={100} /></TableCell>
          <TableCell sx={{ fontWeight: 700 }}><Skeleton variant="text" width={120} /></TableCell>
          <TableCell align="right" sx={{ fontWeight: 700 }}><Skeleton variant="text" width={60} /></TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {Array.from({ length: rows }).map((_, i) => (
          <TableRow key={i}>
            <TableCell>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Skeleton variant="circular" width={40} height={40} />
                <Skeleton variant="text" width={100} />
              </Box>
            </TableCell>
            <TableCell><Skeleton variant="text" width={150} /></TableCell>
            <TableCell><Skeleton variant="text" width={60} /></TableCell>
            <TableCell><Skeleton variant="text" width={100} /></TableCell>
            <TableCell><Skeleton variant="text" width={120} /></TableCell>
            <TableCell align="right">
              <Skeleton variant="circular" width={32} height={32} sx={{ display: 'inline-block' }} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

export const ProductGridSkeleton = ({ count = 8 }: { count?: number }) => (
  <Grid container spacing={3}>
    {Array.from({ length: count }).map((_, i) => (
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={i}>
        <Card sx={{ height: '100%', borderRadius: 4 }}>
          <Skeleton variant="rectangular" height={200} />
          <CardContent>
            <Skeleton variant="text" width="40%" />
            <Skeleton variant="text" width="80%" height={24} sx={{ mt: 1 }} />
            <Skeleton variant="text" width="60%" sx={{ mt: 1 }} />
            <Skeleton variant="text" width="30%" height={32} sx={{ mt: 2 }} />
          </CardContent>
        </Card>
      </Grid>
    ))}
  </Grid>
);

export const DetailSkeleton = () => (
  <Grid container spacing={6}>
    <Grid size={{ xs: 12, md: 6 }}>
      <Skeleton variant="rectangular" height={400} sx={{ borderRadius: 4, mb: 2 }} />
      <Grid container spacing={2}>
        {[1, 2, 3, 4].map((i) => (
          <Grid size={{ xs: 3 }} key={i}>
            <Skeleton variant="rectangular" height={60} sx={{ borderRadius: 2 }} />
          </Grid>
        ))}
      </Grid>
    </Grid>
    <Grid size={{ xs: 12, md: 6 }}>
      <Skeleton variant="text" width="30%" />
      <Skeleton variant="text" width="80%" height={60} sx={{ mb: 2 }} />
      <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
        <Skeleton variant="text" width={100} />
        <Skeleton variant="text" width={100} />
      </Stack>
      <Skeleton variant="text" width="40%" height={48} sx={{ mb: 3 }} />
      <Skeleton variant="rectangular" height={100} sx={{ mb: 4 }} />
      <Divider sx={{ mb: 4 }} />
      <Grid container spacing={2}>
        <Grid size={{ xs: 6 }}><Skeleton variant="text" width="80%" /></Grid>
        <Grid size={{ xs: 6 }}><Skeleton variant="text" width="80%" /></Grid>
      </Grid>
    </Grid>
  </Grid>
);
