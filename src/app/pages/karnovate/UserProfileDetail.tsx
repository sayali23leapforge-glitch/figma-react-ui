import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  Chip,
  Link,
} from "@mui/material";
import {
  ArrowLeft,
  Edit2,
  MoreVertical,
  ShieldCheck,
  Key,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  Download,
  BarChart,
  Bell,
  Users,
  FileText,
} from "lucide-react";

export function UserProfileDetail() {
  const [activeTab, setActiveTab] = useState("overview");

  const recentActivities = [
    {
      icon: CheckCircle,
      iconColor: "success.main",
      title: "Logged in successfully",
      description: "From 192.168.1.100 | 2 hours ago",
    },
    {
      icon: Edit2,
      iconColor: "primary.main",
      title: "Updated user profile in CRM Suite",
      description: "Modified contact information | 1 day ago",
    },
    {
      icon: Download,
      iconColor: "secondary.main",
      title: "Downloaded quarterly report",
      description: "Analytics Pro | 2 days ago",
    },
    {
      icon: ShieldCheck,
      iconColor: "warning.main",
      title: "MFA verification completed",
      description: "Security Settings | 3 days ago",
    },
  ];

  const productAccess = [
    { name: "Analytics Pro", access: "Full Access", status: "Active", icon: BarChart, color: "primary.main" },
    { name: "CRM Suite", access: "Manager Access", status: "Active", icon: Users, color: "secondary.main" },
    { name: "Document Manager", access: "Read Only", status: "Limited", icon: FileText, color: "warning.main" },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: { xs: 3, md: 8 }, py: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Button component={RouterLink} to="/karnovate/users" variant="text">
              <ArrowLeft size={18} />
            </Button>
            <Box>
              <Typography variant="h5" fontWeight={700} color="text.primary">
                User Profile
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
                <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                  Home
                </Link>
                <Typography variant="body2">/</Typography>
                <Typography variant="body2">IAM</Typography>
                <Typography variant="body2">/</Typography>
                <Link component={RouterLink} to="/karnovate/users" underline="hover" color="inherit">
                  Users
                </Link>
                <Typography variant="body2">/</Typography>
                <Typography variant="body2" color="text.primary">
                  Sarah Johnson
                </Typography>
              </Stack>
            </Box>
          </Stack>
          <Button variant="outlined" startIcon={<Bell size={16} />}>
            Notifications
          </Button>
        </Stack>
      </Box>

      <Box sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Card sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center">
              <Box component="img" src="https://i.pravatar.cc/150?img=1" alt="Sarah Johnson" sx={{ width: 80, height: 80, borderRadius: 2 }} />
              <Box>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  Sarah Johnson
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  sarah.johnson@company.com
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Chip label="Active" size="small" color="success" />
                  <Chip label="Manager" size="small" color="secondary" />
                  <Chip label="MFA Enabled" size="small" color="primary" variant="outlined" />
                </Stack>
              </Box>
            </Stack>
            <Stack direction="row" spacing={2}>
              <Button variant="contained" startIcon={<Edit2 size={16} />}>
                Edit Profile
              </Button>
              <Button variant="outlined">
                <MoreVertical size={16} />
              </Button>
            </Stack>
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mt: 3, pt: 3, borderTop: "1px solid", borderColor: "divider" }}>
            {[
              { label: "Department", value: "Product Development" },
              { label: "Last Login", value: "2 hours ago" },
              { label: "Member Since", value: "Jan 15, 2023" },
            ].map((item) => (
              <Box key={item.label} sx={{ flex: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  {item.label}
                </Typography>
                <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mt: 0.5 }}>
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Card>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
          <Stack spacing={3} sx={{ flex: 2 }}>
            <Card sx={{ p: { xs: 3, md: 4 } }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  Personal Information
                </Typography>
                <Button variant="text" startIcon={<Edit2 size={14} />}>
                  Edit
                </Button>
              </Stack>
              <Stack direction={{ xs: "column", md: "row" }} spacing={3} flexWrap="wrap">
                {[
                  { label: "First Name", value: "Sarah" },
                  { label: "Last Name", value: "Johnson" },
                  { label: "Email Address", value: "sarah.johnson@company.com", full: true },
                  { label: "Phone Number", value: "+1 (555) 123-4567" },
                  { label: "Employee ID", value: "EMP-2023-0156" },
                  { label: "Office Location", value: "San Francisco, CA", full: true },
                ].map((item) => (
                  <Box key={item.label} sx={{ minWidth: item.full ? "100%" : "45%" }}>
                    <Typography variant="caption" color="text.secondary">
                      {item.label}
                    </Typography>
                    <Typography variant="body1" fontWeight={600} color="text.primary" sx={{ mt: 0.5 }}>
                      {item.value}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Card>

            <Card sx={{ p: { xs: 3, md: 4 } }}>
              <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Security Settings
              </Typography>
              <Stack spacing={2}>
                {[
                  {
                    icon: ShieldCheck,
                    title: "Multi-Factor Authentication",
                    subtitle: "Enabled via Authenticator App",
                    action: "Active",
                    color: "success",
                  },
                  {
                    icon: Key,
                    title: "Password",
                    subtitle: "Last changed 45 days ago",
                    action: "Reset",
                    color: "primary",
                  },
                  {
                    icon: Clock,
                    title: "Session Timeout",
                    subtitle: "8 hours",
                    action: "Configure",
                    color: "warning",
                  },
                  {
                    icon: AlertCircle,
                    title: "Account Status",
                    subtitle: "Active since Jan 2023",
                    action: "Suspend",
                    color: "error",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Card key={item.title} variant="outlined" sx={{ p: 2.5, bgcolor: "grey.50" }}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: 2,
                              bgcolor: "grey.200",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Icon size={18} />
                          </Box>
                          <Box>
                            <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                              {item.title}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {item.subtitle}
                            </Typography>
                          </Box>
                        </Stack>
                        <Button variant="text" color={item.color as any}>
                          {item.action}
                        </Button>
                      </Stack>
                    </Card>
                  );
                })}
              </Stack>
            </Card>
          </Stack>

          <Stack spacing={3} sx={{ flex: 1 }}>
            <Card sx={{ p: { xs: 3, md: 4 } }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  Role & Permissions
                </Typography>
                <Button variant="text" startIcon={<Edit2 size={14} />}>
                  Modify
                </Button>
              </Stack>
              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  Current Role
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Chip label="Manager" size="small" color="secondary" />
                  <Typography variant="caption" color="text.secondary">
                    Product Development
                  </Typography>
                </Stack>
              </Box>
              <Typography variant="caption" color="text.secondary">
                Permissions
              </Typography>
              <Stack spacing={1} sx={{ mt: 1 }}>
                {[
                  { label: "User Management", allowed: true },
                  { label: "Product Access", allowed: true },
                  { label: "Reports & Analytics", allowed: true },
                  { label: "System Administration", allowed: false },
                ].map((permission) => (
                  <Stack key={permission.label} direction="row" alignItems="center" justifyContent="space-between">
                    <Typography variant="body2" color="text.primary">
                      {permission.label}
                    </Typography>
                    {permission.allowed ? <CheckCircle size={16} color="#16a34a" /> : <XCircle size={16} color="#9ca3af" />}
                  </Stack>
                ))}
              </Stack>
            </Card>

            <Card sx={{ p: { xs: 3, md: 4 } }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  Product Access
                </Typography>
                <Button variant="text">Add Product</Button>
              </Stack>
              <Stack spacing={2}>
                {productAccess.map((product) => {
                  const Icon = product.icon;
                  return (
                    <Card key={product.name} variant="outlined" sx={{ p: 2, bgcolor: "grey.50" }}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: 2,
                              bgcolor: product.color,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              color: "common.white",
                            }}
                          >
                            <Icon size={16} />
                          </Box>
                          <Box>
                            <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                              {product.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {product.access}
                            </Typography>
                          </Box>
                        </Stack>
                        <Typography variant="caption" color={product.status === "Active" ? "success.main" : "warning.main"}>
                          {product.status}
                        </Typography>
                      </Stack>
                    </Card>
                  );
                })}
              </Stack>
            </Card>

            <Card sx={{ p: { xs: 3, md: 4 } }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  Recent Activity
                </Typography>
                <Button variant="text">View All</Button>
              </Stack>
              <Stack spacing={2}>
                {recentActivities.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <Stack key={activity.title} direction="row" spacing={2} alignItems="flex-start">
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          bgcolor: "grey.100",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: activity.iconColor,
                        }}
                      >
                        <Icon size={16} />
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                          {activity.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {activity.description}
                        </Typography>
                      </Box>
                    </Stack>
                  );
                })}
              </Stack>
            </Card>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
