'use client';

import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Paper, 
  Button,
  Stack,
  Avatar,
  useTheme
} from '@mui/material';
import { 
  Group, 
  ShoppingBag, 
  TrendingUp, 
  AccessTime, 
  ArrowForward, 
  Notifications,
  Star
} from '@mui/icons-material';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  Cell 
} from 'recharts';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { DashboardSkeleton } from '@/components/SkeletonLoaders';
import { useUserStore } from '@/store/useUserStore';
import { useProductStore } from '@/store/useProductStore';

// Mock data for charts
const applicationData = [
  { name: 'Jan', value: 40 },
  { name: 'Feb', value: 30 },
  { name: 'Mar', value: 60 },
  { name: 'Apr', value: 45 },
  { name: 'May', value: 80 },
  { name: 'Jun', value: 95 },
];

const categoryData = [
  { name: 'Tech', value: 45, color: '#3b82f6' },
  { name: 'Books', value: 30, color: '#8b5cf6' },
  { name: 'Gear', value: 25, color: '#ec4899' },
  { name: 'Other', value: 15, color: '#f59e0b' },
];

export default function DashboardPage() {
  const { total: usersTotal, loading: usersLoading, fetchUsers } = useUserStore();
  const { total: productsTotal, loading: productsLoading, fetchProducts } = useProductStore();
  const loading = usersLoading || productsLoading;
  const theme = useTheme();

  // Fetch data on mount
  React.useEffect(() => {
    fetchUsers(1, 0);
    fetchProducts(1, 0);
  }, [fetchUsers, fetchProducts]);

  const stats = [
    { 
      title: 'Total Students', 
      value: usersTotal?.toString() || '0', 
      icon: <Group sx={{ fontSize: 28 }} />, 
      gradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
      link: '/users' 
    },
    { 
      title: 'Active Products', 
      value: productsTotal?.toString() || '0', 
      icon: <ShoppingBag sx={{ fontSize: 28 }} />, 
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #2dd4bf 100%)',
      link: '/products' 
    },
    { 
      title: 'Success Rate', 
      value: '94%', 
      icon: <TrendingUp sx={{ fontSize: 28 }} />, 
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
      link: '#' 
    },
    { 
      title: 'Avg. Response', 
      value: '2.4h', 
      icon: <AccessTime sx={{ fontSize: 28 }} />, 
      gradient: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
      link: '#' 
    },
  ];

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f1f5f9' }}>
        <Navbar />
        <Container maxWidth="xl" sx={{ mt: 4 }}>
          <DashboardSkeleton />
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f1f5f9' }}>
      <Navbar />
      <Container maxWidth="xl" sx={{ mt: 4, mb: 6 }}>
        {/* Welcome Header */}
        <Box sx={{ mb: 5, display: 'flex', sx: { justifyContent: 'space-between', alignItems: 'flex-end' } }}>
          <Box>
            <Typography variant="h3" sx={{ fontWeight: 900, color: '#1e293b', letterSpacing: '-1px' }}>
              Dashboard
            </Typography>
            <Typography variant="h6" sx={{ color: '#64748b', fontWeight: 400 }}>
              Welcome back, here's what's happening today.
            </Typography>
          </Box>
          <Button 
            variant="contained" 
            startIcon={<Notifications />}
            sx={{ 
              borderRadius: 3, 
              px: 3, 
              py: 1.2, 
              bgcolor: 'white', 
              color: '#1e293b',
              fontWeight: 700,
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              '&:hover': { bgcolor: '#f8fafc' },
              ml: 'auto'
            }}
          >
            12 Notifications
          </Button>
        </Box>

        {/* Stats Grid */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Paper 
                component={Link}
                href={stat.link}
                sx={{ 
                  p: 3, 
                  borderRadius: 5, 
                  background: stat.gradient,
                  color: 'white',
                  textDecoration: 'none',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'block',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.15)',
                  },
                }}
              >
                <Box 
                  sx={{ 
                    position: 'absolute', 
                    top: -20, 
                    right: -20, 
                    width: 100, 
                    height: 100, 
                    borderRadius: '50%', 
                    background: 'rgba(255, 255, 255, 0.12)',
                    zIndex: 0
                  }} 
                />
                
                <Stack direction="row" spacing={2} sx={{ alignItems: 'center', position: 'relative', zIndex: 1 }}>
                  <Box 
                    sx={{ 
                      p: 1.5, 
                      bgcolor: 'rgba(255, 255, 255, 0.2)', 
                      borderRadius: 3, 
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, opacity: 0.9, lineHeight: 1.2 }}>
                      {stat.title}
                    </Typography>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>
                      {stat.value}
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Charts Section */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <Paper sx={{ p: 4, borderRadius: 5, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
              <Typography variant="h6" sx={{ mb: 4, fontWeight: 800, color: '#1e293b' }}>Application Growth</Typography>
              <Box sx={{ height: 350, width: '100%' }}>
                <ResponsiveContainer>
                  <LineChart data={applicationData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} dx={-10} />
                    <Tooltip 
                      contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#6366f1" 
                      strokeWidth={4} 
                      dot={{ r: 6, fill: '#6366f1', strokeWidth: 3, stroke: 'white' }} 
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </Paper>
          </Grid>
          
          <Grid size={{ xs: 12, lg: 4 }}>
            <Paper sx={{ p: 4, borderRadius: 5, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', height: '100%' }}>
              <Typography variant="h6" sx={{ mb: 4, fontWeight: 800, color: '#1e293b' }}>Product Distribution</Typography>
              <Box sx={{ height: 350, width: '100%' }}>
                <ResponsiveContainer>
                  <BarChart data={categoryData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b' }} />
                    <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: 12, border: 'none' }} />
                    <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </Paper>
          </Grid>

          {/* Activity Feed */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Paper sx={{ p: 4, borderRadius: 5, boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 4 }}>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1e293b' }}>Recent Activity</Typography>
                <Button variant="text" endIcon={<ArrowForward />}>View All</Button>
              </Stack>
              <Stack spacing={3}>
                {[
                  { name: 'Emily Selman', action: 'applied for Yale University', time: '2 mins ago', icon: <Star sx={{ color: '#f59e0b' }} /> },
                  { name: 'Product Stock', action: 'updated for MacBook Air M3', time: '15 mins ago', icon: <ShoppingBag sx={{ color: '#3b82f6' }} /> },
                  { name: 'New Student', action: 'registered from India', time: '1 hour ago', icon: <Group sx={{ color: '#10b981' }} /> },
                ].map((item, i) => (
                  <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: '#f1f5f9', color: '#1e293b' }}>{item.icon}</Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>{item.name}</Typography>
                      <Typography variant="body2" color="text.secondary">{item.action}</Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600 }}>{item.time}</Typography>
                  </Box>
                ))}
              </Stack>
            </Paper>
          </Grid>

          {/* Quick Actions */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Paper 
              sx={{ 
                p: 4, 
                borderRadius: 5, 
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', 
                height: '100%',
                background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                color: 'white'
              }}
            >
              <Typography variant="h6" sx={{ mb: 4, fontWeight: 800 }}>Quick Actions</Typography>
              <Stack spacing={2}>
                <Button 
                  fullWidth 
                  variant="contained" 
                  component={Link}
                  href="/users"
                  sx={{ 
                    py: 2, 
                    borderRadius: 3, 
                    bgcolor: 'rgba(255, 255, 255, 0.1)', 
                    justifyContent: 'flex-start',
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.2)' }
                  }}
                >
                  Verify New Students
                </Button>
                <Button 
                  fullWidth 
                  variant="contained" 
                  component={Link}
                  href="/products"
                  sx={{ 
                    py: 2, 
                    borderRadius: 3, 
                    bgcolor: 'rgba(255, 255, 255, 0.1)', 
                    justifyContent: 'flex-start',
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.2)' }
                  }}
                >
                  Manage Product Inventory
                </Button>
                <Button 
                  fullWidth 
                  variant="contained" 
                  sx={{ 
                    py: 2, 
                    borderRadius: 3, 
                    bgcolor: '#ffc107', 
                    color: '#000',
                    fontWeight: 700,
                    '&:hover': { bgcolor: '#ffb300' }
                  }}
                >
                  Generate Monthly Report
                </Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
