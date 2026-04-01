import { Clock, CheckCircle, XCircle, Users, Eye } from "lucide-react";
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

export function ManagerApproval() {
  const pendingApprovals = [
    {
      name: "Sarah Johnson",
      role: "Senior Developer",
      department: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=5",
      requestType: "Onboarding Documents Review",
      description:
        "Background check verification and approval required for new hire starting Monday.",
      priority: "High Priority",
      submittedTime: "2 hours ago",
    },
    {
      name: "Mark Wilson",
      role: "Product Manager",
      department: "Product",
      avatar: "https://i.pravatar.cc/150?img=12",
      requestType: "Equipment Budget Approval",
      description: "Request for additional MacBook Pro and monitor setup for new team member.",
      priority: "Medium",
      submittedTime: "4 hours ago",
    },
    {
      name: "Emily Davis",
      role: "UX Designer",
      department: "Design",
      avatar: "https://i.pravatar.cc/150?img=9",
      requestType: "Training Program Enrollment",
      description: "Request to enroll in Advanced UX Design certification program - $2,500.",
      priority: "Low",
      submittedTime: "6 hours ago",
    },
  ];

  const recentActivity = [
    { action: "Approved leave request", user: "David Kim", time: "1 hour ago", icon: CheckCircle },
    { action: "Rejected budget request", user: "Lisa Chen", time: "2 hours ago", icon: XCircle },
    { action: "Added review comment", user: "Alex Johnson", time: "3 hours ago", icon: Eye },
    { action: "Approved onboarding", user: "Maria Rodriguez", time: "4 hours ago", icon: CheckCircle },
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

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Stack spacing={2}>
            {pendingApprovals.map((item) => (
              <Card key={item.name} variant="outlined" sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                    <Avatar src={item.avatar} />
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={700}>{item.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.role} · {item.department}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.requestType}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.description}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Submitted {item.submittedTime}
                      </Typography>
                    </Box>
                    <Chip
                      label={item.priority}
                      color={item.priority === "High Priority" ? "error" : item.priority === "Medium" ? "warning" : "success"}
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
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Recent Activity
              </Typography>
              <Stack spacing={2}>
                {recentActivity.map((activity) => (
                  <Stack key={activity.action} direction="row" spacing={2} alignItems="center">
                    <activity.icon size={16} />
                    <Box>
                      <Typography variant="body2" fontWeight={600}>
                        {activity.action}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {activity.user} · {activity.time}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
