import { DollarSign, Users, Clock, TrendingUp, Download, Eye } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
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

export function PayrollDashboardIAM() {
  const monthlyTrends = [
    { month: "Jan", amount: 2.0 },
    { month: "Feb", amount: 2.1 },
    { month: "Mar", amount: 2.15 },
    { month: "Apr", amount: 2.2 },
    { month: "May", amount: 2.25 },
    { month: "Jun", amount: 2.3 },
    { month: "Jul", amount: 2.35 },
    { month: "Aug", amount: 2.4 },
    { month: "Sep", amount: 2.42 },
    { month: "Oct", amount: 2.45 },
    { month: "Nov", amount: 2.48 },
    { month: "Dec", amount: 2.5 },
  ];

  const recentPayrollRuns = [
    {
      period: "December 2024",
      dateRange: "Dec 1 - Dec 31",
      employees: 247,
      grossAmount: "$2,847,350",
      deductions: "$456,280",
      netAmount: "$2,391,070",
      status: "Completed",
    },
    {
      period: "November 2024",
      dateRange: "Nov 1 - Nov 30",
      employees: 245,
      grossAmount: "$2,798,420",
      deductions: "$448,960",
      netAmount: "$2,349,460",
      status: "Completed",
    },
    {
      period: "October 2024",
      dateRange: "Oct 1 - Oct 31",
      employees: 243,
      grossAmount: "$2,756,890",
      deductions: "$442,120",
      netAmount: "$2,314,770",
      status: "Completed",
    },
  ];

  const departmentPayroll = [
    { name: "Engineering", amount: "$842K", percentage: "37%" },
    { name: "Sales", amount: "$624K", percentage: "23%" },
    { name: "Marketing", amount: "$458K", percentage: "17%" },
    { name: "Operations", amount: "$298K", percentage: "11%" },
    { name: "HR", amount: "$180K", percentage: "12%" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Payroll Dashboard (IAM)
          </Typography>
          <Typography color="text.secondary">Monthly payroll trends and summaries</Typography>
        </Box>
        <Button variant="outlined" startIcon={<Download size={16} />}>
          Export
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Total Payroll", value: "$2.5M", icon: DollarSign, color: "info.main" },
          { label: "Employees", value: "247", icon: Users, color: "success.main" },
          { label: "Processing Time", value: "2.4h", icon: Clock, color: "warning.main" },
          { label: "MoM Growth", value: "+3.4%", icon: TrendingUp, color: "secondary.main" },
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
                Monthly Payroll Trend ($M)
              </Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyTrends}>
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
                Recent Payroll Runs
              </Typography>
              <Stack spacing={2}>
                {recentPayrollRuns.map((run) => (
                  <Card key={run.period} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{run.period}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {run.dateRange} · {run.employees} employees
                          </Typography>
                        </Box>
                        <Typography fontWeight={700}>{run.netAmount}</Typography>
                        <Chip label={run.status} color="success" size="small" />
                        <Button variant="outlined" startIcon={<Eye size={16} />}>
                          View
                        </Button>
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
                Department Payroll
              </Typography>
              <Stack spacing={2}>
                {departmentPayroll.map((dept) => (
                  <Stack key={dept.name} direction="row" justifyContent="space-between">
                    <Box>
                      <Typography fontWeight={600}>{dept.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {dept.percentage}
                      </Typography>
                    </Box>
                    <Typography fontWeight={700}>{dept.amount}</Typography>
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
