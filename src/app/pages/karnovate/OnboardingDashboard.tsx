import { Users, CheckCircle, Clock, TrendingUp, Plus } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

export function OnboardingDashboard() {
  const activeOnboarding = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      department: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=5",
      startDate: "Dec 15, 2024",
      progress: 60,
      dayStatus: "Day 3",
      statusColor: "warning",
    },
    {
      name: "Mark Wilson",
      role: "Product Manager",
      department: "Product",
      avatar: "https://i.pravatar.cc/150?img=12",
      startDate: "Dec 12, 2024",
      progress: 85,
      dayStatus: "Day 6",
      statusColor: "success",
    },
    {
      name: "Emily Davis",
      role: "UX Designer",
      department: "Design",
      avatar: "https://i.pravatar.cc/150?img=9",
      startDate: "Dec 10, 2024",
      progress: 40,
      dayStatus: "Day 8",
      statusColor: "warning",
    },
    {
      name: "David Kim",
      role: "Sales Representative",
      department: "Sales",
      avatar: "https://i.pravatar.cc/150?img=11",
      startDate: "Dec 8, 2024",
      progress: 75,
      dayStatus: "Day 10",
      statusColor: "info",
    },
  ];

  const onboardingTasks = [
    { name: "Welcome Email", description: "Automated", status: "Complete", statusColor: "success" },
    { name: "IT Setup", description: "Hardware & Accounts", status: "In Progress", statusColor: "info" },
    { name: "HR Documentation", description: "Forms & Policies", status: "Pending", statusColor: "default" },
    { name: "Team Introduction", description: "Meet & Greet", status: "Pending", statusColor: "default" },
    { name: "Training Schedule", description: "Role-specific", status: "Pending", statusColor: "default" },
    { name: "First Week Check-in", description: "Manager Meeting", status: "Pending", statusColor: "default" },
  ];

  const recentActivity = [
    {
      icon: "✅",
      action: "Sarah Johnson started onboarding",
      details: "Engineering department - Senior Developer role",
      time: "2 hours ago",
    },
    {
      icon: "✓",
      action: "Mark Wilson completed IT setup",
      details: "Hardware and system accounts configured",
      time: "4 hours ago",
    },
    {
      icon: "📄",
      action: "Emily Davis submitted documents",
      details: "All required HR forms completed",
      time: "1 day ago",
    },
    {
      icon: "👥",
      action: "David Kim completed orientation",
      details: "Sales team onboarding session completed",
      time: "2 days ago",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Onboarding Dashboard
          </Typography>
          <Typography color="text.secondary">Track onboarding progress and tasks</Typography>
        </Box>
        <Button variant="contained" color="primary" startIcon={<Plus size={16} />}>
          New Onboarding
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Active", value: "12", icon: Users, color: "info.main" },
          { label: "Completed", value: "8", icon: CheckCircle, color: "success.main" },
          { label: "In Progress", value: "6", icon: Clock, color: "warning.main" },
          { label: "Monthly Growth", value: "+15%", icon: TrendingUp, color: "secondary.main" },
        ].map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      bgcolor: stat.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <stat.icon size={20} color="#fff" />
                  </Box>
                  <Box>
                    <Typography variant="h5" fontWeight={700}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Active Onboarding
              </Typography>
              <Stack spacing={2}>
                {activeOnboarding.map((item) => (
                  <Card key={item.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                        <Avatar src={item.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{item.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {item.role} · {item.department}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Start Date: {item.startDate}
                          </Typography>
                          <LinearProgress variant="determinate" value={item.progress} sx={{ mt: 1 }} />
                        </Box>
                        <Chip label={item.dayStatus} color={item.statusColor as any} />
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Onboarding Tasks
                </Typography>
                <Stack spacing={1}>
                  {onboardingTasks.map((task) => (
                    <Stack key={task.name} direction="row" alignItems="center" justifyContent="space-between">
                      <Box>
                        <Typography fontWeight={600}>{task.name}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {task.description}
                        </Typography>
                      </Box>
                      <Chip label={task.status} color={task.statusColor as any} size="small" />
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Recent Activity
                </Typography>
                <Stack spacing={2}>
                  {recentActivity.map((activity) => (
                    <Stack key={activity.action} direction="row" spacing={2} alignItems="center">
                      <Box sx={{ fontSize: 20 }}>{activity.icon}</Box>
                      <Box>
                        <Typography fontWeight={600}>{activity.action}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {activity.details}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {activity.time}
                        </Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
