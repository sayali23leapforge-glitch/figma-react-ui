import { Download, FileText, Users, Database, Search } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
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

export function PayrollArchive() {
  const yearlyTrends = [
    { year: "2020", amount: 65 },
    { year: "2021", amount: 72 },
    { year: "2022", amount: 78 },
    { year: "2023", amount: 85 },
    { year: "2024", amount: 90 },
  ];

  const quickAccess = [
    {
      month: "December 2024",
      employees: "247 employees",
      amount: "$1,247,890",
      status: "Complete",
    },
    {
      month: "November 2024",
      employees: "245 employees",
      amount: "$1,523,450",
      status: "Complete",
    },
    {
      month: "October 2024",
      employees: "243 employees",
      amount: "$1,488,320",
      status: "Complete",
    },
  ];

  const archiveRecords = [
    {
      period: "December 2024",
      dateRange: "Pay Period: Dec 1-31, 2024",
      employees: 247,
      amount: "$1,547,890",
      status: "Completed",
    },
    {
      period: "November 2024",
      dateRange: "Pay Period: Nov 1-30, 2024",
      employees: 245,
      amount: "$1,523,450",
      status: "Completed",
    },
    {
      period: "October 2024",
      dateRange: "Pay Period: Oct 1-31, 2024",
      employees: 243,
      amount: "$1,488,320",
      status: "Completed",
    },
    {
      period: "September 2024",
      dateRange: "Pay Period: Sep 1-30, 2024",
      employees: 241,
      amount: "$1,478,652",
      status: "Completed",
    },
    {
      period: "August 2024",
      dateRange: "Pay Period: Aug 1-31, 2024",
      employees: 239,
      amount: "$1,455,780",
      status: "Completed",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Payroll Archive
          </Typography>
          <Typography color="text.secondary">Historical payroll records</Typography>
        </Box>
        <Button variant="contained" startIcon={<Download size={16} />}>
          Export
        </Button>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Yearly Trends
              </Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={yearlyTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="amount" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="h6" fontWeight={700}>
                  Archive Records
                </Typography>
                <TextField
                  size="small"
                  placeholder="Search..."
                  InputProps={{
                    startAdornment: <Search size={16} />,
                  }}
                />
              </Stack>
              <Stack spacing={2}>
                {archiveRecords.map((record) => (
                  <Card key={record.period} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{record.period}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {record.dateRange}
                          </Typography>
                        </Box>
                        <Chip label={`${record.employees} employees`} />
                        <Typography fontWeight={700}>{record.amount}</Typography>
                        <Chip label={record.status} color="success" />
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
                  Quick Access
                </Typography>
                <Stack spacing={2}>
                  {quickAccess.map((item) => (
                    <Card key={item.month} variant="outlined" sx={{ borderRadius: 3 }}>
                      <CardContent>
                        <Typography fontWeight={700}>{item.month}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {item.employees} · {item.amount}
                        </Typography>
                        <Chip label={item.status} color="success" size="small" sx={{ mt: 1 }} />
                      </CardContent>
                    </Card>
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
