import { BarChart3, Sparkles, Users, Shield, Smartphone, Check, AlertTriangle } from "lucide-react";
import {
  Avatar,
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Link,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function ProductEnablementToggle() {
  const tenant = {
    name: "Acme Corporation",
    id: "TNT-001",
    domain: "acme.example.com",
    plan: "Enterprise Plan",
    status: "Active",
    users: 47,
  };

  const products = [
    {
      id: "analytics",
      icon: BarChart3,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      name: "Analytics Suite",
      description: "Advanced data analytics and reporting",
      features: [
        "Real-time dashboards and visualizations",
        "Custom report builder",
        "Data export capabilities",
        "API access for integrations",
      ],
      currentStatus: {
        badge: "Active: 23 users actively using analytics features",
        usage: "Usage: 156 reports generated this month",
        badgeColor: "#DCFCE7",
        textColor: "#166534",
      },
      lastAccessed: "2 hours ago",
      enabled: true,
    },
    {
      id: "ai-assistant",
      icon: Sparkles,
      iconBg: "#EDE9FE",
      iconColor: "#7C3AED",
      name: "AI Assistant",
      description: "Intelligent automation and insights",
      features: [
        "Natural language query processing",
        "Automated workflow suggestions",
        "Predictive analytics",
        "Smart notifications",
      ],
      currentStatus: {
        badge: "Active: 31 users leveraging AI features",
        usage: "Usage: 89 AI queries processed today",
        badgeColor: "#DCFCE7",
        textColor: "#166534",
      },
      lastAccessed: "15 minutes ago",
      enabled: true,
    },
    {
      id: "collaboration",
      icon: Users,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      name: "Collaboration Hub",
      description: "Team communication and project management",
      features: [
        "Real-time messaging and chat",
        "Project boards and task management",
        "File sharing and version control",
        "Video conferencing integration",
      ],
      currentStatus: {
        impact: "Impact Warning",
        warning: "Enabling this will affect all users. Consider notifying your team before activation.",
        warningColor: "#FEE2E2",
        warningText: "#B91C1C",
      },
      status: "Not Activated",
      enabled: false,
    },
    {
      id: "security",
      icon: Shield,
      iconBg: "#FEE2E2",
      iconColor: "#DC2626",
      name: "Advanced Security",
      description: "Enhanced security monitoring and controls",
      features: [
        "Multi-factor authentication enforcement",
        "Advanced threat detection",
        "Security audit trails",
        "Compliance reporting",
      ],
      currentStatus: {
        impact: "Critical Warning",
        warning: "High Impact: Disabling will remove MFA requirements and security monitoring for all 47 users.",
        warningColor: "#FED7AA",
        warningText: "#9A3412",
      },
      lastAccessed: "1 hour ago",
      enabled: true,
    },
    {
      id: "mobile",
      icon: Smartphone,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      name: "Mobile Access",
      description: "Native mobile applications",
      features: [
        "iOS and Android applications",
        "Offline data synchronization",
        "Push notifications",
        "Biometric authentication",
      ],
      currentStatus: {
        badge: "Status: Not Activated",
        badgeColor: "#F3F4F6",
        textColor: "#374151",
      },
      enabled: true,
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="#111827">
              Product Enablement
            </Typography>
            <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="inherit">
                IAM
              </Link>
              <Link component={RouterLink} to="/karnovate/tenants" underline="hover" color="inherit">
                Tenants
              </Link>
              <Typography color="#111827">Product Enablement</Typography>
            </Breadcrumbs>
          </Box>
          <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
            Save Changes
          </Button>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", px: 4, py: 4 }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }}>
              <Avatar sx={{ width: 64, height: 64, bgcolor: "#2563EB", fontWeight: 700 }}>AC</Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h5" fontWeight={700} color="#111827">
                  {tenant.name}
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  Tenant ID: {tenant.id} • Domain: {tenant.domain}
                </Typography>
              </Box>
              <Stack direction="row" spacing={2} alignItems="center">
                <Chip label={tenant.plan} size="small" sx={{ bgcolor: "#EDE9FE", color: "#6D28D9", fontWeight: 600 }} />
                <Chip label={tenant.status} size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                <Box sx={{ textAlign: "right" }}>
                  <Typography variant="h5" fontWeight={700} color="#111827">
                    {tenant.users}
                  </Typography>
                  <Typography variant="body2" color="#6B7280">
                    Users
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #FDE68A", bgcolor: "#FFFBEB", mb: 3 }}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <AlertTriangle size={20} color="#D97706" />
              <Box>
                <Typography fontWeight={700} color="#92400E">
                  Important Notice
                </Typography>
                <Typography variant="body2" color="#374151">
                  Disabling products will immediately revoke access for all tenant users. This action cannot be undone and may affect ongoing operations.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", md: "row" }} spacing={3} flexWrap="wrap">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <Card key={product.id} sx={{ flex: "1 1 calc(50% - 12px)", borderRadius: 3, border: "1px solid #E5E7EB" }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ bgcolor: product.iconBg, p: 1.5, borderRadius: 2 }}>
                        <Icon size={24} color={product.iconColor} />
                      </Box>
                      <Box>
                        <Typography fontWeight={700} color="#111827">
                          {product.name}
                        </Typography>
                        <Typography variant="body2" color="#6B7280">
                          {product.description}
                        </Typography>
                      </Box>
                    </Stack>
                    <Switch checked={product.enabled} />
                  </Stack>

                  <Stack spacing={1} sx={{ mb: 2 }}>
                    {product.features.map((feature) => (
                      <Stack key={feature} direction="row" spacing={1} alignItems="flex-start">
                        <Check size={14} color="#16A34A" />
                        <Typography variant="body2" color="#374151">
                          {feature}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>

                  {product.currentStatus.badge && (
                    <Box sx={{ bgcolor: product.currentStatus.badgeColor, borderRadius: 2, p: 2, border: "1px solid #E5E7EB", mb: 2 }}>
                      <Typography variant="body2" fontWeight={600} sx={{ color: product.currentStatus.textColor }}>
                        {product.currentStatus.badge}
                      </Typography>
                      {product.currentStatus.usage && (
                        <Typography variant="body2" color="#374151">
                          {product.currentStatus.usage}
                        </Typography>
                      )}
                    </Box>
                  )}

                  {product.currentStatus.impact && (
                    <Box sx={{ bgcolor: product.currentStatus.warningColor, borderRadius: 2, p: 2, border: "1px solid #E5E7EB", mb: 2 }}>
                      <Typography variant="body2" fontWeight={600} sx={{ color: product.currentStatus.warningText }}>
                        {product.currentStatus.impact}
                      </Typography>
                      <Typography variant="body2" color="#374151">
                        {product.currentStatus.warning}
                      </Typography>
                    </Box>
                  )}

                  {product.lastAccessed && (
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="#6B7280">
                        Last accessed:
                      </Typography>
                      <Typography variant="body2" fontWeight={600} color="#111827">
                        {product.lastAccessed}
                      </Typography>
                    </Stack>
                  )}
                  {product.status && (
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="#6B7280">
                        Status:
                      </Typography>
                      <Typography variant="body2" fontWeight={600} color="#111827">
                        {product.status}
                      </Typography>
                    </Stack>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}
