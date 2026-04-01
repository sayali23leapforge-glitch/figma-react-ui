import { CheckCircle, Filter, Download, Calendar, X, Eye } from "lucide-react";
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

export function HRApproval() {
  const stats = [
    { label: "Pending Approvals", value: "21", change: "-2 from yesterday", icon: "⏳", color: "warning.light" },
    { label: "Approved This Week", value: "158", change: "+2 today", icon: "✅", color: "success.light" },
    { label: "Rejected This Week", value: "8", change: "No change", icon: "❌", color: "error.light" },
    { label: "Days to Approve", value: "2.3", change: "-0.2 Improvement", icon: "👥", color: "info.light" },
  ];

  const pendingRequests = [
    {
      id: 1,
      employee: {
        name: "Sarah Johnson",
        role: "Marketing Manager",
        avatar: "https://i.pravatar.cc/150?img=5",
      },
      leaveType: "Annual Leave",
      duration: "Dec 20 - Dec 27, 2024",
      days: 7,
      priority: "high",
      status: "pending",
    },
    {
      id: 2,
      employee: {
        name: "David Lee",
        role: "Software Engineer",
        avatar: "https://i.pravatar.cc/150?img=13",
      },
      leaveType: "Sick Leave",
      duration: "Dec 18 - Dec 19, 2024",
      days: 2,
      priority: "med",
      status: "approved",
      synced: true,
    },
    {
      id: 3,
      employee: {
        name: "Emma Wilson",
        role: "Product Designer",
        avatar: "https://i.pravatar.cc/150?img=9",
      },
      leaveType: "Casual Leave",
      duration: "Dec 22, 2024",
      days: 1,
      priority: "low",
      status: "pending",
    },
    {
      id: 4,
      employee: {
        name: "James Brown",
        role: "Sales Executive",
        avatar: "https://i.pravatar.cc/150?img=14",
      },
      leaveType: "Maternity",
      duration: "Jan 5 - Mar 31, 2025",
      days: 85,
      priority: "high",
      status: "approved",
      synced: true,
    },
    {
      id: 5,
      employee: {
        name: "Robert Martinez",
        role: "Data Analyst",
        avatar: "https://i.pravatar.cc/150?img=7",
      },
      leaveType: "Annual Leave",
      duration: "Dec 24 - Dec 26, 2024",
      days: 3,
      priority: "med",
      status: "pending",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          HR Approval
        </Typography>
        <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
          <Typography variant="body2">Home</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2">HRM</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2" color="text.primary">
            Approvals
          </Typography>
        </Stack>
      </Box>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {stats.map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3, bgcolor: stat.color }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ fontSize: 24 }}>{stat.icon}</Box>
                  <Box>
                    <Typography variant="h5" fontWeight={700}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {stat.change}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 3 }}>
        <CardContent>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Typography variant="h6" fontWeight={700}>
              Pending Requests
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" startIcon={<Filter size={16} />}>
                Filters
              </Button>
              <Button variant="outlined" startIcon={<Download size={16} />}>
                Export
              </Button>
            </Stack>
          </Stack>

          <Stack spacing={2}>
            {pendingRequests.map((request) => (
              <Card key={request.id} variant="outlined" sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                    <Avatar src={request.employee.avatar} />
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={700}>{request.employee.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {request.employee.role}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {request.leaveType} · {request.duration} · {request.days} days
                      </Typography>
                      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        <Chip
                          size="small"
                          label={request.status}
                          color={request.status === "approved" ? "success" : "warning"}
                        />
                        {request.synced && <Chip size="small" label="Synced" color="info" />}
                      </Stack>
                    </Box>
                    <Stack direction="row" spacing={1}>
                      <Button variant="contained" color="success" startIcon={<CheckCircle size={16} />}>
                        Approve
                      </Button>
                      <Button variant="outlined" color="error" startIcon={<X size={16} />}>
                        Reject
                      </Button>
                      <Button variant="outlined" startIcon={<Eye size={16} />}>
                        Review
                      </Button>
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
