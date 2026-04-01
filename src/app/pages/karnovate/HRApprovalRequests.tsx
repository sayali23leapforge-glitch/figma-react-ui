import { CheckCircle, X, Eye, Filter, Search } from "lucide-react";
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

export function HRApprovalRequests() {
  const requests = [
    {
      name: "Robert Davis",
      role: "Sales Manager",
      type: "Disciplinary Action",
      category: "Misconduct",
      date: "Dec 17",
      details: "Harassment complaint filed",
      severity: "High",
      severityColor: "error",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
    {
      name: "Emma Thompson",
      role: "HR Specialist",
      type: "Policy Exemption",
      category: "Remote Work",
      date: "Dec 18",
      details: "Extended remote work request",
      severity: "Medium",
      severityColor: "warning",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "Alex Martinez",
      role: "Finance Analyst",
      type: "Benefits Change",
      category: "Health Insurance",
      date: "Dec 16",
      details: "Family coverage addition",
      severity: "Low",
      severityColor: "success",
      avatar: "https://i.pravatar.cc/150?img=7",
    },
    {
      name: "Sophie Wilson",
      role: "UX Designer",
      type: "Grievance",
      category: "Workplace Issue",
      date: "Dec 15",
      details: "Team conflict resolution",
      severity: "High",
      severityColor: "error",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
    {
      name: "Kevin Lee",
      role: "DevOps Engineer",
      type: "Accommodation",
      category: "Disability",
      date: "Dec 14",
      details: "Ergonomic equipment request",
      severity: "Medium",
      severityColor: "warning",
      avatar: "https://i.pravatar.cc/150?img=11",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            HR Approval
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">HRM</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              HR Approval
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained">Export Report</Button>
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
        {requests.map((request) => (
          <Card key={request.name} variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                <Avatar src={request.avatar} />
                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={700}>{request.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {request.role} · {request.type} · {request.category}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {request.details} · {request.date}
                  </Typography>
                </Box>
                <Chip label={request.severity} color={request.severityColor as any} />
                <Stack direction="row" spacing={1}>
                  <Button variant="contained" color="success" startIcon={<CheckCircle size={16} />}>
                    Approve
                  </Button>
                  <Button variant="outlined" color="error" startIcon={<X size={16} />}>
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
