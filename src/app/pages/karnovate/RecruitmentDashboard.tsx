import { Briefcase, Users, Calendar, Clipboard } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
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

export function RecruitmentDashboard() {
  const pipeline = [
    { stage: "Applications", count: 142, color: "#3b82f6" },
    { stage: "Screening", count: 89, color: "#8b5cf6" },
    { stage: "Interview", count: 34, color: "#f59e0b" },
    { stage: "Offer", count: 18, color: "#10b981" },
  ];

  const hiringByDept = [
    { name: "Design", value: 64.8, color: "#3b82f6" },
    { name: "Marketing", value: 19.7, color: "#f59e0b" },
    { name: "Engineering", value: 11.5, color: "#8b5cf6" },
    { name: "Sales", value: 3.8, color: "#10b981" },
  ];

  const recentApps = [
    { name: "Sarah Johnson", role: "Senior Software Engineer", time: "2 hours ago", status: "New", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Michael Chen", role: "Product Manager", time: "6 hours ago", status: "Reviewing", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Emily Davis", role: "UX Designer", time: "1 day ago", status: "Interview", avatar: "https://i.pravatar.cc/150?img=9" },
    { name: "David Wilson", role: "Sales Representative", time: "1 day ago", status: "New", avatar: "https://i.pravatar.cc/150?img=11" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Recruitment Dashboard
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 0.5 }}>
            <Typography variant="body2" color="primary.main">
              Home
            </Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="primary.main">
              HRM
            </Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Recruitment
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning">
          + Post New Job
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Open Positions", value: "18", icon: Briefcase, color: "info.main" },
          { label: "Applications", value: "142", icon: Users, color: "success.main" },
          { label: "Interviews", value: "34", icon: Calendar, color: "warning.main" },
          { label: "Offers", value: "18", icon: Clipboard, color: "secondary.main" },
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

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Hiring Pipeline
              </Typography>
              <Box sx={{ height: 240 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={pipeline}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="stage" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Recent Applications
              </Typography>
              <Stack spacing={2}>
                {recentApps.map((app) => (
                  <Stack key={app.name} direction="row" spacing={2} alignItems="center">
                    <Avatar src={app.avatar} />
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={600}>{app.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {app.role} · {app.time}
                      </Typography>
                    </Box>
                    <Chip label={app.status} color={app.status === "New" ? "info" : app.status === "Interview" ? "success" : "warning"} />
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Hiring by Department
              </Typography>
              <Box sx={{ height: 240 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={hiringByDept} dataKey="value" nameKey="name" outerRadius={85}>
                      {hiringByDept.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
