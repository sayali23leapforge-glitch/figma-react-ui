import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  Link as MuiLink,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PersonIcon from "@mui/icons-material/Person";
import DescriptionIcon from "@mui/icons-material/Description";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

export function LeaveRequestDetail() {
  const leaveRequest = {
    id: "LR-2026-0342",
    employee: {
      name: "Sarah Johnson",
      position: "Senior Developer",
      department: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    leaveType: "Vacation Leave",
    startDate: "March 25, 2026",
    endDate: "March 29, 2026",
    duration: "5 days",
    appliedOn: "March 20, 2026",
    status: "pending",
    reason:
      "I would like to request time off for a family vacation. I have completed all my current tasks and have briefed my team about ongoing projects.",
    remainingBalance: {
      total: 20,
      used: 8,
      remaining: 12,
    },
  };

  const approvalWorkflow = [
    {
      step: 1,
      role: "Manager",
      name: "Michael Chen",
      status: "approved",
      date: "Mar 20, 2026, 2:30 PM",
      comment: "Approved. Team coverage arranged.",
      avatar: "https://i.pravatar.cc/150?img=8",
    },
    {
      step: 2,
      role: "HR Manager",
      name: "Jennifer Smith",
      status: "pending",
      date: null,
      comment: null,
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ];

  const timeline = [
    {
      icon: <DescriptionIcon />,
      title: "Leave request submitted",
      description: "Application submitted by Sarah Johnson",
      time: "Mar 20, 2026, 10:00 AM",
      status: "completed",
    },
    {
      icon: <PersonIcon />,
      title: "Manager review",
      description: "Approved by Michael Chen",
      time: "Mar 20, 2026, 2:30 PM",
      status: "completed",
    },
    {
      icon: <AccessTimeIcon />,
      title: "HR review pending",
      description: "Awaiting approval from HR Manager",
      time: "Pending",
      status: "pending",
    },
    {
      icon: <CheckCircleIcon />,
      title: "Final approval",
      description: "System notification will be sent",
      time: "Pending",
      status: "pending",
    },
  ];

  const affectedProjects = [
    {
      name: "E-commerce Platform Redesign",
      impact: "Low",
      coverage: "John Doe (Backup)",
      impactColor: "#15803d",
      impactBg: "#dcfce7",
    },
    {
      name: "Mobile App Development",
      impact: "Medium",
      coverage: "Emily Davis (Backup)",
      impactColor: "#b45309",
      impactBg: "#fef3c7",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
              <Typography variant="h4" fontWeight={700} color="text.primary">
                Leave Request Details
              </Typography>
              <Chip label="Pending" sx={{ bgcolor: "#fef3c7", color: "#b45309", fontWeight: 600 }} />
            </Stack>
            <Breadcrumbs>
              <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
                Home
              </MuiLink>
              <MuiLink component={RouterLink} to="/karnovate/hrm/leave-management" underline="hover" color="text.secondary">
                Leave Management
              </MuiLink>
              <Typography color="text.primary">{leaveRequest.id}</Typography>
            </Breadcrumbs>
          </Box>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
            <Stack spacing={3}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Employee Information
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar src={leaveRequest.employee.avatar} sx={{ width: 64, height: 64 }} />
                  <Box>
                    <Typography variant="h6" fontWeight={700} color="text.primary">
                      {leaveRequest.employee.name}
                    </Typography>
                    <Typography color="text.secondary">{leaveRequest.employee.position}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {leaveRequest.employee.department}
                    </Typography>
                  </Box>
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Leave Details
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="caption" color="text.secondary">
                      Request ID
                    </Typography>
                    <Typography fontWeight={600} color="text.primary">
                      {leaveRequest.id}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="caption" color="text.secondary">
                      Leave Type
                    </Typography>
                    <Chip label={leaveRequest.leaveType} sx={{ bgcolor: "#e3f2fd", color: "#1d4ed8" }} />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <CalendarMonthIcon sx={{ color: "#94a3b8" }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Start Date
                        </Typography>
                        <Typography fontWeight={600} color="text.primary">
                          {leaveRequest.startDate}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <CalendarMonthIcon sx={{ color: "#94a3b8" }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          End Date
                        </Typography>
                        <Typography fontWeight={600} color="text.primary">
                          {leaveRequest.endDate}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="caption" color="text.secondary">
                      Duration
                    </Typography>
                    <Typography fontWeight={600} color="text.primary">
                      {leaveRequest.duration}
                    </Typography>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <AccessTimeIcon sx={{ color: "#94a3b8" }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          Applied On
                        </Typography>
                        <Typography fontWeight={600} color="text.primary">
                          {leaveRequest.appliedOn}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                </Grid>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Reason for Leave
                </Typography>
                <Typography color="text.secondary">{leaveRequest.reason}</Typography>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Affected Projects
                </Typography>
                <Stack spacing={2}>
                  {affectedProjects.map((project) => (
                    <Paper key={project.name} variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                      <Stack direction="row" spacing={2} alignItems="flex-start" justifyContent="space-between">
                        <Box>
                          <Typography fontWeight={600} color="text.primary">
                            {project.name}
                          </Typography>
                          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                            <PersonIcon fontSize="small" />
                            <Typography variant="body2" color="text.secondary">
                              Coverage: {project.coverage}
                            </Typography>
                          </Stack>
                        </Box>
                        <Chip label={`${project.impact} Impact`} sx={{ bgcolor: project.impactBg, color: project.impactColor }} />
                      </Stack>
                    </Paper>
                  ))}
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Approval Workflow
                </Typography>
                <Stack spacing={2}>
                  {approvalWorkflow.map((approver) => (
                    <Stack key={approver.name} direction="row" spacing={2} alignItems="flex-start" sx={{ pb: 2, borderBottom: "1px solid", borderColor: "divider" }}>
                      <Avatar src={approver.avatar} sx={{ width: 48, height: 48 }} />
                      <Box sx={{ flex: 1 }}>
                        <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                          <Box>
                            <Typography fontWeight={600} color="text.primary">
                              {approver.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {approver.role} • Step {approver.step}
                            </Typography>
                          </Box>
                          <Chip
                            label={approver.status === "approved" ? "Approved" : "Pending"}
                            sx={{ bgcolor: approver.status === "approved" ? "#dcfce7" : "#fef3c7", color: approver.status === "approved" ? "#15803d" : "#b45309" }}
                          />
                        </Stack>
                        {approver.date && (
                          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                            {approver.date}
                          </Typography>
                        )}
                        {approver.comment && (
                          <Paper variant="outlined" sx={{ mt: 1.5, p: 2, borderRadius: 2, bgcolor: "#f8fafc" }}>
                            <Typography variant="body2" color="text.secondary">
                              {approver.comment}
                            </Typography>
                          </Paper>
                        )}
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  HR Review
                </Typography>
                <Stack spacing={2}>
                  <TextField
                    label="Comments"
                    placeholder="Add your comments or notes about this leave request..."
                    multiline
                    rows={4}
                    fullWidth
                  />
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <Button variant="contained" color="success" startIcon={<CheckCircleIcon />} fullWidth>
                      Approve
                    </Button>
                    <Button variant="outlined" color="error" startIcon={<CancelIcon />} fullWidth>
                      Reject
                    </Button>
                  </Stack>
                </Stack>
              </Paper>
            </Stack>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Stack spacing={3}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Leave Balance
                </Typography>
                <Stack spacing={1.5}>
                  <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Total
                    </Typography>
                    <Typography fontWeight={600} color="text.primary">
                      {leaveRequest.remainingBalance.total} days
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      Used
                    </Typography>
                    <Typography fontWeight={600} color="text.primary">
                      {leaveRequest.remainingBalance.used} days
                    </Typography>
                  </Stack>
                  <Divider />
                  <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                    <Typography fontWeight={700} color="text.primary">
                      Remaining
                    </Typography>
                    <Typography variant="h5" fontWeight={700} sx={{ color: "#15803d" }}>
                      {leaveRequest.remainingBalance.remaining} days
                    </Typography>
                  </Stack>
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Timeline
                </Typography>
                <Stack spacing={2}>
                  {timeline.map((event, index) => (
                    <Stack key={event.title} direction="row" spacing={2} alignItems="flex-start">
                      <Stack alignItems="center" spacing={1}>
                        <Box
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: "50%",
                            bgcolor: event.status === "completed" ? "#dcfce7" : "#f1f5f9",
                            color: event.status === "completed" ? "#15803d" : "#94a3b8",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {event.icon}
                        </Box>
                        {index < timeline.length - 1 && (
                          <Box sx={{ width: 2, height: 40, bgcolor: event.status === "completed" ? "#bbf7d0" : "#e2e8f0" }} />
                        )}
                      </Stack>
                      <Box sx={{ pb: 2 }}>
                        <Typography fontWeight={600} color="text.primary" sx={{ fontSize: 14 }}>
                          {event.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {event.description}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {event.time}
                        </Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Actions
                </Typography>
                <Stack spacing={1.5}>
                  <Button variant="outlined" startIcon={<ChatBubbleOutlineIcon />} sx={{ justifyContent: "flex-start" }}>
                    Add Comment
                  </Button>
                  <Button variant="outlined" startIcon={<DescriptionIcon />} sx={{ justifyContent: "flex-start" }}>
                    View History
                  </Button>
                  <Button variant="outlined" startIcon={<WarningAmberIcon />} sx={{ justifyContent: "flex-start" }}>
                    Request More Info
                  </Button>
                </Stack>
              </Paper>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
