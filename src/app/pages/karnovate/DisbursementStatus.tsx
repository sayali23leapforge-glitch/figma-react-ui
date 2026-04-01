import { TrendingUp, Download, Calendar, CheckCircle, AlertTriangle } from "lucide-react";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

export function DisbursementStatus() {
  const barData = [
    { day: "Mon", disbursed: 160, pending: 30 },
    { day: "Tue", disbursed: 190, pending: 40 },
    { day: "Wed", disbursed: 220, pending: 25 },
    { day: "Thu", disbursed: 250, pending: 35 },
    { day: "Fri", disbursed: 270, pending: 20 },
    { day: "Sat", disbursed: 300, pending: 15 },
    { day: "Sun", disbursed: 330, pending: 10 },
  ];

  const pieData = [
    { name: "Completed", value: 223, color: "#10b981" },
    { name: "Pending", value: 18, color: "#f59e0b" },
    { name: "Failed", value: 6, color: "#ef4444" },
  ];

  const bankProgress = [
    { name: "Chase Bank", employees: 145, percentage: 95, color: "success.main" },
    { name: "Wells Fargo", employees: 68, percentage: 95, color: "success.main" },
    { name: "Bank of America", employees: 32, percentage: 73, color: "warning.main" },
  ];

  const recentActivity = [
    {
      name: "Sarah Johnson",
      status: "Completed",
      amount: "$6,420",
      bank: "Chase Bank",
      time: "2 minutes ago",
      statusColor: "success",
      icon: "✓",
    },
    {
      name: "Michael Chen",
      status: "Completed",
      amount: "$4,880",
      bank: "Wells Fargo",
      time: "8 minutes ago",
      statusColor: "success",
      icon: "✓",
    },
    {
      name: "David Wilson",
      status: "Processing",
      amount: "$5,360",
      bank: "Bank of America",
      time: "12 minutes ago",
      statusColor: "warning",
      icon: "⏳",
    },
    {
      name: "Emily Davis",
      status: "Failed",
      amount: "$4,200",
      bank: "Wells Fargo",
      time: "18 minutes ago",
      statusColor: "error",
      icon: "✕",
    },
  ];

  const allDisbursements = [
    {
      name: "Sarah Johnson",
      role: "Full-time",
      amount: "$6,420",
      bank: "Chase Bank",
      status: "Completed",
      date: "Dec 28, 2024",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "Michael Chen",
      role: "Full-time",
      amount: "$4,880",
      bank: "Wells Fargo",
      status: "Completed",
      date: "Dec 28, 2024",
      avatar: "https://i.pravatar.cc/150?img=6",
    },
    {
      name: "David Wilson",
      role: "Contract",
      amount: "$5,360",
      bank: "Bank of America",
      status: "Processing",
      date: "Dec 28, 2024",
      avatar: "https://i.pravatar.cc/150?img=7",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Disbursement Status
          </Typography>
          <Typography color="text.secondary">Payroll disbursement overview</Typography>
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
                Weekly Disbursement
              </Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="disbursed" fill="#10b981" />
                    <Bar dataKey="pending" fill="#f59e0b" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Disbursement Records
              </Typography>
              <Stack spacing={2}>
                {allDisbursements.map((item) => (
                  <Card key={item.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={item.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{item.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {item.role} · {item.bank}
                          </Typography>
                        </Box>
                        <Typography fontWeight={700}>{item.amount}</Typography>
                        <Chip
                          label={item.status}
                          color={item.status === "Completed" ? "success" : "warning"}
                          size="small"
                        />
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Status Distribution
                </Typography>
                <Box sx={{ height: 220 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85}>
                        {pieData.map((entry) => (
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
                  Bank Progress
                </Typography>
                <Stack spacing={2}>
                  {bankProgress.map((bank) => (
                    <Box key={bank.name}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Typography variant="body2">{bank.name}</Typography>
                        <Typography variant="body2" fontWeight={700}>
                          {bank.employees}
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={bank.percentage}
                        sx={{ mt: 1, "& .MuiLinearProgress-bar": { bgcolor: bank.color } }}
                      />
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Recent Activity
                </Typography>
                <Stack spacing={2}>
                  {recentActivity.map((activity) => (
                    <Stack key={activity.name} direction="row" spacing={2} alignItems="center">
                      <Box sx={{ fontSize: 18 }}>{activity.icon}</Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography fontWeight={600}>{activity.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {activity.amount} · {activity.bank}
                        </Typography>
                      </Box>
                      <Chip label={activity.status} color={activity.statusColor as any} size="small" />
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
