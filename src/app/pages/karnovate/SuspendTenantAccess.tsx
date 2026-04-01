import { Shield, Users, Activity, KeyRound, AlertTriangle } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

export function SuspendTenantAccess() {
  return (
    <Box sx={{ p: 3, bgcolor: "#F8FAFC", minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#111827">Tenant Management</Typography>
          <Typography variant="body2" color="#6B7280" sx={{ mt: 0.5 }}>Home / IAM / Tenants / Acme Corporation</Typography>
        </Box>
        <Button variant="contained" sx={{ bgcolor: "#EF4444", "&:hover": { bgcolor: "#DC2626" } }}>
          Suspend Tenant
        </Button>
      </Stack>

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ width: 64, height: 64, bgcolor: "#7C3AED", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography variant="h4" fontWeight={800} color="#FFFFFF">AC</Typography>
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={700} color="#111827">Acme Corporation</Typography>
              <Typography variant="body2" color="#6B7280">Tenant ID: TNT-001 - Domain: acme.example.com</Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                <Chip label="Enterprise Plan" size="small" sx={{ bgcolor: "#EDE9FE", color: "#6D28D9" }} />
                <Chip label="Active" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534" }} />
                <Typography variant="body2" color="#6B7280">47 Users</Typography>
              </Stack>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Card sx={{ borderRadius: 3, border: "2px solid #FECACA", bgcolor: "#FEF2F2", mb: 3 }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ width: 48, height: 48, bgcolor: "#EF4444", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <AlertTriangle size={20} color="#FFFFFF" />
            </Box>
            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                <Typography fontWeight={700} color="#111827">Suspend Tenant Access</Typography>
                <Chip label="CRITICAL" size="small" sx={{ bgcolor: "#DC2626", color: "#FFFFFF", fontWeight: 700 }} />
              </Stack>
              <Typography variant="body2" color="#7F1D1D">
                This action will immediately suspend all access for Acme Corporation and its 47 users. Suspended tenants cannot log in or access any services until reactivated.
              </Typography>
            </Box>
          </Stack>

          <Card sx={{ borderRadius: 2, bgcolor: "#FFFFFF", border: "1px solid #FECACA", mb: 2 }}>
            <CardContent>
              <Typography fontWeight={700} color="#111827" sx={{ mb: 1 }}>Impact of Suspension</Typography>
              <Stack spacing={1}>
                <Typography variant="body2" color="#7F1D1D">All 47 users will be immediately logged out</Typography>
                <Typography variant="body2" color="#7F1D1D">Active sessions will be terminated</Typography>
                <Typography variant="body2" color="#7F1D1D">API access will be revoked</Typography>
                <Typography variant="body2" color="#7F1D1D">Data remains intact but inaccessible</Typography>
                <Typography variant="body2" color="#7F1D1D">Billing continues during suspension</Typography>
              </Stack>
            </CardContent>
          </Card>

          <Stack direction="row" spacing={2}>
            <Button variant="contained" sx={{ bgcolor: "#DC2626", "&:hover": { bgcolor: "#B91C1C" } }}>
              Confirm Suspension
            </Button>
            <Button variant="outlined">Cancel</Button>
          </Stack>
        </CardContent>
      </Card>

      <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
        {[
          { label: "Active Users", value: "47", sub: "Last login: 5 minutes ago", icon: Users, color: "#2563EB", bg: "#DBEAFE" },
          { label: "Active Sessions", value: "23", sub: "Across all platforms", icon: Activity, color: "#16A34A", bg: "#DCFCE7" },
          { label: "API Calls Today", value: "156", sub: "Within rate limits", icon: KeyRound, color: "#7C3AED", bg: "#EDE9FE" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Box sx={{ width: 48, height: 48, bgcolor: stat.bg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                  <Icon size={20} color={stat.color} />
                </Box>
                <Typography variant="h4" fontWeight={800} color="#111827">{stat.value}</Typography>
                <Typography variant="body2" color="#6B7280">{stat.label}</Typography>
                <Typography variant="caption" color="#9CA3AF">{stat.sub}</Typography>
              </CardContent>
            </Card>
          );
        })}
      </Stack>

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
        <CardContent>
          <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>Recent Activity</Typography>
          <Stack spacing={2}>
            {[
              { event: "New user registration: sarah.wilson@acme.com", time: "2 minutes ago", color: "#DCFCE7" },
              { event: "Bulk user login from 192.168.1.0/24", time: "15 minutes ago", color: "#DBEAFE" },
              { event: "Settings updated: MFA enforcement enabled", time: "1 hour ago", color: "#FFEDD5" },
            ].map((activity, i) => (
              <Stack key={i} direction="row" spacing={2} alignItems="center" sx={{ p: 2, bgcolor: "#F9FAFB", borderRadius: 2 }}>
                <Box sx={{ width: 40, height: 40, bgcolor: activity.color, borderRadius: 2 }} />
                <Box>
                  <Typography variant="body2" color="#111827">{activity.event}</Typography>
                  <Typography variant="caption" color="#6B7280">{activity.time}</Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
