import { FileText, Download, TrendingUp, Clock } from "lucide-react";
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function ReportsAnalytics() {
  const reportDistribution = [
    { name: "Performance", value: 30, color: "#3b82f6" },
    { name: "Leave", value: 10, color: "#ef4444" },
    { name: "Attendance", value: 25, color: "#10b981" },
    { name: "Recruitment", value: 20, color: "#8b5cf6" },
    { name: "Payroll", value: 15, color: "#f59e0b" },
  ];

  const monthlyTrends = [
    { month: "Jan", count: 45 },
    { month: "Feb", count: 52 },
    { month: "Mar", count: 48 },
    { month: "Apr", count: 61 },
    { month: "May", count: 58 },
    { month: "Jun", count: 70 },
  ];

  const recentReports = [
    {
      icon: "📊",
      title: "Q2 Performance Analysis",
      desc: "Comprehensive performance metrics and employee evaluations",
      generated: "May 10, 2024",
      by: "Michael Chen",
      downloads: 142,
      status: "Completed",
    },
    {
      icon: "📅",
      title: "Attendance Summary - April 2024",
      desc: "Monthly attendance report with detailed metrics",
      generated: "May 1, 2024",
      by: "Sarah Johnson",
      downloads: 98,
      status: "Completed",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Reports & Analytics
          </Typography>
          <Typography color="text.secondary">Insights across HR modules</Typography>
        </Box>
        <Button variant="outlined" startIcon={<Download size={16} />}>
          Export
        </Button>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Reports Trend
              </Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Recent Reports
              </Typography>
              <Stack spacing={2}>
                {recentReports.map((report) => (
                  <Card key={report.title} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ fontSize: 20 }}>{report.icon}</Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{report.title}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {report.desc}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {report.generated} · {report.by} · {report.downloads} downloads
                          </Typography>
                        </Box>
                        <Chip label={report.status} color="success" />
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Report Distribution
              </Typography>
              <Box sx={{ height: 240 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={reportDistribution} dataKey="value" nameKey="name" outerRadius={85}>
                      {reportDistribution.map((entry) => (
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
