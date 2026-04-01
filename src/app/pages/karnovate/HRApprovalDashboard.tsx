import { AlertCircle, CheckCircle, XCircle, Users, Filter, Search } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export function HRApprovalDashboard() {
  const pendingRequests = [
    {
      name: "Sarah Johnson",
      role: "Marketing Manager",
      leaveType: "Annual Leave",
      duration: "Dec 20 - Dec 27, 2024",
      days: 7,
      priority: "High",
      status: "Pending",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "David Lee",
      role: "Software Engineer",
      leaveType: "Sick Leave",
      duration: "Dec 18 - Dec 19, 2024",
      days: 2,
      priority: "Med",
      status: "Approved",
      avatar: "https://i.pravatar.cc/150?img=7",
    },
    {
      name: "Emma Wilson",
      role: "Product Designer",
      leaveType: "Casual Leave",
      duration: "Dec 22, 2024",
      days: 1,
      priority: "Low",
      status: "Pending",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
    {
      name: "James Brown",
      role: "Sales Executive",
      leaveType: "Annual Leave",
      duration: "Dec 15 - Dec 17, 2024",
      days: 3,
      priority: "Med",
      status: "Approved",
      avatar: "https://i.pravatar.cc/150?img=11",
    },
    {
      name: "Lisa Martinez",
      role: "HR Specialist",
      leaveType: "Maternity",
      duration: "Jan 05 - Apr 05, 2025",
      days: 90,
      priority: "High",
      status: "Pending",
      avatar: "https://i.pravatar.cc/150?img=13",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            HR Approval Dashboard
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
        <Button variant="outlined" startIcon={<Filter size={16} />}>
          Filter
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Pending", value: "12", icon: AlertCircle, color: "warning.main" },
          { label: "Approved", value: "38", icon: CheckCircle, color: "success.main" },
          { label: "Rejected", value: "4", icon: XCircle, color: "error.main" },
          { label: "Employees", value: "247", icon: Users, color: "info.main" },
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

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            placeholder="Search requests..."
            InputProps={{
              startAdornment: <Search size={16} />,
            }}
          />
        </CardContent>
      </Card>

      <Stack spacing={2}>
        {pendingRequests.map((request) => (
          <Card key={request.name} variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                <Avatar src={request.avatar} />
                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={700}>{request.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {request.role} · {request.leaveType} · {request.duration}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {request.days} days · Priority: {request.priority}
                  </Typography>
                </Box>
                <Chip
                  label={request.status}
                  color={request.status === "Approved" ? "success" : "warning"}
                />
                <Stack direction="row" spacing={1}>
                  <Button variant="contained" color="success">
                    Approve
                  </Button>
                  <Button variant="outlined" color="error">
                    Reject
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
