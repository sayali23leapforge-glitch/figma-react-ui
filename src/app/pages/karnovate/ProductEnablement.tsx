import { BarChart3, Sparkles, Users, Shield, Smartphone, Check, AlertTriangle } from "lucide-react";
import {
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

export function ProductEnablement() {
  const products = [
    {
      icon: BarChart3,
      name: "Analytics Suite",
      desc: "Advanced data analytics and reporting",
      color: "#DBEAFE",
      enabled: true,
      features: [
        "Real-time dashboards and visualizations",
        "Custom report builder",
        "Data export capabilities",
        "API access for integrations",
      ],
      currentStatus: "Current Status",
      activeUsers: "23 users actively using analytics features",
      usage: "156 reports generated this month",
      lastAccessed: "2 hours ago",
    },
    {
      icon: Sparkles,
      name: "AI Assistant",
      desc: "Intelligent automation and insights",
      color: "#EDE9FE",
      enabled: true,
      features: [
        "Natural language query processing",
        "Automated workflow suggestions",
        "Predictive analytics",
        "Smart notifications",
      ],
      currentStatus: "Current Status",
      activeUsers: "31 users leveraging AI features",
      usage: "89 AI queries processed today",
      lastAccessed: "15 minutes ago",
    },
    {
      icon: Users,
      name: "Collaboration Hub",
      desc: "Team communication and project management",
      color: "#DCFCE7",
      enabled: false,
      features: [
        "Real-time messaging and chat",
        "Project boards and task management",
        "File sharing and version control",
        "Video conferencing integration",
      ],
      impact: "Impact Warning",
      impactDesc: "Enabling this will affect all users. Consider notifying your team before activation.",
      status: "Not Activated",
    },
    {
      icon: Shield,
      name: "Advanced Security",
      desc: "Enhanced security monitoring and controls",
      color: "#FEE2E2",
      enabled: true,
      features: [
        "Multi-factor authentication enforcement",
        "Advanced threat detection",
        "Security audit trails",
        "Compliance reporting",
      ],
      critical: "Critical Warning",
      criticalDesc: "High Impact: Disabling will remove MFA requirements and security monitoring for all 47 users.",
      lastScan: "1 hour ago",
    },
    {
      icon: Smartphone,
      name: "Mobile Access",
      desc: "Native mobile applications",
      color: "#DBEAFE",
      enabled: true,
      features: [
        "iOS and Android applications",
        "Offline data synchronization",
        "Push notifications",
        "Biometric authentication",
      ],
      currentStatus: "Current Status",
      activeUsers: "Active on mobile",
      usage: "12 active mobile sessions",
      lastAccessed: "10 minutes ago",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#111827">
            Product Enablement
          </Typography>
          <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
            <Link underline="hover" color="#2563EB">
              Home
            </Link>
            <Link underline="hover" color="#2563EB">
              IAM
            </Link>
            <Link underline="hover" color="#2563EB">
              Tenants
            </Link>
            <Typography color="#111827">Product Enablement</Typography>
          </Breadcrumbs>
        </Box>
        <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
          Save Changes
        </Button>
      </Stack>

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }}>
            <Box sx={{ width: 64, height: 64, bgcolor: "#A855F7", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", fontWeight: 700, fontSize: 20 }}>
              AC
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" fontWeight={700} color="#111827">
                Acme Corporation
              </Typography>
              <Typography variant="body2" color="#6B7280">
                Tenant ID: TKT-001 • Domain: acme.example.com
              </Typography>
              <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                <Chip label="Enterprise Plan" size="small" sx={{ bgcolor: "#F3E8FF", color: "#6D28D9", fontWeight: 600 }} />
                <Chip label="Active" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                <Typography variant="body2" color="#6B7280">
                  47 Users
                </Typography>
              </Stack>
            </Box>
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
            <Card key={product.name} sx={{ flex: "1 1 calc(50% - 12px)", borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ width: 56, height: 56, bgcolor: product.color, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={28} color="#111827" />
                    </Box>
                    <Box>
                      <Typography fontWeight={700} color="#111827">
                        {product.name}
                      </Typography>
                      <Typography variant="body2" color="#6B7280">
                        {product.desc}
                      </Typography>
                    </Box>
                  </Stack>
                  <Switch defaultChecked={product.enabled} />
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

                {product.enabled && product.currentStatus && (
                  <Box sx={{ bgcolor: "#ECFDF3", borderRadius: 2, border: "1px solid #BBF7D0", p: 2 }}>
                    <Typography variant="body2" fontWeight={600} color="#166534" sx={{ mb: 1 }}>
                      {product.currentStatus}
                    </Typography>
                    {product.activeUsers && (
                      <Typography variant="body2" color="#374151">
                        <strong>Active:</strong> {product.activeUsers}
                      </Typography>
                    )}
                    {product.usage && (
                      <Typography variant="body2" color="#374151">
                        <strong>Usage:</strong> {product.usage}
                      </Typography>
                    )}
                    {product.lastAccessed && (
                      <Typography variant="caption" color="#6B7280">
                        Last accessed: {product.lastAccessed}
                      </Typography>
                    )}
                    {product.lastScan && (
                      <Typography variant="caption" color="#6B7280">
                        Last security scan: {product.lastScan}
                      </Typography>
                    )}
                  </Box>
                )}

                {!product.enabled && product.impact && (
                  <Box sx={{ bgcolor: "#FEF2F2", borderRadius: 2, border: "1px solid #FECACA", p: 2 }}>
                    <Typography variant="body2" fontWeight={600} color="#991B1B" sx={{ mb: 1 }}>
                      {product.impact}
                    </Typography>
                    <Typography variant="body2" color="#374151">
                      {product.impactDesc}
                    </Typography>
                    {product.status && (
                      <Typography variant="caption" color="#6B7280">
                        Status: {product.status}
                      </Typography>
                    )}
                  </Box>
                )}

                {product.enabled && product.critical && (
                  <Box sx={{ bgcolor: "#FFF7ED", borderRadius: 2, border: "1px solid #FED7AA", p: 2 }}>
                    <Typography variant="body2" fontWeight={600} color="#9A3412" sx={{ mb: 1 }}>
                      {product.critical}
                    </Typography>
                    <Typography variant="body2" color="#374151">
                      {product.criticalDesc}
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          );
        })}
      </Stack>
    </Box>
  );
}
