import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Chip,
  Button,
  Divider,
  Link,
} from "@mui/material";
import { Shield, Users, AlertTriangle, XCircle, Activity } from "lucide-react";

export function TenantSuspensionConfirm() {
  const tenantData = {
    name: "Acme Corporation",
    id: "TNT-001",
    domain: "acme.example.com",
    initials: "AC",
    plan: "Enterprise Plan",
    status: "Active",
    users: 47,
  };

  const recentActivity = [
    {
      icon: Users,
      title: "New user registration: sarah.wilson@acme.com",
      time: "2 minutes ago",
      tone: "success",
    },
    {
      icon: Activity,
      title: "Bulk user login from 192.168.1.0/24",
      time: "15 minutes ago",
      tone: "primary",
    },
    {
      icon: Shield,
      title: "Settings updated: MFA enforcement enabled",
      time: "1 hour ago",
      tone: "warning",
    },
  ];

  const impactList = [
    "All 47 users will be immediately logged out",
    "Active sessions will be terminated",
    "API access will be revoked",
    "Data remains intact but inaccessible",
    "Billing continues during suspension",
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
              Tenant Management
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Typography variant="body2">/</Typography>
              <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="inherit">
                IAM
              </Link>
              <Typography variant="body2">/</Typography>
              <Link component={RouterLink} to="/karnovate/tenants" underline="hover" color="inherit">
                Tenants
              </Link>
              <Typography variant="body2">/</Typography>
              <Link component={RouterLink} to="/karnovate/tenants/acme" underline="hover" color="inherit">
                Acme Corporation
              </Link>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2" color="text.primary">
                Suspension
              </Typography>
            </Stack>
          </Box>
          <Button variant="contained" color="error" startIcon={<XCircle size={16} />}>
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
              {tenantData.initials}
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" fontWeight={700} color="text.primary">
                {tenantData.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Tenant ID: {tenantData.id} | Domain: {tenantData.domain}
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 1 }} alignItems="center">
                <Chip label={tenantData.plan} size="small" color="secondary" variant="outlined" />
                <Chip label={tenantData.status} size="small" color="success" />
                <Typography variant="body2" color="text.secondary">
                  {tenantData.users} Users
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </Card>

        <Card sx={{ p: { xs: 3, md: 4 }, mb: 3, bgcolor: "error.light" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="flex-start">
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: "50%",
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
                This action will immediately suspend all access for {tenantData.name} and its {tenantData.users} users.
                Suspended tenants cannot log in or access any services until reactivated.
              </Typography>
              <Card variant="outlined" sx={{ bgcolor: "error.light", borderColor: "error.main", p: 2.5 }}>
                <Typography variant="subtitle2" fontWeight={700} color="error.dark" sx={{ mb: 1.5 }}>
                  Impact of Suspension:
                </Typography>
                <Stack spacing={1}>
                  {impactList.map((item) => (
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
              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Button variant="contained" color="error" startIcon={<XCircle size={16} />}>
                  Confirm Suspension
                </Button>
                <Button variant="outlined">Cancel</Button>
              </Stack>
            </Box>
          </Stack>
        </Card>

        <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
          {[
            { label: "Active Users", value: "47", caption: "Last login: 5 minutes ago", icon: Users, tone: "success" },
            { label: "Active Sessions", value: "23", caption: "Across all platforms", icon: Activity, tone: "success" },
            { label: "API Calls Today", value: "156", caption: "Within rate limits", icon: Shield, tone: "secondary" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.label} sx={{ p: 3, flex: 1 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        bgcolor: "grey.100",
                        borderRadius: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={18} />
                    </Box>
                    <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                      {item.label}
                    </Typography>
                  </Stack>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      bgcolor: "grey.100",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      color: "text.primary",
                    }}
                  >
                    {item.value}
                  </Box>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  {item.caption}
                </Typography>
              </Card>
            );
          })}
        </Stack>

        <Card sx={{ p: { xs: 3, md: 4 } }}>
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
      </Box>
    </Box>
  );
}
