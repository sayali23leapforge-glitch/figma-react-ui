import {
  Target,
  Users,
  BarChart3,
  TrendingUp,
  Award,
  Calendar,
  CheckCircle,
  Clock,
} from "lucide-react";
import {
  Avatar,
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

export function PerformanceManagementFlow() {
  const stats = [
    { label: "Active Reviews", value: "34", icon: Target, color: "#2563EB", bg: "#EFF6FF", iconBg: "#DBEAFE" },
    { label: "Employees", value: "247", icon: Users, color: "#16A34A", bg: "#ECFDF3", iconBg: "#DCFCE7" },
    { label: "Completion Rate", value: "78%", icon: BarChart3, color: "#7C3AED", bg: "#F5F3FF", iconBg: "#EDE9FE" },
    { label: "Avg Rating", value: "4.2", icon: TrendingUp, color: "#EA580C", bg: "#FFF7ED", iconBg: "#FFEDD5" },
  ];

  const reviewCycle = [
    {
      phase: "Goal Setting",
      status: "completed",
      description: "Define objectives and KPIs for the review period",
      completedCount: 247,
      totalCount: 247,
      percentage: 100,
      icon: Target,
      color: "#16A34A",
      bg: "#ECFDF3",
    },
    {
      phase: "Self Assessment",
      status: "completed",
      description: "Employee self-evaluation and reflection",
      completedCount: 234,
      totalCount: 247,
      percentage: 95,
      icon: CheckCircle,
      color: "#16A34A",
      bg: "#ECFDF3",
    },
    {
      phase: "Manager Review",
      status: "in-progress",
      description: "Manager evaluation and feedback",
      completedCount: 189,
      totalCount: 247,
      percentage: 77,
      icon: Users,
      color: "#2563EB",
      bg: "#EFF6FF",
    },
    {
      phase: "Calibration",
      status: "pending",
      description: "Cross-team rating normalization",
      completedCount: 0,
      totalCount: 247,
      percentage: 0,
      icon: BarChart3,
      color: "#6B7280",
      bg: "#F3F4F6",
    },
    {
      phase: "Final Review",
      status: "pending",
      description: "HR approval and finalization",
      completedCount: 0,
      totalCount: 247,
      percentage: 0,
      icon: Award,
      color: "#6B7280",
      bg: "#F3F4F6",
    },
  ];

  const activeReviews = [
    {
      employee: "Sarah Mitchell",
      position: "Senior Designer",
      avatar: "https://i.pravatar.cc/150?img=1",
      status: "Manager Review",
      statusColor: "#1D4ED8",
      statusBg: "#DBEAFE",
      progress: 60,
      dueDate: "2 days",
      manager: "Michael Chen",
    },
    {
      employee: "James Rodriguez",
      position: "Software Engineer",
      avatar: "https://i.pravatar.cc/150?img=2",
      status: "Self Assessment",
      statusColor: "#854D0E",
      statusBg: "#FEF9C3",
      progress: 40,
      dueDate: "5 days",
      manager: "Anna Thompson",
    },
    {
      employee: "Lisa Anderson",
      position: "Product Manager",
      avatar: "https://i.pravatar.cc/150?img=3",
      status: "Completed",
      statusColor: "#166534",
      statusBg: "#DCFCE7",
      progress: 100,
      dueDate: "Completed",
      manager: "David Park",
    },
  ];

  const upcomingMilestones = [
    { date: "Jan 31", event: "Manager Reviews Due", color: "#DC2626" },
    { date: "Feb 5", event: "Calibration Meeting", color: "#2563EB" },
    { date: "Feb 10", event: "Final Reviews", color: "#7C3AED" },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="#111827">
              Performance Management
            </Typography>
            <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/hrm" underline="hover" color="inherit">
                HRM
              </Link>
              <Typography color="#111827">Performance Management</Typography>
            </Breadcrumbs>
          </Box>
          <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
            Start New Review Cycle
          </Button>
        </Stack>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat) => {
            const StatIcon = stat.icon;
            return (
              <Card key={stat.label} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB", bgcolor: stat.bg }}>
                <CardContent>
                  <Box sx={{ bgcolor: stat.iconBg, p: 1.5, borderRadius: 2, width: "fit-content", mb: 2 }}>
                    <StatIcon size={24} color={stat.color} />
                  </Box>
                  <Typography variant="h4" fontWeight={700} color="#111827">
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" color="#6B7280">
                    {stat.label}
                  </Typography>
                </CardContent>
              </Card>
            );
          })}
        </Stack>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
          <Stack spacing={3} sx={{ flex: 2 }}>
            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 3 }}>
                  Performance Review Cycle - Q1 2024
                </Typography>
                <Stack spacing={3}>
                  {reviewCycle.map((phase, index) => {
                    const PhaseIcon = phase.icon;
                    const isLast = index === reviewCycle.length - 1;
                    return (
                      <Stack key={phase.phase} direction="row" spacing={3} alignItems="flex-start">
                        <Stack alignItems="center" spacing={1}>
                          <Box
                            sx={{
                              bgcolor: phase.bg,
                              p: 1.5,
                              borderRadius: "999px",
                              border: phase.status === "completed" ? "4px solid #DCFCE7" : phase.status === "in-progress" ? "4px solid #DBEAFE" : "4px solid transparent",
                            }}
                          >
                            <PhaseIcon size={24} color={phase.color} />
                          </Box>
                          {!isLast && <Box sx={{ width: 2, height: 60, bgcolor: phase.status === "completed" ? "#86EFAC" : "#E5E7EB" }} />}
                        </Stack>
                        <Box sx={{ flex: 1 }}>
                          <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" spacing={2}>
                            <Box>
                              <Typography fontWeight={600} color="#111827">
                                {phase.phase}
                              </Typography>
                              <Typography variant="body2" color="#6B7280">
                                {phase.description}
                              </Typography>
                            </Box>
                            <Chip
                              label={phase.status === "completed" ? "Completed" : phase.status === "in-progress" ? "In Progress" : "Pending"}
                              sx={{
                                bgcolor: phase.status === "completed" ? "#DCFCE7" : phase.status === "in-progress" ? "#DBEAFE" : "#F3F4F6",
                                color: phase.status === "completed" ? "#166534" : phase.status === "in-progress" ? "#1D4ED8" : "#374151",
                                fontWeight: 600,
                              }}
                            />
                          </Stack>
                          <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 2 }}>
                            <LinearProgress variant="determinate" value={phase.percentage} sx={{ flex: 1, height: 8, borderRadius: 4 }} />
                            <Typography variant="body2" fontWeight={600} color="#111827" sx={{ minWidth: 100 }}>
                              {phase.completedCount}/{phase.totalCount} ({phase.percentage}%)
                            </Typography>
                          </Stack>
                        </Box>
                      </Stack>
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Typography variant="h6" fontWeight={600} color="#111827">
                    Active Reviews
                  </Typography>
                  <Link component={RouterLink} to="/karnovate/hrm/performance/all" underline="hover" color="#2563EB" variant="body2">
                    View All
                  </Link>
                </Stack>
                <Stack spacing={2}>
                  {activeReviews.map((review) => (
                    <Card key={review.employee} variant="outlined" sx={{ borderRadius: 2, borderColor: "#E5E7EB" }}>
                      <CardContent>
                        <Stack direction="row" spacing={2} alignItems="flex-start">
                          <Avatar src={review.avatar} sx={{ width: 48, height: 48 }} />
                          <Box sx={{ flex: 1 }}>
                            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1 }}>
                              <Box>
                                <Typography fontWeight={600} color="#111827">
                                  {review.employee}
                                </Typography>
                                <Typography variant="body2" color="#6B7280">
                                  {review.position}
                                </Typography>
                                <Typography variant="caption" color="#6B7280">
                                  Manager: {review.manager}
                                </Typography>
                              </Box>
                              <Chip label={review.status} sx={{ bgcolor: review.statusBg, color: review.statusColor, fontWeight: 600 }} />
                            </Stack>
                            <Stack direction="row" spacing={2} alignItems="center">
                              <LinearProgress variant="determinate" value={review.progress} sx={{ flex: 1, height: 8, borderRadius: 4 }} />
                              <Typography variant="body2" fontWeight={600} color="#111827">
                                {review.progress}%
                              </Typography>
                            </Stack>
                            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                              <Clock size={14} color="#6B7280" />
                              <Typography variant="caption" color="#6B7280">
                                Due in {review.dueDate}
                              </Typography>
                            </Stack>
                          </Box>
                        </Stack>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Stack>

          <Stack spacing={3} sx={{ flex: 1 }}>
            <Card sx={{ borderRadius: 3, bgcolor: "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)", color: "#FFFFFF" }}>
              <CardContent>
                <Typography fontWeight={600} sx={{ mb: 0.5 }}>
                  Q1 2024 Review Cycle
                </Typography>
                <Typography variant="body2" sx={{ color: "#BFDBFE", mb: 2 }}>
                  January 1 - March 31, 2024
                </Typography>
                <Box sx={{ bgcolor: "rgba(255,255,255,0.2)", borderRadius: 2, p: 2, mb: 2 }}>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography variant="body2">Overall Progress</Typography>
                    <Typography variant="body2" fontWeight={600}>
                      77%
                    </Typography>
                  </Stack>
                  <LinearProgress variant="determinate" value={77} sx={{ height: 8, borderRadius: 4, bgcolor: "rgba(255,255,255,0.2)", "& .MuiLinearProgress-bar": { bgcolor: "#FFFFFF" } }} />
                </Box>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Clock size={16} color="#FFFFFF" />
                  <Typography variant="body2">15 days remaining</Typography>
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography fontWeight={600} color="#111827" sx={{ mb: 2 }}>
                  Upcoming Milestones
                </Typography>
                <Stack spacing={2}>
                  {upcomingMilestones.map((milestone) => (
                    <Box key={milestone.event} sx={{ p: 2, bgcolor: "#F9FAFB", borderRadius: 2, display: "flex", gap: 2, alignItems: "flex-start" }}>
                      <Box sx={{ bgcolor: "#FFFFFF", borderRadius: 2, p: 1, border: "1px solid #E5E7EB" }}>
                        <Calendar size={16} color={milestone.color} />
                      </Box>
                      <Box>
                        <Typography variant="body2" fontWeight={600} color="#111827">
                          {milestone.event}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          {milestone.date}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography fontWeight={600} color="#111827" sx={{ mb: 2 }}>
                  Quick Actions
                </Typography>
                <Stack spacing={1.5}>
                  <Button variant="outlined" startIcon={<Target size={16} />}>
                    Set Goals
                  </Button>
                  <Button variant="outlined" startIcon={<BarChart3 size={16} />}>
                    View Reports
                  </Button>
                  <Button variant="outlined" startIcon={<Users size={16} />}>
                    Team Performance
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
