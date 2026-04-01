import { Clock, CheckCircle, XCircle, Users, Filter, Search, Eye, Calendar } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export function ManagerApprovalTable() {
  const approvalRequests = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      avatar: "https://i.pravatar.cc/150?img=5",
      requestType: "Leave Request",
      dateRange: "Dec 20 - Dec 22",
      duration: "3 Days",
      reason: "Family vacation",
      priority: "High",
    },
    {
      name: "Mark Wilson",
      role: "Product Manager",
      avatar: "https://i.pravatar.cc/150?img=12",
      requestType: "Overtime",
      dateRange: "Dec 17",
      duration: "3 Hours",
      reason: "Project deadline",
      priority: "Urgent",
    },
    {
      name: "David Kim",
      role: "Sales Representative",
      avatar: "https://i.pravatar.cc/150?img=11",
      requestType: "Adjustment",
      dateRange: "Dec 16",
      duration: "1 Hour",
      reason: "Forgot to check in",
      priority: "Medium",
    },
    {
      name: "Lisa Chen",
      role: "Marketing Specialist",
      avatar: "https://i.pravatar.cc/150?img=13",
      requestType: "Leave Request",
      dateRange: "Dec 23 - Dec 27",
      duration: "5 Days",
      reason: "Medical appointment",
      priority: "High",
    },
    {
      name: "James Brown",
      role: "Backend Developer",
      avatar: "https://i.pravatar.cc/150?img=7",
      requestType: "Overtime",
      dateRange: "Dec 18",
      duration: "2 Hours",
      reason: "Bug fixing",
      priority: "Medium",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Manager Approval
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">HRM</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Manager Approval
            </Typography>
          </Stack>
        </Box>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
            <TextField
              fullWidth
              placeholder="Search requests..."
              InputProps={{
                startAdornment: <Search size={16} />,
              }}
            />
            <Button variant="outlined" startIcon={<Filter size={16} />}>
              Filters
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Stack spacing={2}>
        {approvalRequests.map((request) => (
          <Card key={request.name} variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                <Avatar src={request.avatar} />
                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={700}>{request.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {request.role} · {request.requestType}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {request.dateRange} · {request.duration}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {request.reason}
                  </Typography>
                </Box>
                <Chip
                  label={request.priority}
                  color={request.priority === "Urgent" ? "error" : request.priority === "High" ? "warning" : "info"}
                />
                <Stack direction="row" spacing={1}>
                  <Button variant="contained" color="success" startIcon={<CheckCircle size={16} />}>
                    Approve
                  </Button>
                  <Button variant="outlined" color="error" startIcon={<XCircle size={16} />}>
                    Reject
                  </Button>
                  <Button variant="outlined" startIcon={<Eye size={16} />}>
                    View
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
