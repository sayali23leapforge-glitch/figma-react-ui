import { Calendar, AlertTriangle, Paperclip, Eye } from "lucide-react";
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

export function ManagerApprovalLeave() {
  const leaveRequests = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      empId: "EMP-2847",
      avatar: "https://i.pravatar.cc/150?img=5",
      leaveType: "Annual Leave",
      duration: "5 Days",
      startDate: "Dec 20, 2024",
      endDate: "Dec 24, 2024",
      reason:
        "Family vacation planned for the holidays. All current projects are on track and will be handed over to Alex Martinez.",
      attachments: 2,
      submittedTime: "2 hours ago",
      status: "Pending",
      alert: "Requires attention",
    },
    {
      name: "David Martinez",
      role: "Product Manager",
      empId: "EMP-3192",
      avatar: "https://i.pravatar.cc/150?img=12",
      leaveType: "Sick Leave",
      duration: "2 Days",
      startDate: "Dec 18, 2024",
      endDate: "Dec 19, 2024",
      reason:
        "Experiencing severe flu symptoms. Medical certificate will be provided upon return.",
      attachments: 1,
      submittedTime: "5 hours ago",
      status: "Pending",
      alert: null,
    },
    {
      name: "Emily Chen",
      role: "UX Designer",
      empId: "EMP-2654",
      avatar: "https://i.pravatar.cc/150?img=9",
      leaveType: "Emergency Leave",
      duration: "3 Days",
      startDate: "Dec 17, 2024",
      endDate: "Dec 19, 2024",
      reason:
        "Family emergency requiring immediate attention. Will provide documentation upon return.",
      attachments: 0,
      submittedTime: "30 minutes ago",
      status: "Urgent",
      alert: "Urgent - Immediate action required",
    },
    {
      name: "James Wilson",
      role: "Marketing Specialist",
      empId: "EMP-3421",
      avatar: "https://i.pravatar.cc/150?img=11",
      leaveType: "Annual Leave",
      duration: "7 Days",
      startDate: "Jan 05, 2025",
      endDate: "Jan 11, 2025",
      reason:
        "Year-end vacation to celebrate the holidays with family. All pending campaigns will be completed before departure.",
      attachments: 1,
      submittedTime: "1 day ago",
      status: "Pending",
      alert: null,
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Manager Approval - Leave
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

      <Stack spacing={2}>
        {leaveRequests.map((request) => (
          <Card key={request.empId} variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                <Avatar src={request.avatar} />
                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={700}>{request.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {request.role} · {request.empId}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {request.leaveType} · {request.duration} ({request.startDate} - {request.endDate})
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {request.reason}
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                    <Chip label={request.status} color={request.status === "Urgent" ? "error" : "warning"} />
                    {request.alert && <Chip label={request.alert} color="warning" />}
                  </Stack>
                </Box>
                <Stack spacing={1}>
                  <Button variant="contained" color="success">
                    Approve
                  </Button>
                  <Button variant="outlined" color="error">
                    Reject
                  </Button>
                  <Button variant="outlined" startIcon={<Eye size={16} />}>
                    View
                  </Button>
                </Stack>
              </Stack>
              <Stack direction="row" spacing={2} sx={{ mt: 2 }} color="text.secondary">
                <Stack direction="row" spacing={1} alignItems="center">
                  <Paperclip size={14} />
                  <Typography variant="caption">{request.attachments} attachments</Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Calendar size={14} />
                  <Typography variant="caption">Submitted {request.submittedTime}</Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
