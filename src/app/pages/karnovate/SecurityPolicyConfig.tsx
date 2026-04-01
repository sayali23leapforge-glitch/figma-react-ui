import { useState } from "react";
import { Link as RouterLink } from "react-router";
import { Shield, Lock, Key, Users, Database, FileText, Eye, Settings, Bell } from "lucide-react";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Link,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

export function SecurityPolicyConfig() {
  const [activeTab, setActiveTab] = useState(3);

  const policies = [
    {
      icon: Key,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      name: "Password Policy",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      lastUpdated: "Last updated 2 days ago",
      description: "Configure password complexity requirements and expiration policies",
      config: [
        { label: "Min Length", value: "8 characters" },
        { label: "Complexity", value: "High" },
        { label: "Expiration", value: "90 days" },
        { label: "Affected Users", value: "247" },
      ],
      buttonText: "Edit Rules",
      buttonColor: "#2563EB",
      buttonIcon: Settings,
    },
    {
      icon: Lock,
      iconBg: "#F3E8FF",
      iconColor: "#7C3AED",
      name: "MFA Policy",
      status: "Pending",
      statusColor: "#FEF3C7",
      statusText: "#A16207",
      lastUpdated: "Changes pending",
      description: "Multi-factor authentication requirements for enhanced security",
      config: [
        { label: "Enforcement", value: "Optional" },
        { label: "Methods", value: "SMS, App" },
        { label: "Grace Period", value: "7 days" },
        { label: "Enrolled Users", value: "156/247" },
      ],
      buttonText: "Enable Enforcement",
      buttonColor: "#7C3AED",
      buttonIcon: Lock,
    },
    {
      icon: Shield,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      name: "Session Policy",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      lastUpdated: "Updated today",
      description: "Session timeout and concurrent login management settings",
      config: [
        { label: "Timeout", value: "30 minutes" },
        { label: "Max Sessions", value: "3 devices" },
        { label: "Remember Me", value: "7 days" },
        { label: "Active Sessions", value: "189" },
      ],
      buttonText: "Timeout Settings",
      buttonColor: "#16A34A",
      buttonIcon: Settings,
    },
    {
      icon: Users,
      iconBg: "#FEE2E2",
      iconColor: "#DC2626",
      name: "Access Control",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      lastUpdated: "Last updated 1 week ago",
      description: "Role-based access control and permission management",
      config: [
        { label: "RBAC Model", value: "Hierarchical" },
        { label: "Default Role", value: "Standard User" },
        { label: "Admin Approval", value: "Required" },
        { label: "Total Roles", value: "12" },
      ],
      buttonText: "Configure",
      buttonColor: "#DC2626",
      buttonIcon: Settings,
    },
    {
      icon: Database,
      iconBg: "#FEF3C7",
      iconColor: "#D97706",
      name: "Data Retention",
      status: "Review Needed",
      statusColor: "#FFEDD5",
      statusText: "#C2410C",
      lastUpdated: "Expires in 30 days",
      description: "Data lifecycle management and automatic cleanup policies",
      config: [
        { label: "Log Retention", value: "1 year" },
        { label: "User Data", value: "3 years" },
        { label: "Backups", value: "7 years" },
        { label: "Auto Cleanup", value: "Enabled" },
      ],
      buttonText: "Review Policy",
      buttonColor: "#D97706",
      buttonIcon: Eye,
    },
    {
      icon: FileText,
      iconBg: "#EDE9FE",
      iconColor: "#7C3AED",
      name: "Compliance",
      status: "Compliant",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      lastUpdated: "SOC 2, GDPR",
      description: "Regulatory compliance and audit trail management",
      config: [
        { label: "Standards", value: "SOC 2, GDPR" },
        { label: "Audit Logs", value: "Enabled" },
        { label: "Last Audit", value: "15 days ago" },
        { label: "Next Review", value: "45 days" },
      ],
      buttonText: "View Report",
      buttonColor: "#7C3AED",
      buttonIcon: Eye,
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={800} color="#111827">Security Policy Management</Typography>
            <Breadcrumbs sx={{ color: "#6B7280", mt: 1 }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">Home</Link>
              <Link component={RouterLink} to="/karnovate/security" underline="hover" color="#2563EB">Security</Link>
              <Typography color="#111827">Policies</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ position: "relative" }}>
              <Box sx={{ position: "absolute", top: -4, right: -4, bgcolor: "#EF4444", color: "#FFFFFF", width: 20, height: 20, borderRadius: "50%", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                3
              </Box>
              <IconButton sx={{ bgcolor: "#F3F4F6" }}>
                <Bell size={18} color="#475569" />
              </IconButton>
            </Box>
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>New Policy</Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }} justifyContent="space-between">
              <Stack direction="row" spacing={3} alignItems="center">
                <Box sx={{ width: 56, height: 56, bgcolor: "#2563EB", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Shield size={24} color="#FFFFFF" />
                </Box>
                <Box>
                  <Typography variant="h6" fontWeight={700} color="#111827">IAM Security Suite</Typography>
                  <Typography variant="body2" color="#6B7280">Identity and Access Management Platform</Typography>
                  <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Box sx={{ width: 8, height: 8, bgcolor: "#22C55E", borderRadius: "50%" }} />
                      <Typography variant="body2" color="#6B7280">Active</Typography>
                    </Stack>
                    <Typography variant="body2" color="#9CA3AF">Version 2.1.0</Typography>
                    <Typography variant="body2" color="#9CA3AF">247 Users</Typography>
                  </Stack>
                </Box>
              </Stack>
              <Stack direction="row" spacing={2}>
                <Button variant="outlined">Configure</Button>
                <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>Save Changes</Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)}>
            {['Overview','Users','Roles','Security Policies','Access'].map((label, index) => (
              <Tab key={label} label={label} value={index} />
            ))}
          </Tabs>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Typography variant="h6" fontWeight={700} color="#111827">Security Policy Configuration</Typography>
            <Typography variant="body2" color="#6B7280" sx={{ mb: 3 }}>Configure and manage security policies for your organization</Typography>

            <Stack direction={{ xs: "column", md: "row" }} spacing={3} flexWrap="wrap">
              {policies.map((policy) => {
                const Icon = policy.icon;
                const ButtonIcon = policy.buttonIcon;
                return (
                  <Card key={policy.name} sx={{ flex: "1 1 360px", borderRadius: 3, border: "1px solid #E5E7EB" }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                        <Box sx={{ width: 48, height: 48, bgcolor: policy.iconBg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Icon size={20} color={policy.iconColor} />
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700} color="#111827">{policy.name}</Typography>
                          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                            <Chip label={policy.status} size="small" sx={{ bgcolor: policy.statusColor, color: policy.statusText, fontWeight: 600 }} />
                            <Typography variant="caption" color="#6B7280">{policy.lastUpdated}</Typography>
                          </Stack>
                        </Box>
                      </Stack>
                      <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>{policy.description}</Typography>
                      <Stack direction="row" spacing={2} flexWrap="wrap" sx={{ mb: 2 }}>
                        {policy.config.map((item) => (
                          <Box key={item.label} sx={{ flex: "1 1 160px", bgcolor: "#F9FAFB", borderRadius: 2, p: 1.5 }}>
                            <Typography variant="caption" color="#6B7280">{item.label}</Typography>
                            <Typography variant="body2" fontWeight={700} color="#111827">{item.value}</Typography>
                          </Box>
                        ))}
                      </Stack>
                      <Stack direction="row" spacing={2}>
                        <Button variant="contained" startIcon={<ButtonIcon size={16} />} sx={{ bgcolor: policy.buttonColor, "&:hover": { bgcolor: policy.buttonColor } }}>
                          {policy.buttonText}
                        </Button>
                        <Button variant="outlined" startIcon={<Eye size={16} />}>Preview</Button>
                      </Stack>
                    </CardContent>
                  </Card>
                );
              })}
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
