import { Link as RouterLink } from "react-router";
import {
  Bell,
  Plus,
  Shield,
  ChevronDown,
  Server,
  FileText,
  Activity,
  Lock,
  Smartphone,
  Clock,
  Eye,
  UserCheck,
  MapPin,
  CheckCircle,
} from "lucide-react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  Link,
  Stack,
  Typography,
} from "@mui/material";

export function SecurityPolicyCenter() {
  const policyCards = [
    {
      name: "Password Policy",
      description: "Enforce strong password requirements and expiration rules",
      color: "#7C3AED",
      bg: "#F5F3FF",
      icon: Lock,
      status: "ACTIVE",
      details: [
        { label: "Minimum Length", value: "12 characters" },
        { label: "Complexity", value: "High" },
        { label: "Rotation Period", value: "90 days" },
        { label: "History Check", value: "Last 5" },
      ],
      compliance: 100,
      complianceColor: "#7C3AED",
    },
    {
      name: "MFA Policy",
      description: "Multi-factor authentication requirements and trusted device management",
      color: "#2563EB",
      bg: "#EFF6FF",
      icon: Smartphone,
      status: "ACTIVE",
      details: [
        { label: "Enforcement", value: "Mandatory" },
        { label: "Methods Allowed", value: "3 types" },
        { label: "Remember Device", value: "30 days" },
        { label: "Grace Period", value: "7 days" },
      ],
      compliance: 98,
      complianceColor: "#2563EB",
    },
    {
      name: "Session Policy",
      description: "Session timeout, idle detection, and concurrent session limits",
      color: "#EA580C",
      bg: "#FFEDD5",
      icon: Clock,
      status: "REVIEW",
      details: [
        { label: "Max Duration", value: "8 hours" },
        { label: "Idle Timeout", value: "30 minutes" },
        { label: "Concurrent Max", value: "3 max" },
        { label: "Refresh Token", value: "7 days" },
      ],
      compliance: 85,
      complianceColor: "#EA580C",
    },
  ];

  const additionalControls = [
    {
      icon: UserCheck,
      title: "Account Lockout Policy",
      description: "Define thresholds for failed login attempts and lockout duration",
      color: "#06B6D4",
    },
    {
      icon: Eye,
      title: "Biometric Policy",
      description: "Configure biometric authentication options and fallbacks",
      color: "#EC4899",
    },
    {
      icon: Shield,
      title: "IP Whitelist Policy",
      description: "Restrict access to trusted IP addresses and networks",
      color: "#14B8A6",
    },
    {
      icon: MapPin,
      title: "Geo-Location Policy",
      description: "Control access based on geographic location and travel patterns",
      color: "#EAB308",
    },
  ];

  const changes = [
    {
      icon: Lock,
      color: "#7C3AED",
      title: "Password Policy Updated",
      description: "Minimum password length increased from 10 to 12 characters",
      time: "2 hours ago",
      user: "Michael Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=20&h=20&fit=crop",
    },
    {
      icon: Smartphone,
      color: "#2563EB",
      title: "MFA Policy Enforcement Extended",
      description: "Grace period extended to 7 days for new user onboarding",
      time: "1 day ago",
      user: "Sarah Williams",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=20&h=20&fit=crop",
    },
    {
      icon: Clock,
      color: "#EA580C",
      title: "Session Policy Review Scheduled",
      description: "Quarterly review flagged for compliance optimization",
      time: "3 days ago",
      user: "System Automation",
    },
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ width: 280, bgcolor: "#0F172A", color: "#E2E8F0", display: "flex", flexDirection: "column" }}>
        <Box sx={{ p: 3, borderBottom: "1px solid #1E293B" }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ width: 40, height: 40, bgcolor: "#F97316", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography fontWeight={700} color="#FFFFFF">K</Typography>
            </Box>
            <Box>
              <Typography fontWeight={700} color="#FFFFFF">Karnovate</Typography>
              <Typography variant="caption" color="#94A3B8">Enterprise Suite</Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ px: 2, py: 1, bgcolor: "rgba(34,197,94,0.15)", borderRadius: 2 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "#22C55E", borderRadius: "50%" }} />
            <Typography variant="body2" color="#86EFAC">Production</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3, borderBottom: "1px solid #1E293B" }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: "#F97316", width: 32, height: 32, fontSize: 14 }}>IA</Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={600} color="#FFFFFF" variant="body2">IAM Admin</Typography>
              <Typography variant="caption" color="#94A3B8">Identity & Access</Typography>
            </Box>
            <ChevronDown size={16} />
          </Stack>
        </Box>

        <Box sx={{ flex: 1, py: 2 }}>
          <Box component={RouterLink} to="/karnovate" sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}>
            <Activity size={18} />
            <Typography variant="body2">Dashboard</Typography>
          </Box>

          <Typography variant="caption" color="#64748B" fontWeight={700} sx={{ px: 3, pt: 3, pb: 1, letterSpacing: 1 }}>
            CORE MANAGEMENT
          </Typography>
          <Box component={RouterLink} to="/karnovate/tenants" sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}>
            <Server size={18} />
            <Typography variant="body2">Tenants</Typography>
          </Box>

          <Typography variant="caption" color="#64748B" fontWeight={700} sx={{ px: 3, pt: 3, pb: 1, letterSpacing: 1 }}>
            SECURITY
          </Typography>
          <Box component={RouterLink} to="/karnovate/security" sx={{ px: 3, py: 1.5, color: "#FFFFFF", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", bgcolor: "#1E293B", borderLeft: "3px solid #F97316" }}>
            <Shield size={18} />
            <Typography variant="body2">Security Policies</Typography>
            <Chip label="!" size="small" sx={{ ml: "auto", bgcolor: "#EAB308", color: "#FFFFFF", fontWeight: 700 }} />
          </Box>
        </Box>

        <Divider sx={{ borderColor: "#1E293B" }} />
        <Box sx={{ p: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" sx={{ width: 40, height: 40 }} />
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={600} color="#FFFFFF" variant="body2">Michael Chen</Typography>
              <Typography variant="caption" color="#94A3B8">Super Admin</Typography>
            </Box>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Box>
              <Typography variant="h5" fontWeight={700} color="#111827">Security Policies</Typography>
              <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
                <Link component={RouterLink} to="/" underline="hover" color="#2563EB">Home</Link>
                <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">IAM</Link>
                <Typography color="#111827">Security Policies</Typography>
              </Breadcrumbs>
            </Box>
            <Stack direction="row" spacing={2} alignItems="center">
              <IconButton sx={{ bgcolor: "#F3F4F6" }}>
                <Bell size={18} color="#475569" />
              </IconButton>
              <Button variant="contained" startIcon={<Plus size={16} />} sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
                Create Policy
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ p: 4 }}>
          <Card sx={{ borderRadius: 3, bgcolor: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)", color: "#FFFFFF", mb: 3 }}>
            <CardContent>
              <Stack direction={{ xs: "column", lg: "row" }} spacing={3} alignItems={{ lg: "center" }} justifyContent="space-between">
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>Policy Configuration Center</Typography>
                  <Typography variant="body2" color="rgba(255,255,255,0.8)">
                    Manage authentication, authorization, and session policies to ensure enterprise-grade security across your organization
                  </Typography>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mt: 2 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Shield size={16} />
                      <Typography variant="body2">3 Active Policies</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Activity size={16} />
                      <Typography variant="body2">2 Require Review</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <CheckCircle size={16} />
                      <Typography variant="body2">98% Compliance Score</Typography>
                    </Stack>
                  </Stack>
                </Box>
                <Box sx={{ width: 72, height: 72, bgcolor: "rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Shield size={32} />
                </Box>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box sx={{ width: 40, height: 40, bgcolor: "#DCFCE7", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CheckCircle size={20} color="#16A34A" />
                </Box>
                <Box>
                  <Typography fontWeight={700} color="#111827">Compliance Status: Excellent</Typography>
                  <Typography variant="body2" color="#6B7280">All critical policies are active and meet industry standards (ISO 2, ISO 27001)</Typography>
                </Box>
              </Stack>
              <Button variant="text" endIcon={<ChevronDown size={16} />} sx={{ mt: 2 }}>
                View Full Report
              </Button>
            </CardContent>
          </Card>

          <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
            {policyCards.map((policy) => {
              const Icon = policy.icon;
              return (
                <Card key={policy.name} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB", bgcolor: policy.bg }}>
                  <CardContent>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                      <Box sx={{ width: 48, height: 48, bgcolor: policy.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon size={20} color="#FFFFFF" />
                      </Box>
                      <Chip label={policy.status} size="small" sx={{ bgcolor: policy.status === "REVIEW" ? "#FDE68A" : "#22C55E", color: "#FFFFFF", fontWeight: 700 }} />
                    </Stack>
                    <Typography fontWeight={700} color="#111827" sx={{ mb: 1 }}>{policy.name}</Typography>
                    <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>{policy.description}</Typography>
                    <Stack spacing={1} sx={{ mb: 2 }}>
                      {policy.details.map((detail) => (
                        <Stack key={detail.label} direction="row" justifyContent="space-between">
                          <Typography variant="caption" color="#6B7280">{detail.label}</Typography>
                          <Typography variant="caption" fontWeight={700} color="#111827">{detail.value}</Typography>
                        </Stack>
                      ))}
                    </Stack>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="caption" color="#6B7280">Compliance Score</Typography>
                      <Box sx={{ height: 6, bgcolor: "rgba(15,23,42,0.08)", borderRadius: 999, mt: 1 }}>
                        <Box sx={{ width: `${policy.compliance}%`, height: 6, bgcolor: policy.complianceColor, borderRadius: 999 }} />
                      </Box>
                    </Box>
                    <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                      <Chip label="SOC 2" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534" }} />
                      <Chip label="NIST" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534" }} />
                    </Stack>
                    <Button variant="contained" fullWidth sx={{ bgcolor: policy.color, "&:hover": { bgcolor: policy.color } }}>
                      Configure
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </Stack>

          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Typography variant="h6" fontWeight={700} color="#111827">Additional Policy Controls</Typography>
            <Button variant="text">Add Policy</Button>
          </Stack>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
            {additionalControls.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} sx={{ flex: 1, borderRadius: 2, border: "1px solid #E5E7EB" }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                      <Box sx={{ width: 40, height: 40, bgcolor: "#F3F4F6", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon size={18} color={item.color} />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography fontWeight={700} color="#111827">{item.title}</Typography>
                        <Typography variant="caption" color="#6B7280">{item.description}</Typography>
                      </Box>
                    </Stack>
                    <Chip label="Not Configured" size="small" sx={{ bgcolor: "#F3F4F6", color: "#6B7280" }} />
                  </CardContent>
                </Card>
              );
            })}
          </Stack>

          <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Recent Policy Changes</Typography>
          <Card sx={{ borderRadius: 2, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack spacing={2}>
                {changes.map((change) => {
                  const Icon = change.icon;
                  return (
                    <Stack key={change.title} direction="row" spacing={2} alignItems="center" sx={{ p: 2, bgcolor: "#F9FAFB", borderRadius: 2 }}>
                      <Box sx={{ width: 32, height: 32, bgcolor: "#F3F4F6", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon size={16} color={change.color} />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography fontWeight={600} color="#111827">{change.title}</Typography>
                        <Typography variant="caption" color="#6B7280">{change.description}</Typography>
                      </Box>
                      <Box sx={{ textAlign: "right" }}>
                        <Typography variant="caption" color="#6B7280">{change.time}</Typography>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                          {change.avatar ? <Avatar src={change.avatar} sx={{ width: 20, height: 20 }} /> : <Avatar sx={{ width: 20, height: 20, bgcolor: "#E5E7EB", color: "#6B7280", fontSize: 10 }}>SA</Avatar>}
                          <Typography variant="caption" color="#6B7280">by {change.user}</Typography>
                        </Stack>
                      </Box>
                    </Stack>
                  );
                })}
              </Stack>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}
