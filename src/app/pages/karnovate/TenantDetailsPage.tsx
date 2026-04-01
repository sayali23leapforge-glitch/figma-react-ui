import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Button,
  Card,
  Chip,
  Divider,
  Switch,
  Link,
} from "@mui/material";
import {
  Download,
  Settings,
  Users,
  UserCheck,
  Shield,
  Calendar,
  ShieldCheck,
  Key,
  Clock,
  AlertCircle,
  UserPlus,
  BarChart,
} from "lucide-react";

export function TenantDetailsPage() {
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [ipRestrictions, setIpRestrictions] = useState(false);

  const recentActivities = [
    {
      icon: UserPlus,
      iconColor: "success.main",
      title: "New user added",
      description: "john.doe@acme.com",
      time: "2 hours ago",
    },
    {
      icon: Shield,
      iconColor: "primary.main",
      title: "Role updated",
      description: "Manager role permissions",
      time: "1 day ago",
    },
    {
      icon: Settings,
      iconColor: "warning.main",
      title: "Settings changed",
      description: "MFA requirements updated",
      time: "1 day ago",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}>
        <Stack
          direction={{ xs: "column", lg: "row" }}
          spacing={2}
          alignItems={{ xs: "flex-start", lg: "center" }}
          justifyContent="space-between"
          sx={{ px: { xs: 3, md: 8 }, py: 3 }}
        >
          <Box>
            <Typography variant="h5" fontWeight={700} color="text.primary">
              Tenant Details
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2">IAM</Typography>
              <Typography variant="body2">/</Typography>
              <Link component={RouterLink} to="/karnovate/tenants-list-view" underline="hover" color="inherit">
                Tenants
              </Link>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2" color="text.primary">
                Acme Corporation
              </Typography>
            </Stack>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" startIcon={<Download size={16} />}>
              Export
            </Button>
            <Button variant="outlined" color="error" startIcon={<AlertCircle size={16} />}>
              Suspend
            </Button>
            <Button variant="contained" color="warning" startIcon={<Settings size={16} />}>
              Edit Tenant
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Card sx={{ p: { xs: 3, md: 4 }, mb: 4 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center" justifyContent="space-between" sx={{ mb: 4 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  bgcolor: "primary.main",
                  color: "common.white",
                  borderRadius: 3,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 20,
                }}
              >
                AC
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  Acme Corporation
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  ID: TNT-001
                </Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Chip label="Active" size="small" color="success" />
                  <Chip label="Enterprise" size="small" color="secondary" variant="outlined" />
                </Stack>
              </Box>
            </Stack>
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            {[
              { label: "Total Users", value: "47", caption: "+3 this month", icon: Users, color: "primary" },
              { label: "Active Users", value: "42", caption: "89% active rate", icon: UserCheck, color: "success" },
              { label: "Roles", value: "8", caption: "Custom roles", icon: Shield, color: "secondary" },
              { label: "Created", value: "Jan 15, 2024", caption: "41 days ago", icon: Calendar, color: "warning" },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <Card key={stat.label} variant="outlined" sx={{ p: 2.5, flex: 1, bgcolor: "grey.50" }}>
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                    <Icon size={18} />
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Stack>
                  <Typography variant="h5" fontWeight={700} color="text.primary">
                    {stat.value}
                  </Typography>
                  <Typography variant="caption" color={stat.color + ".main"} sx={{ mt: 0.5, display: "block" }}>
                    {stat.caption}
                  </Typography>
                </Card>
              );
            })}
          </Stack>
        </Card>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
          <Stack spacing={3} sx={{ flex: 2 }}>
            <Card sx={{ p: { xs: 3, md: 4 } }}>
              <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
                Basic Information
              </Typography>
              <Stack direction={{ xs: "column", md: "row" }} spacing={3} flexWrap="wrap">
                {[
                  { label: "Tenant Name", value: "Acme Corporation" },
                  { label: "Domain", value: "acme.example.com" },
                  { label: "Subscription Plan", value: "Enterprise" },
                  { label: "Status", value: "Active" },
                  { label: "Contact Email", value: "admin@acme.example.com" },
                  { label: "Phone", value: "+1 (555) 123-4567" },
                ].map((item) => (
                  <Box key={item.label} sx={{ minWidth: { xs: "100%", md: "45%" } }}>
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
              <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
                Security Settings
              </Typography>
              <Stack spacing={2}>
                <Card variant="outlined" sx={{ p: 2.5, bgcolor: "grey.50" }}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          bgcolor: "success.light",
                          borderRadius: 2,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <ShieldCheck size={18} />
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                          Multi-Factor Authentication
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Require MFA for all users
                        </Typography>
                      </Box>
                    </Stack>
                    <Switch checked={mfaEnabled} onChange={(e) => setMfaEnabled(e.target.checked)} />
                  </Stack>
                </Card>

                <Card variant="outlined" sx={{ p: 2.5, bgcolor: "grey.50" }}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          bgcolor: "warning.light",
                          borderRadius: 2,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Clock size={18} />
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                          Session Timeout
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Auto logout after 30 minutes
                        </Typography>
                      </Box>
                    </Stack>
                    <Typography variant="body2" fontWeight={600} color="text.primary">
                      30 min
                    </Typography>
                  </Stack>
                </Card>

                <Card variant="outlined" sx={{ p: 2.5, bgcolor: "grey.50" }}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          bgcolor: "primary.light",
                          borderRadius: 2,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Key size={18} />
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                          Password Policy
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Strong password requirements
                        </Typography>
                      </Box>
                    </Stack>
                    <Typography variant="body2" fontWeight={600} color="success.main">
                      Enabled
                    </Typography>
                  </Stack>
                </Card>

                <Card variant="outlined" sx={{ p: 2.5, bgcolor: "grey.50" }}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          bgcolor: "grey.200",
                          borderRadius: 2,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Shield size={18} />
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                          IP Restrictions
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Allow specific IP ranges only
                        </Typography>
                      </Box>
                    </Stack>
                    <Switch checked={ipRestrictions} onChange={(e) => setIpRestrictions(e.target.checked)} />
                  </Stack>
                </Card>
              </Stack>
            </Card>
          </Stack>

          <Stack spacing={3} sx={{ flex: 1 }}>
            <Card sx={{ p: { xs: 3, md: 4 } }}>
              <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
                Quick Actions
              </Typography>
              <Stack spacing={2}>
                <Button variant="contained" startIcon={<UserPlus size={16} />} fullWidth>
                  Add User
                </Button>
                <Button variant="outlined" startIcon={<Shield size={16} />} fullWidth>
                  Manage Roles
                </Button>
                <Button variant="outlined" startIcon={<BarChart size={16} />} fullWidth>
                  View Analytics
                </Button>
                <Button variant="outlined" startIcon={<Download size={16} />} fullWidth>
                  Export Data
                </Button>
              </Stack>
            </Card>

            <Card sx={{ p: { xs: 3, md: 4 } }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  Recent Activity
                </Typography>
                <Button variant="text" size="small">
                  View All Activity
                </Button>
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
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                          {activity.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block">
                          {activity.description}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {activity.time}
                        </Typography>
                      </Box>
                    </Stack>
                  );
                })}
              </Stack>
            </Card>

            <Card sx={{ p: { xs: 3, md: 4 } }}>
              <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
                Billing
              </Typography>
              <Stack spacing={1.5}>
                {[
                  { label: "Plan", value: "Enterprise" },
                  { label: "Monthly Cost", value: "$299.00" },
                  { label: "Next Billing", value: "Mar 15, 2024" },
                ].map((item) => (
                  <Stack key={item.label} direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      {item.label}
                    </Typography>
                    <Typography variant="body2" fontWeight={600} color="text.primary">
                      {item.value}
                    </Typography>
                  </Stack>
                ))}
                <Divider sx={{ my: 1 }} />
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Status
                  </Typography>
                  <Typography variant="body2" fontWeight={600} color="success.main">
                    Paid
                  </Typography>
                </Stack>
              </Stack>
              <Button variant="outlined" fullWidth sx={{ mt: 2 }}>
                Billing Details
              </Button>
            </Card>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
