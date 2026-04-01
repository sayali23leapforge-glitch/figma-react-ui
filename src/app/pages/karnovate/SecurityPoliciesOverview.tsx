import { Shield, Key, Lock, AlertTriangle, Clock, Users, Globe, CheckCircle2, Filter, Bell, ArrowRight } from "lucide-react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  LinearProgress,
  Link,
  Stack,
  Typography,
} from "@mui/material";

export function SecurityPoliciesOverview() {
  const complianceStats = [
    { icon: CheckCircle2, color: "#22C55E", label: "94%", sublabel: "Compliance Score" },
    { icon: Shield, color: "#2563EB", label: "12", sublabel: "Active Policies" },
    { icon: AlertTriangle, color: "#EA580C", label: "3", sublabel: "Violations" },
    { icon: Clock, color: "#7C3AED", label: "2h", sublabel: "Last Updated" },
  ];

  const policies = [
    {
      icon: Key,
      iconBg: "#F3E8FF",
      iconColor: "#7C3AED",
      name: "Password Policy",
      description: "Enforce strong password requirements and rotation schedules",
      status: "COMPLIANT",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      details: [
        { label: "Minimum Length", value: "12 characters" },
        { label: "Rotation Period", value: "90 days" },
        { label: "History Check", value: "Last 5" },
        { label: "Complexity", value: "High" },
      ],
      complianceRate: 98,
      complianceColor: "#7C3AED",
    },
    {
      icon: Lock,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      name: "Multi-Factor Authentication",
      description: "Require additional verification for secure access",
      status: "PARTIAL",
      statusColor: "#FEF3C7",
      statusText: "#A16207",
      details: [
        { label: "Enforcement", value: "Required" },
        { label: "Enrolled Users", value: "189 / 247" },
        { label: "Allowed Methods", value: "4 types" },
        { label: "Grace Period", value: "7 days" },
      ],
      complianceRate: 76,
      complianceColor: "#2563EB",
    },
    {
      icon: Clock,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      name: "Session Management",
      description: "Control session timeout and concurrent login policies",
      status: "COMPLIANT",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      details: [
        { label: "Idle Timeout", value: "30 minutes" },
        { label: "Max Duration", value: "8 hours" },
        { label: "Concurrent Sessions", value: "3 devices" },
        { label: "Auto Logout", value: "Enabled" },
      ],
      complianceRate: 100,
      complianceColor: "#16A34A",
    },
  ];

  const additionalPolicies = [
    {
      icon: Globe,
      iconBg: "#FEE2E2",
      iconColor: "#DC2626",
      name: "IP Allowlist Policy",
      status: "ACTIVE",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      description: "Restrict access to approved IP addresses and ranges",
      stats: [
        { label: "Allowed IPs", value: "24 ranges" },
        { label: "Blocked Today", value: "7 attempts" },
      ],
    },
    {
      icon: Users,
      iconBg: "#FFEDD5",
      iconColor: "#EA580C",
      name: "Account Lockout Policy",
      status: "ACTIVE",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      description: "Automatically lock accounts after failed login attempts",
      stats: [
        { label: "Failed Attempts", value: "5 tries" },
        { label: "Lockout Duration", value: "15 minutes" },
      ],
    },
  ];

  const recentChanges = [
    {
      icon: Key,
      iconBg: "#F3E8FF",
      iconColor: "#7C3AED",
      title: "Password complexity updated",
      description: "Minimum length increased to 12 characters",
      time: "2 hours ago",
    },
    {
      icon: Lock,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      title: "MFA grace period reduced",
      description: "Changed from 14 days to 7 days",
      time: "1 day ago",
    },
    {
      icon: Clock,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      title: "Session timeout adjusted",
      description: "Idle timeout set to 30 minutes",
      time: "3 days ago",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={800} color="#111827">
              Security Policies
            </Typography>
            <Breadcrumbs sx={{ color: "#6B7280", mt: 1 }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">Home</Link>
              <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="#2563EB">IAM</Link>
              <Typography color="#111827">Security Policies</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ position: "relative" }}>
              <Box sx={{ position: "absolute", top: -4, right: -4, bgcolor: "#EF4444", color: "#FFFFFF", width: 20, height: 20, borderRadius: "50%", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                12
              </Box>
              <Button variant="outlined" sx={{ minWidth: 40, width: 40, height: 40, p: 0 }}>
                <Bell size={18} />
              </Button>
            </Box>
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              New Policy
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ p: 4 }}>
        <Card sx={{ borderRadius: 3, mb: 3, color: "#FFFFFF", bgcolor: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)" }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h5" fontWeight={800}>Security Compliance Overview</Typography>
                <Typography variant="body2" color="rgba(255,255,255,0.8)">Monitor and manage your organization security policy compliance</Typography>
              </Box>
              <Box sx={{ bgcolor: "#FFFFFF", p: 2, borderRadius: 2 }}>
                <Shield size={32} color="#2563EB" />
              </Box>
            </Stack>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
              {complianceStats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <Card key={stat.sublabel} sx={{ flex: 1, bgcolor: "rgba(255,255,255,0.12)", borderRadius: 2 }}>
                    <CardContent>
                      <Box sx={{ width: 40, height: 40, bgcolor: stat.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                        <Icon size={20} color="#FFFFFF" />
                      </Box>
                      <Typography variant="h4" fontWeight={800}>{stat.label}</Typography>
                      <Typography variant="body2" color="rgba(255,255,255,0.8)">{stat.sublabel}</Typography>
                    </CardContent>
                  </Card>
                );
              })}
            </Stack>
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", md: "row" }} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
          <Typography variant="h6" fontWeight={700} color="#111827">Policy Categories</Typography>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" startIcon={<Filter size={16} />}>Filter</Button>
            <Button variant="outlined">Export Report</Button>
          </Stack>
        </Stack>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          {policies.map((policy) => {
            const Icon = policy.icon;
            return (
              <Card key={policy.name} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                    <Box sx={{ width: 48, height: 48, bgcolor: policy.iconBg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={22} color={policy.iconColor} />
                    </Box>
                    <Chip label={policy.status} size="small" sx={{ bgcolor: policy.statusColor, color: policy.statusText, fontWeight: 700 }} />
                  </Stack>
                  <Typography fontWeight={700} color="#111827" sx={{ mb: 1 }}>{policy.name}</Typography>
                  <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>{policy.description}</Typography>

                  <Stack spacing={1} sx={{ mb: 2 }}>
                    {policy.details.map((detail) => (
                      <Stack key={detail.label} direction="row" justifyContent="space-between">
                        <Typography variant="caption" color="#6B7280">{detail.label}</Typography>
                        <Typography variant="caption" fontWeight={600} color="#111827">{detail.value}</Typography>
                      </Stack>
                    ))}
                  </Stack>

                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="caption" color="#6B7280">Compliance Rate</Typography>
                      <Typography variant="caption" fontWeight={700} color="#111827">{policy.complianceRate}%</Typography>
                    </Stack>
                    <LinearProgress variant="determinate" value={policy.complianceRate} sx={{ height: 6, borderRadius: 999, bgcolor: "#E5E7EB", "& .MuiLinearProgress-bar": { bgcolor: policy.complianceColor } }} />
                  </Box>

                  <Button variant="outlined" fullWidth sx={{ borderColor: "#E5E7EB" }}>
                    Configure
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </Stack>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          {additionalPolicies.map((policy) => {
            const Icon = policy.icon;
            return (
              <Card key={policy.name} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ width: 48, height: 48, bgcolor: policy.iconBg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon size={22} color={policy.iconColor} />
                      </Box>
                      <Box>
                        <Typography fontWeight={700} color="#111827">{policy.name}</Typography>
                        <Chip label={policy.status} size="small" sx={{ bgcolor: policy.statusColor, color: policy.statusText, fontWeight: 700, mt: 0.5 }} />
                      </Box>
                    </Stack>
                    <Button variant="text" endIcon={<ArrowRight size={16} />}>
                      View
                    </Button>
                  </Stack>
                  <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>{policy.description}</Typography>
                  <Stack direction="row" spacing={2}>
                    {policy.stats.map((stat) => (
                      <Card key={stat.label} variant="outlined" sx={{ flex: 1, borderRadius: 2 }}>
                        <CardContent sx={{ py: 1.5 }}>
                          <Typography variant="caption" color="#6B7280">{stat.label}</Typography>
                          <Typography fontWeight={700} color="#111827">{stat.value}</Typography>
                        </CardContent>
                      </Card>
                    ))}
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Stack>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
              <Typography variant="h6" fontWeight={700} color="#111827">Recent Policy Changes</Typography>
              <Link component={RouterLink} to="/karnovate/audit-logs" underline="hover" color="#2563EB">View All</Link>
            </Stack>
            <Stack spacing={2}>
              {recentChanges.map((change) => {
                const Icon = change.icon;
                return (
                  <Stack key={change.title} direction="row" spacing={2} alignItems="flex-start" sx={{ p: 2, bgcolor: "#F9FAFB", borderRadius: 2 }}>
                    <Box sx={{ width: 36, height: 36, bgcolor: change.iconBg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={16} color={change.iconColor} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={600} color="#111827">{change.title}</Typography>
                      <Typography variant="body2" color="#6B7280">{change.description}</Typography>
                    </Box>
                    <Typography variant="caption" color="#6B7280">{change.time}</Typography>
                  </Stack>
                );
              })}
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
