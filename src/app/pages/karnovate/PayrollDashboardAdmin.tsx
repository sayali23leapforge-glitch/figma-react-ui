import { DollarSign, Users, Clock, AlertTriangle } from "lucide-react";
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
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function PayrollDashboardAdmin() {
  const payrollTrends = [
    { month: "Jan", amount: 790 },
    { month: "Feb", amount: 805 },
    { month: "Mar", amount: 820 },
    { month: "Apr", amount: 835 },
    { month: "May", amount: 847 },
  ];

  const departmentCosts = [
    { name: "Engineering", value: 37.8, color: "#3b82f6" },
    { name: "Sales", value: 21.6, color: "#10b981" },
    { name: "Marketing", value: 14.9, color: "#f59e0b" },
    { name: "Product", value: 11.2, color: "#ef4444" },
    { name: "Design", value: 10.3, color: "#8b5cf6" },
    { name: "HR", value: 4.2, color: "#06b6d4" },
  ];

  const recentActivity = [
    {
      icon: "✅",
      action: "Payroll processed successfully",
      details: "Monthly payroll for December 2024 completed for all employees",
      time: "6 minutes ago",
    },
    {
      icon: "👤",
      action: "New employee added",
      details: "John Martinez joined the Engineering department",
      time: "2 hours ago",
    },
    {
      icon: "⏰",
      action: "Overtime hours submitted",
      details: "42 overtime requests submitted for review",
      time: "5 hours ago",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
        Payroll Dashboard (Admin)
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Monitor costs and processing health
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Total Payroll", value: "$847K", icon: DollarSign, color: "info.main" },
          { label: "Employees", value: "247", icon: Users, color: "success.main" },
          { label: "Processing Time", value: "2.1h", icon: Clock, color: "warning.main" },
          { label: "Alerts", value: "2", icon: AlertTriangle, color: "error.main" },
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
                Payroll Trend ($K)
              </Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={payrollTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="amount" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Recent Activity
              </Typography>
              <Stack spacing={2}>
                {recentActivity.map((item) => (
                  <Stack key={item.action} direction="row" spacing={2} alignItems="center">
                    <Box sx={{ fontSize: 20 }}>{item.icon}</Box>
                    <Box>
                      <Typography fontWeight={600}>{item.action}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.details}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {item.time}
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
                Department Costs
              </Typography>
              <Box sx={{ height: 240 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={departmentCosts} dataKey="value" nameKey="name" outerRadius={85}>
                      {departmentCosts.map((entry) => (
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
