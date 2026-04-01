import {
  ArrowLeft,
  Settings,
  Edit,
  Users,
  UserPlus,
  Clock,
  Star,
  TrendingUp,
  Shield,
  CheckCircle,
  Database,
} from "lucide-react";
import {
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Link,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function ProductDetailOverview() {
  const tabs = [
    { id: "overview", label: "Overview", icon: Database },
    { id: "users", label: "Users & Access", icon: Users },
    { id: "configuration", label: "Configuration", icon: Settings },
    { id: "security", label: "Security", icon: Shield },
    { id: "analytics", label: "Analytics", icon: TrendingUp },
    { id: "logs", label: "Logs", icon: Clock },
  ];

  const features = [
    { icon: UserPlus, label: "Employee Onboarding", description: "Streamlined recruitment process", iconBg: "#EFF6FF", iconColor: "#2563EB" },
    { icon: Clock, label: "Attendance Tracking", description: "Real-time monitoring", iconBg: "#F5F3FF", iconColor: "#7C3AED" },
    { icon: TrendingUp, label: "Payroll Management", description: "Automated salary processing", iconBg: "#ECFDF3", iconColor: "#16A34A" },
    { icon: Star, label: "Performance Review", description: "360-degree feedback", iconBg: "#FFF7ED", iconColor: "#EA580C" },
  ];

  const usageMetrics = [
    { label: "Active Users", value: "247", change: "+12% this month", color: "#2563EB", changeColor: "#16A34A" },
    { label: "Transactions", value: "1,847", change: "+8% this month", color: "#16A34A", changeColor: "#16A34A" },
    { label: "Uptime", value: "98.5%", change: "Last 30 days", color: "#7C3AED", changeColor: "#6B7280" },
    { label: "User Rating", value: "4.8", change: "Based on 156 reviews", color: "#EA580C", changeColor: "#6B7280" },
  ];

  const recentActivity = [
    { icon: Users, label: "User permissions updated", time: "2 hours ago", color: "#2563EB", bg: "#DBEAFE" },
    { icon: Shield, label: "Security policy enabled", time: "1 day ago", color: "#16A34A", bg: "#DCFCE7" },
    { icon: Settings, label: "System maintenance completed", time: "3 days ago", color: "#7C3AED", bg: "#EDE9FE" },
    { icon: CheckCircle, label: "New module activated", time: "1 week ago", color: "#EA580C", bg: "#FFEDD5" },
  ];

  const quickStats = {
    licenseType: "Enterprise",
    deployment: "Cloud",
    version: "v2.4.1",
    lastUpdated: "2 days ago",
    supportLevel: "Premium",
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
          <Link component={RouterLink} to="/karnovate/products" underline="hover" color="#2563EB" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ArrowLeft size={16} />
            Back to Products
          </Link>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" startIcon={<Settings size={16} />}>
              Settings
            </Button>
            <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }} startIcon={<Edit size={16} />}>
              Manage
            </Button>
          </Stack>
        </Stack>

        <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }}>
          <Box sx={{ bgcolor: "#2563EB", p: 2, borderRadius: 3, width: "fit-content" }}>
            <Users size={32} color="#FFFFFF" />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h4" fontWeight={700} color="#111827">
              Human Resource Management
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 1 }}>
              <Chip label="Active" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
              <Typography variant="body2" color="#6B7280">
                247 Active Users
              </Typography>
            </Stack>
          </Box>
        </Stack>

        <Breadcrumbs sx={{ mt: 3, color: "#6B7280" }}>
          <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
            Home
          </Link>
          <Link component={RouterLink} to="/karnovate/products" underline="hover" color="inherit">
            Products & Apps
          </Link>
          <Typography color="#111827">HRM Details</Typography>
        </Breadcrumbs>
      </Box>

      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB" }}>
        <Tabs value="overview" sx={{ px: 4 }}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return <Tab key={tab.id} value={tab.id} label={tab.label} icon={<Icon size={16} />} iconPosition="start" />;
          })}
        </Tabs>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
          <Stack spacing={3} sx={{ flex: 2 }}>
            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 2 }}>
                  Product Description
                </Typography>
                <Typography variant="body2" color="#374151" sx={{ mb: 3 }}>
                  Our comprehensive Human Resource Management system provides end-to-end solutions for managing your workforce. From employee onboarding to performance evaluation, this platform streamlines all HR processes while ensuring compliance with industry standards and regulations.
                </Typography>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
                  {features.map((feature) => {
                    const Icon = feature.icon;
                    return (
                      <Box key={feature.label} sx={{ flex: 1, bgcolor: feature.iconBg, p: 2, borderRadius: 2 }}>
                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                          <Box sx={{ bgcolor: "#FFFFFF", p: 1, borderRadius: 2 }}>
                            <Icon size={18} color={feature.iconColor} />
                          </Box>
                          <Typography fontWeight={600} color="#111827">
                            {feature.label}
                          </Typography>
                        </Stack>
                        <Typography variant="body2" color="#6B7280">
                          {feature.description}
                        </Typography>
                      </Box>
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 1 }}>
                  Usage Metrics
                </Typography>
                <Typography variant="body2" color="#6B7280" sx={{ mb: 3 }}>
                  Current month performance indicators
                </Typography>
                <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                  {usageMetrics.map((metric) => (
                    <Box key={metric.label} sx={{ flex: 1, textAlign: "center" }}>
                      <Typography variant="h4" fontWeight={700} sx={{ color: metric.color }}>
                        {metric.value}
                      </Typography>
                      <Typography variant="body2" fontWeight={600} color="#111827">
                        {metric.label}
                      </Typography>
                      <Typography variant="caption" sx={{ color: metric.changeColor }}>
                        {metric.change}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Stack>

          <Stack spacing={3} sx={{ flex: 1 }}>
            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography fontWeight={600} color="#111827" sx={{ mb: 2 }}>
                  Quick Stats
                </Typography>
                <Stack spacing={1.5}>
                  {[
                    { label: "License Type", value: quickStats.licenseType },
                    { label: "Deployment", value: quickStats.deployment },
                    { label: "Version", value: quickStats.version },
                    { label: "Last Updated", value: quickStats.lastUpdated },
                  ].map((item) => (
                    <Stack key={item.label} direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" color="#6B7280">
                        {item.label}
                      </Typography>
                      <Typography variant="body2" fontWeight={600} color="#111827">
                        {item.value}
                      </Typography>
                    </Stack>
                  ))}
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2" color="#6B7280">
                      Support Level
                    </Typography>
                    <Chip label={quickStats.supportLevel} size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                  </Stack>
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography fontWeight={600} color="#111827" sx={{ mb: 2 }}>
                  Recent Activity
                </Typography>
                <Stack spacing={2}>
                  {recentActivity.map((activity) => {
                    const Icon = activity.icon;
                    return (
                      <Stack key={activity.label} direction="row" spacing={2} alignItems="flex-start">
                        <Box sx={{ bgcolor: activity.bg, p: 1, borderRadius: 2 }}>
                          <Icon size={16} color={activity.color} />
                        </Box>
                        <Box>
                          <Typography variant="body2" fontWeight={600} color="#111827">
                            {activity.label}
                          </Typography>
                          <Typography variant="caption" color="#6B7280">
                            {activity.time}
                          </Typography>
                        </Box>
                      </Stack>
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
