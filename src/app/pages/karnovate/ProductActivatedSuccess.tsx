import {
  CheckCircle,
  Database,
  Bell,
  Shield,
  Link as LinkIcon,
  Upload,
  Building2,
  Clock,
  FileText,
  ArrowRight,
} from "lucide-react";
import {
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function ProductActivatedSuccess() {
  const completedTasks = [
    {
      icon: Database,
      title: "Database Setup",
      description: "15 tables created successfully",
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
    },
    {
      icon: Bell,
      title: "User Notifications",
      description: "247 users notified via email",
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
    },
    {
      icon: Shield,
      title: "Permissions Setup",
      description: "HR roles and permissions configured",
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
    },
    {
      icon: LinkIcon,
      title: "Integration Setup",
      description: "IAM and tenant management connected",
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
    },
  ];

  const systemMetrics = [
    { label: "Setup Time", value: "2m 34s", color: "#2563EB" },
    { label: "Storage Used", value: "52MB", color: "#7C3AED" },
    { label: "Success Rate", value: "100%", color: "#16A34A" },
    { label: "Errors", value: "0", color: "#EA580C" },
  ];

  const nextSteps = [
    {
      icon: Upload,
      title: "Import Employee Data",
      description: "Upload existing employee records to populate your HRM system",
      action: "Start Import Process",
      actionColor: "#2563EB",
      iconBg: "#EFF6FF",
      iconColor: "#2563EB",
    },
    {
      icon: Building2,
      title: "Configure Departments",
      description: "Set up your organizational structure and department hierarchy",
      action: "Configure Departments",
      actionColor: "#7C3AED",
      iconBg: "#F5F3FF",
      iconColor: "#7C3AED",
    },
    {
      icon: Clock,
      title: "Setup Attendance Policies",
      description: "Define working hours, leave policies, and attendance rules",
      action: "Setup Policies",
      actionColor: "#16A34A",
      iconBg: "#ECFDF3",
      iconColor: "#16A34A",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="#111827">
              Product Activated Successfully
            </Typography>
            <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/products" underline="hover" color="inherit">
                Products & Apps
              </Link>
              <Typography color="#111827">Product Active</Typography>
            </Breadcrumbs>
          </Box>
          <Badge color="error" variant="dot" sx={{ "& .MuiBadge-dot": { width: 10, height: 10, borderRadius: "999px" } }} />
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 900, mx: "auto", px: 4, py: 4 }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3, textAlign: "center" }}>
          <CardContent>
            <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
              <Box sx={{ width: 80, height: 80, bgcolor: "#DCFCE7", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CheckCircle size={48} color="#16A34A" />
              </Box>
            </Box>
            <Typography variant="h4" fontWeight={700} color="#111827" sx={{ mb: 1 }}>
              Human Resource Management
            </Typography>
            <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>
              Product has been successfully activated and is now available for use.
            </Typography>
            <Chip label="Active & Running" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600, fontSize: 14, px: 1.5, py: 0.5 }} />
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Typography fontWeight={600} color="#111827" sx={{ mb: 1 }}>
              Activation Summary
            </Typography>
            <Typography variant="body2" color="#6B7280" sx={{ mb: 3 }}>
              All system changes have been applied successfully
            </Typography>

            <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
              <Box sx={{ flex: 1 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                  <CheckCircle size={18} color="#16A34A" />
                  <Typography fontWeight={600} color="#111827">
                    Completed Tasks
                  </Typography>
                </Stack>
                <Stack spacing={1.5}>
                  {completedTasks.map((task) => {
                    const Icon = task.icon;
                    return (
                      <Box key={task.title} sx={{ display: "flex", alignItems: "flex-start", gap: 2, p: 1.5, bgcolor: "#F9FAFB", borderRadius: 2 }}>
                        <Box sx={{ bgcolor: task.iconBg, p: 1, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Icon size={16} color={task.iconColor} />
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="body2" fontWeight={600} color="#111827">
                            {task.title}
                          </Typography>
                          <Typography variant="caption" color="#6B7280">
                            {task.description}
                          </Typography>
                        </Box>
                        <CheckCircle size={16} color="#16A34A" />
                      </Box>
                    );
                  })}
                </Stack>
              </Box>

              <Box sx={{ flex: 1 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                  <FileText size={18} color="#2563EB" />
                  <Typography fontWeight={600} color="#111827">
                    System Metrics
                  </Typography>
                </Stack>
                <Stack spacing={2}>
                  {systemMetrics.map((metric) => (
                    <Box key={metric.label} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 1.5, bgcolor: "#EFF6FF", borderRadius: 2 }}>
                      <Typography variant="body2" color="#374151">
                        {metric.label}
                      </Typography>
                      <Typography variant="h6" fontWeight={700} sx={{ color: metric.color }}>
                        {metric.value}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
                <Box sx={{ mt: 2, p: 2, bgcolor: "#ECFDF3", borderRadius: 2, border: "1px solid #BBF7D0" }}>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography variant="body2" color="#374151" fontWeight={600}>
                      System Health
                    </Typography>
                    <Typography variant="body2" color="#166534" fontWeight={700}>
                      Excellent
                    </Typography>
                  </Stack>
                  <LinearProgress variant="determinate" value={100} sx={{ height: 8, borderRadius: 4, bgcolor: "#BBF7D0", "& .MuiLinearProgress-bar": { bgcolor: "#16A34A" } }} />
                </Box>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Typography fontWeight={600} color="#111827" sx={{ mb: 1 }}>
              Next Steps
            </Typography>
            <Typography variant="body2" color="#6B7280" sx={{ mb: 3 }}>
              Complete your HRM setup with these recommended actions
            </Typography>

            <Stack spacing={2}>
              {nextSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <Box key={step.title} sx={{ display: "flex", gap: 2, p: 2, borderRadius: 2, border: "1px solid #E5E7EB" }}>
                    <Box sx={{ bgcolor: step.iconBg, p: 1.5, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={22} color={step.iconColor} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={600} color="#111827">
                        {step.title}
                      </Typography>
                      <Typography variant="body2" color="#6B7280">
                        {step.description}
                      </Typography>
                    </Box>
                    <Button variant="text" endIcon={<ArrowRight size={16} />} sx={{ color: step.actionColor }}>
                      {step.action}
                    </Button>
                  </Box>
                );
              })}
            </Stack>
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <Button variant="outlined" startIcon={<FileText size={16} />} fullWidth>
            View All Products
          </Button>
          <Button variant="contained" startIcon={<Building2 size={16} />} fullWidth sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
            Configure HRM Settings
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
