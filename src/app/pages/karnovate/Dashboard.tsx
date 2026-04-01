import { Users, Building2, Shield, Activity, ArrowRight } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function KarnovateDashboard() {
  const stats = [
    {
      label: "Total Applications",
      value: "12",
      change: "+2 this month",
      icon: Building2,
      color: "primary.main",
    },
    {
      label: "Active Users",
      value: "247",
      change: "+15 this week",
      icon: Users,
      color: "success.main",
    },
    {
      label: "Security Score",
      value: "98%",
      change: "+2% improved",
      icon: Shield,
      color: "secondary.main",
    },
    {
      label: "API Requests",
      value: "1.2M",
      change: "+12% today",
      icon: Activity,
      color: "warning.main",
    },
  ];

  const applications = [
    {
      name: "E-Commerce Dashboard",
      type: "Production Application",
      status: "active",
      users: 1247,
      requests: "450K/day",
    },
    {
      name: "Enterprise Portal App",
      type: "OAuth2/OIDC Application",
      status: "active",
      users: 523,
      requests: "180K/day",
    },
    {
      name: "Mobile App Backend",
      type: "Single Page Application",
      status: "active",
      users: 3891,
      requests: "720K/day",
    },
  ];

  const recentActivity = [
    {
      action: "New application created",
      details: "E-Commerce Dashboard",
      user: "John Doe",
      time: "2 hours ago",
    },
    {
      action: "User permissions updated",
      details: "Marketing Team - 15 users",
      user: "Sarah Johnson",
      time: "4 hours ago",
    },
    {
      action: "Security policy modified",
      details: "Password complexity requirements",
      user: "Michael Chen",
      time: "1 day ago",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700} color="text.primary">
          IAM Dashboard
        </Typography>
        <Typography color="text.secondary">Identity & Access Management Overview</Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      bgcolor: stat.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <stat.icon size={24} color="#fff" />
                  </Box>
                </Box>
                <Typography variant="h4" fontWeight={700} color="text.primary">
                  {stat.value}
                </Typography>
                <Typography variant="subtitle2" color="text.primary" sx={{ mt: 0.5 }}>
                  {stat.label}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                  {stat.change}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <Box sx={{ px: 3, py: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Typography variant="h6" fontWeight={700}>
                Applications
              </Typography>
              <Button
                component={RouterLink}
                to="/karnovate/applications/create"
                variant="contained"
                color="warning"
              >
                Create Application
              </Button>
            </Box>
            <Divider />
            <Stack divider={<Divider />} sx={{ px: 0 }}>
              {applications.map((app) => (
                <Box key={app.name} sx={{ px: 3, py: 2.5 }}>
                  <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 1.5 }}>
                    <Box>
                      <Typography fontWeight={600} color="text.primary">
                        {app.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        {app.type}
                      </Typography>
                    </Box>
                    <Chip label={app.status} color="success" size="small" />
                  </Box>
                  <Stack direction="row" spacing={3} color="text.secondary">
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Users size={16} />
                      <Typography variant="body2">{app.users} users</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Activity size={16} />
                      <Typography variant="body2">{app.requests}</Typography>
                    </Stack>
                  </Stack>
                </Box>
              ))}
            </Stack>
            <Divider />
            <Box sx={{ px: 2, py: 1.5 }}>
              <Button
                component={RouterLink}
                to="/karnovate/apps"
                variant="text"
                color="warning"
                endIcon={<ArrowRight size={16} />}
              >
                View all applications
              </Button>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3, height: "100%" }}>
            <Box sx={{ px: 3, py: 2 }}>
              <Typography variant="h6" fontWeight={700}>
                Recent Activity
              </Typography>
            </Box>
            <Divider />
            <Stack spacing={2} sx={{ px: 3, py: 2 }}>
              {recentActivity.map((activity, index) => (
                <Box key={`${activity.action}-${index}`} sx={{ pb: 2, borderBottom: "1px solid #f1f5f9" }}>
                  <Typography variant="body2" fontWeight={600} color="text.primary" sx={{ mb: 0.5 }}>
                    {activity.action}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {activity.details}
                  </Typography>
                  <Box sx={{ display: "flex", justifyContent: "space-between", color: "text.secondary" }}>
                    <Typography variant="caption">{activity.user}</Typography>
                    <Typography variant="caption">{activity.time}</Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
            <Divider />
            <Box sx={{ px: 2, py: 1.5 }}>
              <Button
                component={RouterLink}
                to="/karnovate/audit"
                variant="text"
                color="warning"
                endIcon={<ArrowRight size={16} />}
              >
                View audit log
              </Button>
            </Box>
          </Card>
        </Grid>
      </Grid>

      <Paper
        sx={{
          mt: 3,
          p: 3,
          borderRadius: 3,
          color: "#fff",
          background: "linear-gradient(90deg, #f97316 0%, #ea580c 100%)",
        }}
      >
        <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
          Quick Actions
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Paper
              component={RouterLink}
              to="/karnovate/applications/create"
              sx={{
                display: "block",
                p: 2,
                borderRadius: 2,
                textDecoration: "none",
                color: "inherit",
                backgroundColor: "rgba(255,255,255,0.12)",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.18)" },
              }}
            >
              <Building2 size={24} />
              <Typography fontWeight={600} sx={{ mt: 1 }}>
                Create Application
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mt: 0.5 }}>
                Register new OAuth2/OIDC app
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper
              component={RouterLink}
              to="/karnovate/employees"
              sx={{
                display: "block",
                p: 2,
                borderRadius: 2,
                textDecoration: "none",
                color: "inherit",
                backgroundColor: "rgba(255,255,255,0.12)",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.18)" },
              }}
            >
              <Users size={24} />
              <Typography fontWeight={600} sx={{ mt: 1 }}>
                Manage Users
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mt: 0.5 }}>
                View and edit user access
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={4}>
            <Paper
              component={RouterLink}
              to="/karnovate/security"
              sx={{
                display: "block",
                p: 2,
                borderRadius: 2,
                textDecoration: "none",
                color: "inherit",
                backgroundColor: "rgba(255,255,255,0.12)",
                "&:hover": { backgroundColor: "rgba(255,255,255,0.18)" },
              }}
            >
              <Shield size={24} />
              <Typography fontWeight={600} sx={{ mt: 1 }}>
                Security Policies
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mt: 0.5 }}>
                Configure security settings
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}
