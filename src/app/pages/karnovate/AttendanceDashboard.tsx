import { CheckCircle, Calendar, Clock, Users, Filter, Search } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import {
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

export function AttendanceDashboard() {
  const trendData = [
    { date: "Dec 1", present: 220, absent: 15, late: 12 },
    { date: "Dec 2", present: 218, absent: 17, late: 10 },
    { date: "Dec 3", present: 222, absent: 13, late: 14 },
    { date: "Dec 4", present: 215, absent: 20, late: 12 },
    { date: "Dec 5", present: 219, absent: 16, late: 11 },
    { date: "Dec 6", present: 221, absent: 14, late: 9 },
    { date: "Dec 9", present: 217, absent: 18, late: 13 },
    { date: "Dec 10", present: 224, absent: 11, late: 10 },
    { date: "Dec 11", present: 220, absent: 15, late: 12 },
    { date: "Dec 12", present: 223, absent: 12, late: 11 },
    { date: "Dec 13", present: 219, absent: 16, late: 13 },
    { date: "Dec 16", present: 221, absent: 14, late: 10 },
    { date: "Dec 17", present: 218, absent: 17, late: 12 },
    { date: "Dec 18", present: 225, absent: 10, late: 9 },
    { date: "Dec 19", present: 222, absent: 13, late: 11 },
    { date: "Dec 20", present: 220, absent: 15, late: 10 },
    { date: "Dec 23", present: 223, absent: 12, late: 11 },
    { date: "Dec 30", present: 221, absent: 14, late: 12 },
    { date: "Dec 31", present: 224, absent: 11, late: 10 },
  ];

  const calendarDays = [
    { date: 2, status: "good", percentage: "92%" },
    { date: 3, status: "good", percentage: "91%" },
    { date: 4, status: "good", percentage: "89%" },
    { date: 5, status: "good", percentage: "90%" },
    { date: 6, status: "good", percentage: "93%" },
    { date: 9, status: "good", percentage: "88%" },
    { date: 10, status: "good", percentage: "94%" },
    { date: 11, status: "low", percentage: "75%" },
    { date: 12, status: "good", percentage: "91%" },
    { date: 13, status: "low", percentage: "78%" },
    { date: 16, status: "good", percentage: "90%" },
    { date: 17, status: "low", percentage: "72%" },
    { date: 18, status: "good", percentage: "93%" },
    { date: 19, status: "good", percentage: "91%" },
    { date: 20, status: "low", percentage: "76%" },
    { date: 23, status: "good", percentage: "92%" },
    { date: 30, status: "good", percentage: "94%" },
    { date: 31, status: "good", percentage: "91%" },
  ];

  const departmentSummary = [
    { name: "Engineering", percentage: "89.2%", icon: "💻", color: "info.main" },
    { name: "Marketing", percentage: "86.8%", icon: "📊", color: "secondary.main" },
    { name: "Sales", percentage: "91.5%", icon: "📈", color: "success.main" },
    { name: "HR", percentage: "88.3%", icon: "👥", color: "warning.main" },
    { name: "Operations", percentage: "84.7%", icon: "⚙️", color: "error.main" },
  ];

  const bestPerforming = [
    { day: "Monday", percentage: "92.1%" },
    { day: "Wednesday", percentage: "90.8%" },
    { day: "Thursday", percentage: "89.5%" },
  ];

  const needsAttention = [
    { day: "Friday", percentage: "82.3%" },
    { day: "Operations Dept.", percentage: "84.7%" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Attendance Dashboard
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2" color="primary.main">
              Home
            </Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="primary.main">
              HRM
            </Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Attendance
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained">Export Report</Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Present", value: "224", icon: CheckCircle, color: "success.main" },
          { label: "Absent", value: "11", icon: Clock, color: "warning.main" },
          { label: "Late", value: "10", icon: Calendar, color: "info.main" },
          { label: "Employees", value: "247", icon: Users, color: "secondary.main" },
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
                Attendance Trend
              </Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="present" stroke="#22c55e" strokeWidth={2} />
                    <Line type="monotone" dataKey="absent" stroke="#f59e0b" strokeWidth={2} />
                    <Line type="monotone" dataKey="late" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="h6" fontWeight={700}>
                  Attendance Calendar
                </Typography>
                <TextField
                  size="small"
                  placeholder="Search..."
                  InputProps={{
                    startAdornment: <Search size={16} />,
                  }}
                />
              </Stack>
              <Grid container spacing={1}>
                {calendarDays.map((day) => (
                  <Grid item xs={3} md={2} key={day.date}>
                    <Card
                      variant="outlined"
                      sx={{
                        borderRadius: 2,
                        textAlign: "center",
                        bgcolor: day.status === "low" ? "#fef2f2" : "#f0fdf4",
                      }}
                    >
                      <CardContent>
                        <Typography variant="body2">{day.date}</Typography>
                        <Typography variant="caption" color="text.secondary">
                          {day.percentage}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Department Summary
                </Typography>
                <Stack spacing={2}>
                  {departmentSummary.map((dept) => (
                    <Stack key={dept.name} direction="row" spacing={2} alignItems="center">
                      <Box sx={{ fontSize: 20 }}>{dept.icon}</Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography fontWeight={600}>{dept.name}</Typography>
                        <Typography variant="body2" color={dept.color}>
                          {dept.percentage}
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
                  Highlights
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Typography fontWeight={600}>Best Performing Days</Typography>
                    {bestPerforming.map((item) => (
                      <Typography key={item.day} variant="body2" color="text.secondary">
                        {item.day}: {item.percentage}
                      </Typography>
                    ))}
                  </Box>
                  <Box>
                    <Typography fontWeight={600}>Needs Attention</Typography>
                    {needsAttention.map((item) => (
                      <Typography key={item.day} variant="body2" color="text.secondary">
                        {item.day}: {item.percentage}
                      </Typography>
                    ))}
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
