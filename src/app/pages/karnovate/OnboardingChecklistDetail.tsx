import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Divider,
  LinearProgress,
  Link as MuiLink,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CircleOutlinedIcon from "@mui/icons-material/CircleOutlined";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PersonIcon from "@mui/icons-material/Person";
import DescriptionIcon from "@mui/icons-material/Description";
import SecurityIcon from "@mui/icons-material/Security";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";

export function OnboardingChecklistDetail() {
  const employee = {
    name: "Sarah Johnson",
    position: "Senior Developer",
    department: "Engineering",
    startDate: "March 23, 2026",
    avatar: "https://i.pravatar.cc/150?img=1",
    progress: 65,
  };

  const checklistSections = [
    {
      title: "Pre-boarding (Before Day 1)",
      status: "completed",
      tasks: [
        {
          icon: <DescriptionIcon />,
          title: "Send welcome email",
          description: "Welcome email sent with company information",
          status: "completed",
          assignee: "HR Team",
          dueDate: "Mar 16, 2026",
        },
        {
          icon: <DescriptionIcon />,
          title: "Complete employment documents",
          description: "All contracts and legal documents signed",
          status: "completed",
          assignee: "Sarah Johnson",
          dueDate: "Mar 18, 2026",
        },
        {
          icon: <LaptopMacIcon />,
          title: "Order equipment",
          description: "MacBook Pro, monitor, keyboard ordered",
          status: "completed",
          assignee: "IT Department",
          dueDate: "Mar 19, 2026",
        },
      ],
    },
    {
      title: "Day 1 Orientation",
      status: "in-progress",
      tasks: [
        {
          icon: <PersonIcon />,
          title: "Office tour and introductions",
          description: "Meet the team and explore the office",
          status: "completed",
          assignee: "Manager",
          dueDate: "Mar 23, 2026",
        },
        {
          icon: <SecurityIcon />,
          title: "Setup access credentials",
          description: "Email, Slack, GitHub, and system access",
          status: "in-progress",
          assignee: "IT Support",
          dueDate: "Mar 23, 2026",
        },
        {
          icon: <DescriptionIcon />,
          title: "Review employee handbook",
          description: "Company policies and procedures overview",
          status: "pending",
          assignee: "Sarah Johnson",
          dueDate: "Mar 23, 2026",
        },
      ],
    },
    {
      title: "First Week",
      status: "pending",
      tasks: [
        {
          icon: <CalendarMonthIcon />,
          title: "Schedule 1:1 with manager",
          description: "Weekly check-in meeting setup",
          status: "pending",
          assignee: "Manager",
          dueDate: "Mar 25, 2026",
        },
        {
          icon: <PersonIcon />,
          title: "Meet team members",
          description: "Individual meetings with team",
          status: "pending",
          assignee: "Team Lead",
          dueDate: "Mar 27, 2026",
        },
        {
          icon: <DescriptionIcon />,
          title: "Complete training modules",
          description: "Security and compliance training",
          status: "pending",
          assignee: "Sarah Johnson",
          dueDate: "Mar 27, 2026",
        },
      ],
    },
    {
      title: "First Month",
      status: "pending",
      tasks: [
        {
          icon: <DescriptionIcon />,
          title: "Complete onboarding survey",
          description: "Feedback on onboarding experience",
          status: "pending",
          assignee: "Sarah Johnson",
          dueDate: "Apr 23, 2026",
        },
        {
          icon: <PersonIcon />,
          title: "30-day check-in",
          description: "Review progress and set goals",
          status: "pending",
          assignee: "Manager",
          dueDate: "Apr 23, 2026",
        },
      ],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircleIcon sx={{ color: "#16a34a" }} />;
      case "in-progress":
        return <AccessTimeIcon sx={{ color: "#2563eb" }} />;
      default:
        return <CircleOutlinedIcon sx={{ color: "#94a3b8" }} />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Chip label="Completed" sx={{ bgcolor: "#dcfce7", color: "#15803d" }} />;
      case "in-progress":
        return <Chip label="In Progress" sx={{ bgcolor: "#e3f2fd", color: "#1d4ed8" }} />;
      default:
        return <Chip label="Pending" sx={{ bgcolor: "#f1f5f9", color: "#475569" }} />;
    }
  };

  const getSectionStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Chip label="All Completed" sx={{ bgcolor: "#dcfce7", color: "#15803d" }} />;
      case "in-progress":
        return <Chip label="In Progress" sx={{ bgcolor: "#e3f2fd", color: "#1d4ed8" }} />;
      default:
        return <Chip label="Not Started" sx={{ bgcolor: "#f1f5f9", color: "#475569" }} />;
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
        <Typography variant="h4" fontWeight={700} color="text.primary">
          Onboarding Checklist
        </Typography>
        <Breadcrumbs sx={{ mt: 1 }}>
          <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
            Home
          </MuiLink>
          <MuiLink component={RouterLink} to="/karnovate/hrm/onboarding" underline="hover" color="text.secondary">
            Onboarding
          </MuiLink>
          <Typography color="text.primary">Checklist</Typography>
        </Breadcrumbs>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar src={employee.avatar} sx={{ width: 64, height: 64 }} />
              <Box>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  {employee.name}
                </Typography>
                <Typography color="text.secondary">
                  {employee.position} • {employee.department}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Start Date: {employee.startDate}
                </Typography>
              </Box>
            </Stack>
            <Chip label="Onboarding" sx={{ bgcolor: "#e3f2fd", color: "#1d4ed8" }} />
          </Stack>

          <Stack spacing={1}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                Overall Progress
              </Typography>
              <Typography variant="body2" fontWeight={700} color="text.primary">
                {employee.progress}%
              </Typography>
            </Stack>
            <LinearProgress variant="determinate" value={employee.progress} sx={{ height: 8, borderRadius: 4 }} />
          </Stack>
        </Paper>

        <Stack spacing={3}>
          {checklistSections.map((section) => (
            <Paper key={section.title} variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
              <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2, bgcolor: "#f8fafc", borderBottom: "1px solid", borderColor: "divider" }}>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  {section.title}
                </Typography>
                {getSectionStatusBadge(section.status)}
              </Stack>

              <Stack divider={<Divider />}> 
                {section.tasks.map((task) => (
                  <Box key={task.title} sx={{ p: 3 }}>
                    <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2, flex: 1 }}>
                        {getStatusIcon(task.status)}
                        <Box>
                          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                            <Box sx={{ color: "#94a3b8" }}>{task.icon}</Box>
                            <Typography fontWeight={600} color="text.primary">
                              {task.title}
                            </Typography>
                          </Stack>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {task.description}
                          </Typography>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Stack direction="row" spacing={1} alignItems="center">
                              <PersonIcon fontSize="small" />
                              <Typography variant="caption" color="text.secondary">
                                {task.assignee}
                              </Typography>
                            </Stack>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <CalendarMonthIcon fontSize="small" />
                              <Typography variant="caption" color="text.secondary">
                                Due: {task.dueDate}
                              </Typography>
                            </Stack>
                          </Stack>
                        </Box>
                      </Box>
                      <Stack direction="row" spacing={2} alignItems="center">
                        {getStatusBadge(task.status)}
                        {task.status === "pending" && (
                          <Button variant="outlined" size="small">
                            Mark Complete
                          </Button>
                        )}
                        {task.status === "in-progress" && (
                          <Button variant="contained" size="small">
                            Complete
                          </Button>
                        )}
                      </Stack>
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </Paper>
          ))}
        </Stack>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mt: 4 }}>
          <Button component={RouterLink} to="/karnovate/hrm/onboarding" variant="outlined" color="inherit">
            Back to Onboarding
          </Button>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" color="inherit">
              Export Checklist
            </Button>
            <Button variant="contained" color="warning">
              Send Reminder
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
