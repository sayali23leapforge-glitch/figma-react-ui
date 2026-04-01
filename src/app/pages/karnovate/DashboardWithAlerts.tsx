import { Link } from "react-router";
import {
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  Paper,
  Stack,
  Typography,
  Avatar,
} from "@mui/material";
import {
  Bell,
  Plus,
  Users,
  Activity,
  Server,
  User,
  CheckCircle,
  AlertTriangle,
  X,
} from "lucide-react";
import { LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export function DashboardWithAlerts() {
  const lineData = [
    { name: "Sep", value: 2400 },
    { name: "Oct", value: 2210 },
    { name: "Nov", value: 2290 },
    { name: "Dec", value: 2000 },
    { name: "Jan", value: 2181 },
    { name: "Feb", value: 2500 },
    { name: "Mar", value: 2847 },
  ];

  const pieData = [
    { name: "IAM Admin", value: 42, color: "#3B82F6" },
    { name: "HRM Suite", value: 28, color: "#8B5CF6" },
    { name: "CRM Platform", value: 18, color: "#10B981" },
    { name: "Analytics Hub", value: 12, color: "#F59E0B" },
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "grey.50" }}>
      <Box sx={{ width: 260, bgcolor: "grey.900", color: "common.white", display: { xs: "none", md: "flex" }, flexDirection: "column" }}>
        <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ width: 40, height: 40, bgcolor: "warning.main", borderRadius: 2, display: "grid", placeItems: "center" }}>
              K
            </Box>
            <Box>
              <Typography fontWeight={600}>Karnovate</Typography>
              <Typography variant="caption" color="grey.400">
                Enterprise Suite
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ bgcolor: "success.dark", px: 1.5, py: 1, borderRadius: 2 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "success.light", borderRadius: "50%" }} />
            <Typography variant="caption" color="success.light">
              Production
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={{ width: 32, height: 32, bgcolor: "warning.main", borderRadius: "50%", display: "grid", placeItems: "center" }}>
              IA
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                IAM Admin
              </Typography>
              <Typography variant="caption" color="grey.400">
                Identity & Access
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ px: 2, py: 3, flex: 1 }}>
          <Stack spacing={1}>
            <Button component={Link} to="/karnovate" color="inherit" sx={{ justifyContent: "space-between", bgcolor: "grey.800" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Activity size={16} />
                <Typography variant="body2">Dashboard</Typography>
              </Stack>
              <Chip label="12" size="small" color="primary" />
            </Button>
            <Typography variant="caption" color="grey.500" sx={{ px: 2, pt: 2 }}>
              CORE MANAGEMENT
            </Typography>
            <Button component={Link} to="/karnovate/tenants" color="inherit" sx={{ justifyContent: "flex-start" }}>
              <Server size={16} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                Tenants
              </Typography>
            </Button>
            <Button component={Link} to="/karnovate/users" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <User size={16} />
                <Typography variant="body2">Users</Typography>
              </Stack>
              <Chip label="247" size="small" />
            </Button>
          </Stack>
        </Box>

        <Box sx={{ p: 2, borderTop: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop" sx={{ width: 40, height: 40 }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                Michael Chen
              </Typography>
              <Typography variant="caption" color="grey.400">
                Super Admin
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 4, py: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h5" fontWeight={700}>
                Welcome back, Michael!
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Here's what's happening with your enterprise today.
              </Typography>
            </Box>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <IconButton size="small" sx={{ position: "relative" }}>
                <Bell size={18} />
                <Box sx={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, bgcolor: "error.main", borderRadius: "50%" }} />
              </IconButton>
              <Button variant="contained" color="warning" startIcon={<Plus size={16} />}>
                New Tenant
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ px: 4, pt: 3 }}>
          <Paper variant="outlined" sx={{ p: 2.5, borderLeft: "4px solid", borderColor: "warning.main", bgcolor: "warning.light", mb: 2 }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <AlertTriangle size={18} />
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={700}>System Maintenance Scheduled</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  Scheduled maintenance will occur on Sunday, January 28, 2024 from 2:00 AM EST to 8:00 AM EST. Some services may be temporarily unavailable.
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Button size="small" variant="outlined">
                    View Details
                  </Button>
                  <Button size="small" variant="text">
                    Dismiss
                  </Button>
                </Stack>
              </Box>
              <IconButton size="small">
                <X size={16} />
              </IconButton>
            </Stack>
          </Paper>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            {[
              {
                title: "New Feature Available",
                desc: "Analytics Hub now includes predictive intelligence powered by machine learning.",
                color: "info.light",
              },
              {
                title: "Access Request Approved",
                desc: "Your request for CRM Platform access has been approved.",
                color: "success.light",
              },
            ].map((banner) => (
              <Grid item xs={12} md={6} key={banner.title}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: banner.color }}>
                  <Stack direction="row" spacing={1.5} alignItems="flex-start">
                    <CheckCircle size={18} />
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={700}>{banner.title}</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {banner.desc}
                      </Typography>
                      <Button size="small">Learn More →</Button>
                    </Box>
                    <IconButton size="small">
                      <X size={16} />
                    </IconButton>
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box sx={{ px: 4 }}>
          <Grid container spacing={3} sx={{ mb: 3 }}>
            {[
              { label: "Active Users", value: "2,847", icon: Users, chip: "+12%", color: "success" },
              { label: "Active Products", value: "6", icon: Activity, chip: "-8%", color: "error" },
              { label: "Open Tickets", value: "142", icon: Activity, chip: "+24%", color: "success" },
              { label: "System Uptime", value: "98.7%", icon: CheckCircle, chip: "+5%", color: "success" },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <Grid item xs={12} md={3} key={stat.label}>
                  <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                      <Box sx={{ width: 40, height: 40, bgcolor: "grey.100", borderRadius: 2, display: "grid", placeItems: "center" }}>
                        <Icon size={18} />
                      </Box>
                      <Chip label={stat.chip} size="small" color={stat.color as any} />
                    </Stack>
                    <Typography variant="h5" fontWeight={700}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>

          <Grid container spacing={3} sx={{ pb: 4 }}>
            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  User Growth Trend
                </Typography>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={lineData}>
                    <Line type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Product Usage Distribution
                </Typography>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={80}>
                      {pieData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}
