import { Filter, Download } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

export function RegularizationRequest() {
  const requests = [
    {
      name: "Sarah Johnson",
      dept: "Engineering",
      date: "Dec 18, 2024",
      type: "Late Arrival",
      reason: "Medical appointment",
      status: "Pending",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "David Kim",
      dept: "Marketing",
      date: "Dec 17, 2024",
      type: "Missed Punch",
      reason: "Forgot to punch out",
      status: "Approved",
      avatar: "https://i.pravatar.cc/150?img=7",
    },
    {
      name: "Emily Davis",
      dept: "Sales",
      date: "Dec 16, 2024",
      type: "Early Exit",
      reason: "Family emergency",
      status: "Pending",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Regularization Requests
          </Typography>
          <Typography color="text.secondary">Attendance corrections and approvals</Typography>
        </Box>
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
        {requests.map((request) => (
          <Card key={request.name} variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar src={request.avatar} />
                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={700}>{request.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {request.dept} · {request.type}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {request.reason} · {request.date}
                  </Typography>
                </Box>
                <Chip label={request.status} color={request.status === "Approved" ? "success" : "warning"} />
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
