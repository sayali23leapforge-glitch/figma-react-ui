import { AlertTriangle, Calendar, DollarSign, CheckCircle, X, Eye, Filter } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function PendingApprovals() {
  const complianceAlerts = [
    {
      title: "Safety Training Expired",
      description: "15 employees have expired safety certifications",
      dueText: "Due: Immediate Action Required",
      priority: "Critical",
      color: "#fef2f2",
      badgeColor: "error",
      actions: [
        { label: "Schedule Training", variant: "contained", color: "error" },
        { label: "View Details", variant: "outlined", color: "inherit" },
      ],
    },
    {
      title: "Work Hours Violation",
      description: "3 employees exceeded maximum weekly hours",
      dueText: "Week ending: Dec 13, 2024",
      priority: "High",
      color: "#fff7ed",
      badgeColor: "warning",
      actions: [
        { label: "Review Cases", variant: "contained", color: "warning" },
        { label: "Generate Report", variant: "outlined", color: "inherit" },
      ],
    },
    {
      title: "Medical Records Update",
      description: "8 employees need updated medical clearances",
      dueText: "Due: Within 30 days",
      priority: "Medium",
      color: "#fefce8",
      badgeColor: "warning",
      actions: [
        { label: "Send Reminders", variant: "contained", color: "warning" },
        { label: "View List", variant: "outlined", color: "inherit" },
      ],
    },
    {
      title: "Mandatory Training Due",
      description: "22 employees need compliance training",
      dueText: "Due: End of Quarter",
      priority: "Medium",
      color: "#eff6ff",
      badgeColor: "info",
      actions: [
        { label: "Enroll Now", variant: "contained", color: "info" },
        { label: "View Progress", variant: "outlined", color: "inherit" },
      ],
    },
  ];

  const leaveRequests = [
    {
      name: "John Smith",
      department: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=3",
      leaveType: "Vacation Leave",
      dates: "Dec 20 - Dec 27, 2024 (8 days)",
      status: "Pending",
    },
    {
      name: "Lisa Chen",
      department: "Marketing",
      avatar: "https://i.pravatar.cc/150?img=5",
      leaveType: "Sick Leave",
      dates: "Dec 16 - Dec 17, 2024 (2 days)",
      status: "Pending",
    },
    {
      name: "David Park",
      department: "Sales",
      avatar: "https://i.pravatar.cc/150?img=7",
      leaveType: "Personal Leave",
      dates: "Dec 22 - Dec 23, 2024 (2 days)",
      status: "Pending",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Pending Approvals
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">HRM</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Pending Approvals
            </Typography>
          </Stack>
        </Box>
        <Button variant="outlined" startIcon={<Filter size={16} />}>
          Filters
        </Button>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Stack spacing={2}>
            {complianceAlerts.map((alert) => (
              <Card key={alert.title} variant="outlined" sx={{ borderRadius: 3, bgcolor: alert.color }}>
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <AlertTriangle size={18} />
                      <Box sx={{ flex: 1 }}>
                        <Typography fontWeight={700}>{alert.title}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {alert.description}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {alert.dueText}
                        </Typography>
                      </Box>
                      <Chip label={alert.priority} color={alert.badgeColor as any} />
                    </Stack>
                    <Stack direction="row" spacing={1}>
                      {alert.actions.map((action) => (
                        <Button
                          key={action.label}
                          variant={action.variant as any}
                          color={action.color as any}
                        >
                          {action.label}
                        </Button>
                      ))}
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Leave Requests
              </Typography>
              <Stack spacing={2}>
                {leaveRequests.map((request) => (
                  <Card key={request.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={request.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{request.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {request.department}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {request.leaveType} · {request.dates}
                          </Typography>
                        </Box>
                        <Chip label={request.status} color="warning" size="small" />
                      </Stack>
                      <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                        <Button size="small" variant="contained" color="success" startIcon={<CheckCircle size={14} />}>
                          Approve
                        </Button>
                        <Button size="small" variant="outlined" color="error" startIcon={<X size={14} />}>
                          Reject
                        </Button>
                        <Button size="small" variant="outlined" startIcon={<Eye size={14} />}>
                          View
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
