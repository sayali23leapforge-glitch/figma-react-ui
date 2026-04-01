import { Shield } from "lucide-react";
import {
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  FormControl,
  InputLabel,
  Link,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function ProductInfoOverview() {
  const tabs = [
    { id: "overview", label: "Product Overview", active: true },
    { id: "users", label: "Users" },
    { id: "roles", label: "Roles" },
    { id: "features", label: "Features" },
    { id: "access", label: "Effective Access" },
  ];

  const usageStats = {
    totalUsers: "247",
    activeSessions: "89",
    rolesAssigned: "156",
    featuresEnabled: "12/15",
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="#111827">
              Product Access Management
            </Typography>
            <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/products" underline="hover" color="inherit">
                Products
              </Link>
              <Typography color="#111827">Access Management</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Badge badgeContent={3} color="error" />
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              New Product
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }} justifyContent="space-between">
              <Stack direction="row" spacing={3} alignItems="center">
                <Box sx={{ bgcolor: "#2563EB", p: 2, borderRadius: 3 }}>
                  <Shield size={28} color="#FFFFFF" />
                </Box>
                <Box>
                  <Typography variant="h5" fontWeight={700} color="#111827">
                    IAM Security Suite
                  </Typography>
                  <Typography variant="body2" color="#6B7280">
                    Identity and Access Management Platform for enterprise security
                  </Typography>
                  <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                    <Chip label="Active" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                    <Typography variant="body2" color="#6B7280">
                      Version 2.1.0
                    </Typography>
                    <Typography variant="body2" color="#6B7280">
                      247 Users
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
              <Stack direction="row" spacing={2}>
                <Button variant="outlined">Configure</Button>
                <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
                  Save Changes
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <Tabs value="overview" sx={{ px: 2, borderBottom: "1px solid #E5E7EB" }}>
            {tabs.map((tab) => (
              <Tab key={tab.id} value={tab.id} label={tab.label} />
            ))}
          </Tabs>
          <CardContent>
            <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
              <Box sx={{ flex: 2 }}>
                <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 3 }}>
                  Product Information
                </Typography>
                <Stack spacing={3}>
                  <TextField label="Product Name" defaultValue="IAM Security Suite" fullWidth />
                  <TextField
                    label="Description"
                    defaultValue="Identity and Access Management Platform for enterprise security"
                    multiline
                    rows={4}
                    fullWidth
                  />
                  <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                    <TextField label="Version" defaultValue="2.1.0" fullWidth />
                    <FormControl fullWidth>
                      <InputLabel>Status</InputLabel>
                      <Select label="Status" defaultValue="active">
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
                      </Select>
                    </FormControl>
                  </Stack>
                </Stack>
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 3 }}>
                  Usage Statistics
                </Typography>
                <Stack spacing={2}>
                  {[
                    { label: "Total Users", value: usageStats.totalUsers, color: "#EFF6FF" },
                    { label: "Active Sessions", value: usageStats.activeSessions, color: "#ECFDF3" },
                    { label: "Roles Assigned", value: usageStats.rolesAssigned, color: "#F5F3FF" },
                    { label: "Features Enabled", value: usageStats.featuresEnabled, color: "#FFF7ED" },
                  ].map((stat) => (
                    <Box key={stat.label} sx={{ bgcolor: stat.color, p: 2, borderRadius: 2 }}>
                      <Typography variant="body2" color="#6B7280">
                        {stat.label}
                      </Typography>
                      <Typography variant="h4" fontWeight={700} color="#111827">
                        {stat.value}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
