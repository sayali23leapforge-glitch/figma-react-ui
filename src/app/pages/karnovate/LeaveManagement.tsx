import { Clock, CheckCircle, Users, Calendar, Eye, Filter, Search, X } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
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

export function LeaveManagement() {
  const trendData = [
    { month: "Jan", vacation: 45, sickLeave: 20, personal: 15 },
    { month: "Feb", vacation: 38, sickLeave: 22, personal: 18 },
    { month: "Mar", vacation: 42, sickLeave: 18, personal: 12 },
    { month: "Apr", vacation: 50, sickLeave: 15, personal: 15 },
    { month: "May", vacation: 48, sickLeave: 25, personal: 18 },
    { month: "Jun", vacation: 52, sickLeave: 22, personal: 16 },
  ];

  const leaveTypes = [
    { name: "Vacation", type: "Annual Leave", days: 156, percentage: 42, color: "primary.main", icon: "✈️" },
    { name: "Sick Leave", type: "Medical", days: 104, percentage: 28, color: "error.main", icon: "🏥" },
    { name: "Personal", type: "Personal Days", days: 67, percentage: 18, color: "secondary.main", icon: "👤" },
    { name: "Remote", type: "Work from Home", days: 45, percentage: 12, color: "success.main", icon: "🏠" },
  ];

  const leaveRequests = [
    {
      name: "Sarah Mitchell",
      role: "Design",
      avatar: "https://i.pravatar.cc/150?img=5",
      leaveType: "Vacation",
      leaveIcon: "✈️",
      startDate: "Feb 15, 2024",
      endDate: "Feb 22, 2024",
      duration: "7 days",
      status: "Pending",
    },
    {
      name: "James Rodriguez",
      role: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=7",
      leaveType: "Sick Leave",
      leaveIcon: "🏥",
      startDate: "Feb 10, 2024",
      endDate: "Feb 12, 2024",
      duration: "3 days",
      status: "Approved",
    },
    {
      name: "Anna Thompson",
      role: "Product",
      avatar: "https://i.pravatar.cc/150?img=9",
      leaveType: "Personal",
      leaveIcon: "👤",
      startDate: "Feb 20, 2024",
      endDate: "Feb 20, 2024",
      duration: "1 day",
      status: "Pending",
    },
    {
      name: "David Park",
      role: "Marketing",
      avatar: "https://i.pravatar.cc/150?img=11",
      leaveType: "Remote",
      leaveIcon: "🏠",
      startDate: "Feb 08, 2024",
      endDate: "Feb 09, 2024",
      duration: "2 days",
      status: "Approved",
    },
    {
      name: "Emily Watson",
      role: "Sales",
      avatar: "https://i.pravatar.cc/150?img=13",
      leaveType: "Vacation",
      leaveIcon: "✈️",
      startDate: "Feb 25, 2024",
      endDate: "Mar 02, 2024",
      duration: "6 days",
      status: "Pending",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Leave Management
          </Typography>
          <Typography color="text.secondary">Overview of leave trends and requests</Typography>
        </Box>
        <Button variant="outlined" startIcon={<Filter size={16} />}>
          Filters
        </Button>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Leave Trends
              </Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="vacation" stroke="#3b82f6" strokeWidth={2} />
                    <Line type="monotone" dataKey="sickLeave" stroke="#ef4444" strokeWidth={2} />
                    <Line type="monotone" dataKey="personal" stroke="#8b5cf6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="h6" fontWeight={700}>
                  Leave Requests
                </Typography>
                <TextField
                  size="small"
                  placeholder="Search..."
                  InputProps={{
                    startAdornment: <Search size={16} />,
                  }}
                />
              </Stack>
              <Stack spacing={2}>
                {leaveRequests.map((request) => (
                  <Card key={request.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                        <Avatar src={request.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{request.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {request.role} · {request.leaveType} {request.leaveIcon}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {request.startDate} - {request.endDate} · {request.duration}
                          </Typography>
                        </Box>
                        <Chip
                          label={request.status}
                          color={request.status === "Approved" ? "success" : "warning"}
                        />
                        <Stack direction="row" spacing={1}>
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
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Leave Types
              </Typography>
              <Stack spacing={2}>
                {leaveTypes.map((type) => (
                  <Card key={type.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ fontSize: 20 }}>{type.icon}</Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{type.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {type.type} · {type.days} days
                          </Typography>
                        </Box>
                        <Chip label={`${type.percentage}%`} />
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
