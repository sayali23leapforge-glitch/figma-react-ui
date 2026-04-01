import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Chip,
  Button,
  TextField,
  Link,
} from "@mui/material";
import { AlertTriangle, Users, Activity, Key } from "lucide-react";

export function TenantSuspensionPage() {
  const [confirmText, setConfirmText] = useState("");

  const impactItems = [
    "All 47 users will be immediately logged out",
    "Active sessions will be terminated",
    "API access will be revoked",
    "Data remains intact but inaccessible",
    "Billing continues during suspension",
  ];

  const stats = [
    {
      label: "Active Users",
      value: "47",
      subtext: "Last login: 5 minutes ago",
      icon: Users,
      tone: "primary",
    },
    {
      label: "Active Sessions",
      value: "23",
      subtext: "Across all platforms",
      icon: Activity,
      tone: "success",
    },
    {
      label: "API Calls Today",
      value: "156",
      subtext: "Within rate limits",
      icon: Key,
      tone: "secondary",
    },
  ];

  const recentActivity = [
    {
      icon: Users,
      title: "New user registration: sarah.wilson@acme.com",
      time: "2 minutes ago",
      tone: "success",
    },
    {
      icon: Activity,
      title: "Bulk user login from 192.188.1.0/24",
      time: "15 minutes ago",
      tone: "primary",
    },
    {
      icon: Key,
      title: "Settings updated: MFA enforcement enabled",
      time: "1 hour ago",
      tone: "warning",
    },
  ];

  const isConfirmValid = confirmText === "CONFIRM SUSPENSION";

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
              Tenant Management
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
          <Button variant="contained" color="error" startIcon={<AlertTriangle size={16} />}>
            Suspend Tenant
          </Button>
        </Stack>
      </Box>

      <Box sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Card sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center">
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: 3,
                bgcolor: "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "common.white",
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
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Tenant ID: TNT-001 | Domain: acme.example.com
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 1 }} alignItems="center">
                <Chip label="Enterprise Plan" size="small" color="secondary" variant="outlined" />
                <Chip label="Active" size="small" color="success" />
                <Typography variant="body2" color="text.secondary">
                  47 Users
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </Card>

        <Card sx={{ p: { xs: 3, md: 4 }, mb: 3, bgcolor: "error.light", border: "1px solid", borderColor: "error.main" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="flex-start">
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: "error.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AlertTriangle size={24} color="white" />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" fontWeight={700} color="error.dark">
                Suspend Tenant Access
              </Typography>
              <Typography variant="body2" color="error.dark" sx={{ mt: 1, mb: 2 }}>
                This action will immediately suspend all access for Acme Corporation and its 47 users. Suspended tenants
                cannot log in or access any services until reactivated.
              </Typography>
              <Card variant="outlined" sx={{ bgcolor: "common.white", borderColor: "error.main", p: 2.5 }}>
                <Typography variant="subtitle2" fontWeight={700} color="error.dark" sx={{ mb: 1.5 }}>
                  Impact of Suspension:
                </Typography>
                <Stack spacing={1}>
                  {impactItems.map((item) => (
                    <Stack key={item} direction="row" spacing={1} alignItems="flex-start">
                      <Typography variant="body2" color="error.main">
                        •
                      </Typography>
                      <Typography variant="body2" color="error.dark">
                        {item}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Card>
            </Box>
          </Stack>
        </Card>

        <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} sx={{ p: 3, flex: 1 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        bgcolor: "grey.100",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={20} />
                    </Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Stack>
                </Stack>
                <Typography variant="h5" fontWeight={700} color="text.primary">
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.subtext}
                </Typography>
              </Card>
            );
          })}
        </Stack>

        <Card sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
          <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
            Recent Activity
          </Typography>
          <Stack spacing={2}>
            {recentActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <Card key={activity.title} variant="outlined" sx={{ p: 2.5, bgcolor: "grey.50" }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        bgcolor: "common.white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={16} />
                    </Box>
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                        {activity.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {activity.time}
                      </Typography>
                    </Box>
                  </Stack>
                </Card>
              );
            })}
          </Stack>
        </Card>

        <Card sx={{ p: { xs: 3, md: 4 } }}>
          <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
            Confirm Suspension
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            To confirm suspension, please type <Box component="span" sx={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
              CONFIRM SUSPENSION
            </Box> below:
          </Typography>
          <TextField
            fullWidth
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            placeholder="Type CONFIRM SUSPENSION"
            sx={{ mb: 2 }}
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button
              variant="contained"
              color="error"
              startIcon={<AlertTriangle size={18} />}
              disabled={!isConfirmValid}
            >
              Confirm Suspension
            </Button>
            <Button component={RouterLink} to="/karnovate/tenants-list-view" variant="outlined">
              Cancel
            </Button>
          </Stack>
        </Card>
      </Box>
    </Box>
  );
}
