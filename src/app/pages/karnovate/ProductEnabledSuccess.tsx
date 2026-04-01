import { CheckCircle, Settings, Users, BarChart3, Lightbulb } from "lucide-react";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function ProductEnabledSuccess() {
  const configurationSummary = [
    { title: "Database Schema Created", desc: "12 tables initialized successfully" },
    { title: "Default Permissions Set", desc: "HR Manager, HR Staff, and Employee roles configured" },
    { title: "IAM Integration Complete", desc: "User authentication and SSO enabled" },
    { title: "Email Notifications Active", desc: "SMTP configured and tested" },
    { title: "Admin Notifications Sent", desc: "247 administrators notified" },
  ];

  const nextSteps = [
    { num: 1, title: "Configure Product Settings", desc: "Customize features for your organization" },
    { num: 2, title: "Assign User Roles", desc: "Give employees access to HRM features" },
    { num: 3, title: "Import Employee Data", desc: "Bulk import existing employee records" },
    { num: 4, title: "Set Up Workflows", desc: "Configure leave, payroll, and review processes" },
  ];

  const quickActions = [
    {
      title: "Configure Settings",
      desc: "Customize product features and permissions",
      icon: Settings,
      path: "/karnovate/product-access-management",
      color: "#DBEAFE",
      iconColor: "#2563EB",
    },
    {
      title: "Manage Users",
      desc: "Assign roles and permissions to users",
      icon: Users,
      path: "/karnovate/users",
      color: "#EDE9FE",
      iconColor: "#7C3AED",
    },
    {
      title: "Go to HRM Dashboard",
      desc: "Start managing your workforce",
      icon: BarChart3,
      path: "/karnovate/hrm-dashboard",
      color: "#DCFCE7",
      iconColor: "#16A34A",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#111827">
            Product Enabled Successfully
          </Typography>
          <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
            <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">
              Home
            </Link>
            <Link component={RouterLink} to="/karnovate/apps" underline="hover" color="#2563EB">
              Products & Apps
            </Link>
            <Typography color="#111827">Product Enabled</Typography>
          </Breadcrumbs>
        </Box>
        <Button component={RouterLink} to="/karnovate/apps" variant="outlined">
          Back to Products
        </Button>
      </Stack>

      <Box sx={{ maxWidth: 900, mx: "auto" }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #BBF7D0", bgcolor: "#ECFDF3", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
              <Box sx={{ width: 64, height: 64, bgcolor: "#22C55E", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CheckCircle size={28} color="#FFFFFF" />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700} color="#14532D">
                  Product Enabled Successfully!
                </Typography>
                <Typography variant="body2" color="#166534">
                  Human Resource Management has been activated for your organization.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }} sx={{ mb: 3 }}>
              <Box sx={{ width: 72, height: 72, bgcolor: "#EDE9FE", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Users size={30} color="#7C3AED" />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h5" fontWeight={700} color="#111827">
                  Human Resource Management
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  Employee management and HR workflows
                </Typography>
                <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                  <Chip label="Active" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                  <Typography variant="body2" color="#6B7280">
                    Version 1.0.0
                  </Typography>
                  <Typography variant="body2" color="#6B7280">
                    Just enabled
                  </Typography>
                </Stack>
              </Box>
            </Stack>

            <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
              <Box sx={{ flex: 1, bgcolor: "#EFF6FF", borderRadius: 2, p: 2 }}>
                <Typography variant="body2" color="#1E3A8A">
                  Database Tables
                </Typography>
                <Typography variant="h4" fontWeight={700} color="#2563EB">
                  12
                </Typography>
                <Typography variant="caption" color="#1D4ED8">
                  Successfully created
                </Typography>
              </Box>
              <Box sx={{ flex: 1, bgcolor: "#F5F3FF", borderRadius: 2, p: 2 }}>
                <Typography variant="body2" color="#4C1D95">
                  Default Roles
                </Typography>
                <Typography variant="h4" fontWeight={700} color="#7C3AED">
                  5
                </Typography>
                <Typography variant="caption" color="#6D28D9">
                  Configured
                </Typography>
              </Box>
              <Box sx={{ flex: 1, bgcolor: "#ECFDF3", borderRadius: 2, p: 2 }}>
                <Typography variant="body2" color="#14532D">
                  Features
                </Typography>
                <Typography variant="h4" fontWeight={700} color="#16A34A">
                  8
                </Typography>
                <Typography variant="caption" color="#15803D">
                  Enabled
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>
              Configuration Summary
            </Typography>
            <Stack spacing={1.5}>
              {configurationSummary.map((item) => (
                <Box key={item.title} sx={{ display: "flex", gap: 2, alignItems: "center", p: 2, bgcolor: "#F9FAFB", borderRadius: 2 }}>
                  <CheckCircle size={18} color="#16A34A" />
                  <Box>
                    <Typography fontWeight={700} color="#111827">
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="#6B7280">
                      {item.desc}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #BFDBFE", bgcolor: "#EFF6FF", mb: 3 }}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ mb: 2 }}>
              <Box sx={{ width: 32, height: 32, bgcolor: "#2563EB", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Lightbulb size={18} color="#FFFFFF" />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={700} color="#1E3A8A" sx={{ mb: 2 }}>
                  Next Steps
                </Typography>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} flexWrap="wrap">
                  {nextSteps.map((step) => (
                    <Stack key={step.num} direction="row" spacing={1.5} sx={{ flex: "1 1 45%" }}>
                      <Box sx={{ width: 24, height: 24, bgcolor: "#2563EB", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", fontSize: 12, fontWeight: 700 }}>
                        {step.num}
                      </Box>
                      <Box>
                        <Typography fontWeight={700} color="#1E3A8A" variant="body2">
                          {step.title}
                        </Typography>
                        <Typography variant="body2" color="#1D4ED8">
                          {step.desc}
                        </Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Card
                key={action.title}
                component={RouterLink}
                to={action.path}
                sx={{ flex: 1, borderRadius: 2, border: "1px solid #E5E7EB", textDecoration: "none" }}
              >
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Box sx={{ width: 40, height: 40, bgcolor: action.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={18} color={action.iconColor} />
                    </Box>
                    <Typography fontWeight={700} color="#111827">
                      {action.title}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="#6B7280">
                    {action.desc}
                  </Typography>
                </CardContent>
              </Card>
            );
          })}
        </Stack>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <Button component={RouterLink} to="/karnovate/apps" variant="outlined" fullWidth>
            Back to Products
          </Button>
          <Button component={RouterLink} to="/karnovate/hrm-dashboard" variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }} fullWidth>
            Get Started
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
