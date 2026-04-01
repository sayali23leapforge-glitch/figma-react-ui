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
import {
  Shield,
  Users,
  CheckCircle,
  PlayCircle,
  RotateCcw,
  Eye,
  AlertTriangle,
  Key,
} from "lucide-react";

export function TenantSuspendedSuccess() {
  const tenantData = {
    name: "Acme Corporation",
    id: "TNT-001",
    domain: "acme.example.com",
    initials: "AC",
    plan: "Enterprise Plan",
    users: 47,
    suspendedAt: "2:47 PM on December 15, 2024",
  };

  const completedActions = [
    "47 users logged out successfully",
    "23 active sessions terminated",
    "API access tokens revoked",
    "Audit log entry created",
  ];

  const currentStatus = [
    "All user access blocked",
    "API endpoints disabled",
    "Active sessions terminated",
    "Data preserved and encrypted",
    "Billing continues as normal",
  ];

  const recentActivity = [
    {
      title: "Tenant suspended by Michael Chen",
      time: "2 minutes ago",
      icon: AlertTriangle,
      tone: "error",
    },
    {
      title: "All active sessions terminated (23 sessions)",
      time: "2 minutes ago",
      icon: RotateCcw,
      tone: "warning",
    },
    {
      title: "API tokens revoked for security",
      time: "2 minutes ago",
      icon: Key,
      tone: "default",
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
              <Typography variant="body2" color="text.primary">
                Acme Corporation
              </Typography>
            </Stack>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Button variant="outlined" startIcon={<Eye size={16} />}>
              Notifications
            </Button>
            <Button variant="contained" color="success" startIcon={<PlayCircle size={16} />}>
              Reactivate Tenant
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Card sx={{ p: { xs: 3, md: 4 }, mb: 3, bgcolor: "success.light" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="flex-start">
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                bgcolor: "success.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CheckCircle size={24} color="white" />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" fontWeight={700} color="success.dark">
                Tenant Successfully Suspended
              </Typography>
              <Typography variant="body2" color="success.dark" sx={{ mt: 1, mb: 2 }}>
                {tenantData.name} has been suspended at {tenantData.suspendedAt}. All user access has been revoked.
              </Typography>
              <Card variant="outlined" sx={{ bgcolor: "success.light", p: 2.5, borderColor: "success.main" }}>
                <Typography variant="subtitle2" fontWeight={700} color="success.dark" sx={{ mb: 1.5 }}>
                  Actions Completed:
                </Typography>
                <Stack spacing={1}>
                  {completedActions.map((action) => (
                    <Stack key={action} direction="row" spacing={1} alignItems="flex-start">
                      <CheckCircle size={16} />
                      <Typography variant="body2" color="success.dark">
                        {action}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Card>
            </Box>
          </Stack>
        </Card>

        <Card sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center">
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: 3,
                bgcolor: "grey.400",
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
                <Chip label="Suspended" size="small" color="error" />
                <Typography variant="body2" color="text.secondary">
                  {tenantData.users} Users (Inactive)
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </Card>

        <Card sx={{ p: { xs: 3, md: 4 }, mb: 3, bgcolor: "warning.light" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="flex-start">
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                bgcolor: "warning.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AlertTriangle size={24} color="white" />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" fontWeight={700} color="warning.dark">
                Tenant Currently Suspended
              </Typography>
              <Typography variant="body2" color="warning.dark" sx={{ mt: 1, mb: 2 }}>
                This tenant is currently suspended and all users are unable to access the system. Data remains intact and secure.
              </Typography>
              <Card variant="outlined" sx={{ bgcolor: "warning.light", borderColor: "warning.main", p: 2.5 }}>
                <Typography variant="subtitle2" fontWeight={700} color="warning.dark" sx={{ mb: 1.5 }}>
                  Current Status:
                </Typography>
                <Stack spacing={1}>
                  {currentStatus.map((status) => (
                    <Stack key={status} direction="row" spacing={1} alignItems="flex-start">
                      <Typography variant="body2" color="warning.main">
                        •
                      </Typography>
                      <Typography variant="body2" color="warning.dark">
                        {status}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Card>
              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Button variant="contained" color="success" startIcon={<PlayCircle size={16} />}>
                  Reactivate Tenant
                </Button>
                <Button variant="outlined" startIcon={<Eye size={16} />}>
                  View Audit Log
                </Button>
              </Stack>
            </Box>
          </Stack>
        </Card>

        <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
          {[
            { label: "Suspended Users", value: "47", caption: "Access blocked since suspension", icon: Users },
            { label: "Active Sessions", value: "0", caption: "All sessions terminated", icon: RotateCcw },
            { label: "API Calls Today", value: "0", caption: "Access revoked", icon: Shield },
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
                      <Icon size={18} color="#9ca3af" />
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
                <Card
                  key={activity.title}
                  variant="outlined"
                  sx={{ p: 2.5, bgcolor: "grey.50" }}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        bgcolor: "grey.200",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={18} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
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
