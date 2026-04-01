import { TrendingUp, Award, Users, Star } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function PerformanceDashboard() {
  const performanceTrends = [
    { month: "Jan", score: 85 },
    { month: "Feb", score: 87 },
    { month: "Mar", score: 89 },
    { month: "Apr", score: 91 },
    { month: "May", score: 92 },
    { month: "Jun", score: 93 },
  ];

  const goalCompletion = [
    { name: "Completed", value: 78.0, color: "#10b981" },
    { name: "In Progress", value: 13.0, color: "#f59e0b" },
    { name: "Not Started", value: 9.0, color: "#ef4444" },
  ];

  const departmentPerformance = [
    { dept: "Engineering", score: 95 },
    { dept: "Sales", score: 88 },
    { dept: "Marketing", score: 92 },
    { dept: "Design", score: 96 },
  ];

  const topPerformers = [
    { name: "Michael Chen", dept: "Engineering", score: "98.5%", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Sarah Williams", dept: "Design", score: "96.8%", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "David Rodriguez", dept: "Marketing", score: "95.2%", avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "Jessica Taylor", dept: "Operations", score: "94.7%", avatar: "https://i.pravatar.cc/150?img=9" },
  ];

  const recentUpdates = [
    { icon: "🎯", text: "Quarterly goals exceeded", detail: "Engineering team achieved 103% of Q4 targets", time: "16 minutes ago" },
    { icon: "⭐", text: "Performance review completed", detail: "18 team members received their quarterly performance reviews", time: "1 hour ago" },
    { icon: "📊", text: "Performance metrics updated", detail: "Overall company performance score increased to 92.4%", time: "3 hours ago" },
    { icon: "🎓", text: "Training program launched", detail: "New leadership development program started with 25 participants", time: "5 hours ago" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
        Performance Dashboard
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Company performance overview
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Performance Trend
              </Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Department Performance
              </Typography>
              <Box sx={{ height: 240 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={departmentPerformance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="dept" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Goal Completion
                </Typography>
                <Box sx={{ height: 220 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={goalCompletion} dataKey="value" nameKey="name" outerRadius={85}>
                        {goalCompletion.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Top Performers
                </Typography>
                <Stack spacing={2}>
                  {topPerformers.map((performer) => (
                    <Stack key={performer.name} direction="row" spacing={2} alignItems="center">
                      <Avatar src={performer.avatar} />
                      <Box>
                        <Typography fontWeight={600}>{performer.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {performer.dept} · {performer.score}
                        </Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Recent Updates
                </Typography>
                <Stack spacing={2}>
                  {recentUpdates.map((update) => (
                    <Stack key={update.text} direction="row" spacing={2} alignItems="center">
                      <Box sx={{ fontSize: 20 }}>{update.icon}</Box>
                      <Box>
                        <Typography fontWeight={600}>{update.text}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {update.detail}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {update.time}
                        </Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
