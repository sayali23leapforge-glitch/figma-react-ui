import { Users, UserPlus, Calendar, Briefcase, TrendingUp } from "lucide-react";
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
  Legend,
} from "recharts";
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

export function HRMDashboard() {
  const stats = [
    { icon: Users, label: "Total Employees", value: "247", change: "+12%", color: "info.main" },
    { icon: UserPlus, label: "New Hires", value: "5", change: "+8%", color: "success.main" },
    { icon: Calendar, label: "Leave Requests", value: "12", change: "", color: "warning.main" },
    { icon: Briefcase, label: "Open Positions", value: "18", change: "", color: "secondary.main" },
  ];

  const employeeGrowth = [
    { month: "Jan", employees: 220 },
    { month: "Feb", employees: 225 },
    { month: "Mar", employees: 230 },
    { month: "Apr", employees: 235 },
    { month: "May", employees: 238 },
    { month: "Jun", employees: 240 },
    { month: "Jul", employees: 242 },
    { month: "Aug", employees: 244 },
    { month: "Sep", employees: 245 },
    { month: "Oct", employees: 246 },
    { month: "Nov", employees: 247 },
    { month: "Dec", employees: 250 },
  ];

  const departmentDist = [
    { name: "Engineering", value: 32.1, color: "#3b82f6" },
    { name: "Sales", value: 18.2, color: "#10b981" },
    { name: "Marketing", value: 14.3, color: "#f59e0b" },
    { name: "Design", value: 10.3, color: "#ec4899" },
    { name: "Product", value: 13.2, color: "#8b5cf6" },
    { name: "Others", value: 11.9, color: "#06b6d4" },
  ];

  const recentHires = [
    { name: "Sarah Johnson", role: "Senior Developer", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Mark Wilson", role: "Product Manager", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Emily Davis", role: "UX Designer", avatar: "https://i.pravatar.cc/150?img=9" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            HRM Dashboard
          </Typography>
          <Typography color="text.secondary">Overview of HR metrics</Typography>
        </Box>
        <Button variant="contained" color="primary">
          New Hire
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {stats.map((stat) => (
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
                    {stat.change && <Chip label={stat.change} size="small" sx={{ mt: 0.5 }} />}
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
                Employee Growth
              </Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={employeeGrowth}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="employees" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Recent Hires
              </Typography>
              <Stack spacing={2}>
                {recentHires.map((hire) => (
                  <Stack key={hire.name} direction="row" spacing={2} alignItems="center">
                    <Avatar src={hire.avatar} />
                    <Box>
                      <Typography fontWeight={600}>{hire.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {hire.role}
                      </Typography>
                    </Box>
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
                Department Distribution
              </Typography>
              <Box sx={{ height: 240 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={departmentDist} dataKey="value" nameKey="name" outerRadius={85}>
                      {departmentDist.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Legend />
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
