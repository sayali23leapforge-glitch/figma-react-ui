import { Calendar, Users, CheckCircle, AlertCircle, Video } from "lucide-react";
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

export function InterviewManagement() {
  const upcomingInterviews = [
    {
      date: "15 Jan",
      time: "2:00 PM",
      name: "Alex Rodriguez",
      role: "Senior Frontend Developer",
      round: "Technical Round",
      duration: "45 minutes",
      type: "Video Call",
      interviewer: "John Smith",
      status: "Scheduled",
      statusColor: "info",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      date: "15 Jan",
      time: "4:30 PM",
      name: "Emma Thompson",
      role: "Senior Frontend Developer",
      round: "HR Round",
      duration: "30 minutes",
      type: "Video Call",
      interviewer: "Sarah Johnson",
      status: "In Progress",
      statusColor: "success",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      date: "16 Jan",
      time: "10:00 AM",
      name: "Sarah Wilson",
      role: "Senior Frontend Developer",
      round: "Final Round",
      duration: "60 minutes",
      type: "In Person",
      interviewer: "Mike Chen",
      status: "Scheduled",
      statusColor: "info",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Interview Management
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">Recruitment</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Interviews
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="primary">
          + Schedule Interview
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Scheduled", value: "12", icon: Calendar, chip: "This week", color: "info.main" },
          { label: "Completed", value: "8", icon: CheckCircle, chip: "This week", color: "success.main" },
          { label: "Candidates", value: "24", icon: Users, chip: "Active", color: "secondary.main" },
          { label: "Alerts", value: "2", icon: AlertCircle, chip: "Action", color: "warning.main" },
        ].map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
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
                  <Chip label={stat.chip} size="small" />
                </Stack>
                <Typography variant="h5" fontWeight={700}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Upcoming Interviews
          </Typography>
          <Stack spacing={2}>
            {upcomingInterviews.map((interview) => (
              <Card key={`${interview.name}-${interview.time}`} variant="outlined" sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                    <Box sx={{ textAlign: "center", minWidth: 80 }}>
                      <Typography fontWeight={700}>{interview.date}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {interview.time}
                      </Typography>
                    </Box>
                    <Avatar src={interview.avatar} />
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={700}>{interview.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {interview.role} · {interview.round}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {interview.duration} · {interview.type} · Interviewer: {interview.interviewer}
                      </Typography>
                    </Box>
                    <Chip label={interview.status} color={interview.statusColor as any} />
                    <Button variant="outlined" startIcon={<Video size={16} />}>
                      Join
                    </Button>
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
