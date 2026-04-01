import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  IconButton,
  Link as MuiLink,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  LinearProgress,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import FilterListIcon from "@mui/icons-material/FilterList";
import DownloadIcon from "@mui/icons-material/Download";
import MoreVertIcon from "@mui/icons-material/MoreVert";

export function OnboardingDashboardEnhanced() {
  const stats = [
    {
      label: "Active Onboarding",
      value: "5",
      icon: <PersonAddIcon />,
      color: "#1d4ed8",
      bg: "#eff6ff",
    },
    {
      label: "Completed This Month",
      value: "23",
      badge: "+2",
      badgeColor: "#dcfce7",
      badgeText: "#15803d",
      icon: <CheckCircleIcon />,
      color: "#15803d",
      bg: "#dcfce7",
    },
    {
      label: "Avg. Days to Complete",
      value: "6.8",
      badge: "7.2 days",
      badgeColor: "#fef3c7",
      badgeText: "#b45309",
      icon: <AccessTimeIcon />,
      color: "#b45309",
      bg: "#fef3c7",
    },
    {
      label: "Completion Rate",
      value: "94%",
      badge: "+5%",
      badgeColor: "#f3e8ff",
      badgeText: "#6b21a8",
      icon: <TrendingUpIcon />,
      color: "#6b21a8",
      bg: "#f3e8ff",
    },
  ];

  const onboardingProgress = [
    {
      name: "Sarah Mitchell",
      position: "UX Designer",
      department: "Design Team",
      avatar: "https://i.pravatar.cc/150?img=1",
      startDate: "Started 3 days ago",
      currentPhase: "Current: IT Setup & Equipment",
      progress: 75,
    },
    {
      name: "James Rodriguez",
      position: "Backend Developer",
      department: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=2",
      startDate: "Started 1 day ago",
      currentPhase: "Current: Documentation Review",
      progress: 45,
    },
    {
      name: "Anna Thompson",
      position: "Product Manager",
      department: "Product",
      avatar: "https://i.pravatar.cc/150?img=3",
      startDate: "Started 5 days ago",
      currentPhase: "Current: Final Review & Feedback",
      progress: 90,
    },
  ];

  const checklistItems = [
    { title: "Welcome Email", status: "completed", assignee: "Automated" },
    { title: "Contract Signing", status: "completed", assignee: "HR Department" },
    { title: "IT Setup", status: "in-progress", assignee: "IT Department" },
    { title: "Team Introduction", status: "pending", assignee: "Team Lead" },
    { title: "Training Sessions", status: "pending", assignee: "L&D Team" },
    { title: "30-Day Review", status: "pending", assignee: "Manager" },
  ];

  const recentActivity = [
    {
      employee: "Sarah Mitchell",
      department: "Design",
      startDate: "Jan 15, 2024",
      progress: 75,
      status: "In Progress",
      statusColor: "#e3f2fd",
      statusText: "#1d4ed8",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      employee: "James Rodriguez",
      department: "Engineering",
      startDate: "Jan 17, 2024",
      progress: 45,
      status: "Active",
      statusColor: "#dcfce7",
      statusText: "#15803d",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      employee: "Anna Thompson",
      department: "Product",
      startDate: "Jan 13, 2024",
      progress: 90,
      status: "Near Complete",
      statusColor: "#f3e8ff",
      statusText: "#6b21a8",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
    {
      employee: "David Park",
      department: "Marketing",
      startDate: "Jan 16, 2024",
      progress: 60,
      status: "In Progress",
      statusColor: "#fef3c7",
      statusText: "#b45309",
      avatar: "https://i.pravatar.cc/150?img=4",
    },
    {
      employee: "Michael Brown",
      department: "Sales",
      startDate: "Jan 14, 2024",
      progress: 55,
      status: "In Progress",
      statusColor: "#ffedd5",
      statusText: "#c2410c",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="text.primary">
              Onboarding
            </Typography>
            <Breadcrumbs sx={{ mt: 1 }}>
              <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
                Home
              </MuiLink>
              <MuiLink component={RouterLink} to="/karnovate/hrm" underline="hover" color="text.secondary">
                HRM
              </MuiLink>
              <Typography color="text.primary">Onboarding</Typography>
            </Breadcrumbs>
          </Box>
          <Button variant="contained" color="warning">
            Start Onboarding
          </Button>
        </Stack>
      </Box>

      <Box sx={{ p: 4 }}>
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => (
            <Grid item xs={12} sm={6} md={3} key={stat.label}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Box sx={{ width: 48, height: 48, bgcolor: stat.bg, color: stat.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {stat.icon}
                  </Box>
                  {stat.badge && (
                    <Chip label={stat.badge} size="small" sx={{ bgcolor: stat.badgeColor, color: stat.badgeText }} />
                  )}
                </Stack>
                <Typography variant="h4" fontWeight={700} color="text.primary">
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
            <Stack spacing={3}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Typography fontWeight={700} color="text.primary">
                    Onboarding Progress
                  </Typography>
                  <MuiLink component={RouterLink} to="/karnovate/hrm/onboarding/all" underline="hover" color="primary">
                    View All
                  </MuiLink>
                </Stack>
                <Stack spacing={2}>
                  {onboardingProgress.map((person) => (
                    <Paper key={person.name} variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
                        <Avatar src={person.avatar} sx={{ width: 48, height: 48 }} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={600} color="text.primary">
                            {person.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {person.position} • {person.startDate}
                          </Typography>
                          <Typography variant="body2" color="success.main" sx={{ mt: 0.5 }}>
                            {person.currentPhase}
                          </Typography>
                        </Box>
                        <Box sx={{ width: "100%", maxWidth: 220 }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <LinearProgress variant="determinate" value={person.progress} sx={{ flex: 1, height: 6, borderRadius: 999 }} />
                            <Typography variant="body2" fontWeight={600} color="text.primary">
                              {person.progress}%
                            </Typography>
                          </Stack>
                        </Box>
                        <IconButton size="small">
                          <MoreVertIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    </Paper>
                  ))}
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Typography fontWeight={700} color="text.primary">
                    Recent Onboarding Activity
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <Button variant="outlined" size="small" startIcon={<FilterListIcon />}>
                      Filter
                    </Button>
                    <Button variant="outlined" size="small" startIcon={<DownloadIcon />}>
                      Export
                    </Button>
                  </Stack>
                </Stack>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Employee</TableCell>
                        <TableCell>Start Date</TableCell>
                        <TableCell>Department</TableCell>
                        <TableCell>Progress</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentActivity.map((activity) => (
                        <TableRow key={activity.employee} hover>
                          <TableCell>
                            <Stack direction="row" spacing={1.5} alignItems="center">
                              <Avatar src={activity.avatar} sx={{ width: 32, height: 32 }} />
                              <Typography fontWeight={600} color="text.primary">
                                {activity.employee}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>{activity.startDate}</TableCell>
                          <TableCell>{activity.department}</TableCell>
                          <TableCell>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <LinearProgress variant="determinate" value={activity.progress} sx={{ width: 120, height: 6, borderRadius: 999 }} />
                              <Typography variant="body2" fontWeight={600} color="text.primary">
                                {activity.progress}%
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>
                            <Chip label={activity.status} sx={{ bgcolor: activity.statusColor, color: activity.statusText }} />
                          </TableCell>
                          <TableCell>
                            <IconButton size="small">
                              <MoreVertIcon fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Stack>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Onboarding Checklist
              </Typography>
              <Stack spacing={2}>
                {checklistItems.map((item) => (
                  <Paper key={item.title} variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: item.status === "completed" ? "#ecfdf3" : item.status === "in-progress" ? "#eff6ff" : "#f8fafc" }}>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      {item.status === "completed" && <CheckCircleIcon sx={{ color: "#16a34a" }} />}
                      {item.status === "in-progress" && (
                        <Box sx={{ width: 20, height: 20, border: "2px solid #2563eb", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Box sx={{ width: 8, height: 8, bgcolor: "#2563eb", borderRadius: "50%" }} />
                        </Box>
                      )}
                      {item.status === "pending" && <Box sx={{ width: 20, height: 20, border: "2px solid #cbd5f5", borderRadius: "50%" }} />}
                      <Box>
                        <Typography fontWeight={600} color="text.primary" sx={{ fontSize: 14 }}>
                          {item.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {item.assignee}
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
