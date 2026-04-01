import { DollarSign, Users, TrendingUp, Clock, Filter, Download } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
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

export function PayrollManagement() {
  const payrollTrends = [
    { month: "Jan", amount: 785 },
    { month: "Feb", amount: 795 },
    { month: "Mar", amount: 805 },
    { month: "Apr", amount: 815 },
    { month: "May", amount: 825 },
    { month: "Jun", amount: 835 },
  ];

  const departmentBreakdown = [
    { name: "Engineering", employees: "85 employees", amount: "$312K", percentage: "37%" },
    { name: "Sales", employees: "42 employees", amount: "$185K", percentage: "22%" },
    { name: "Marketing", employees: "28 employees", amount: "$142K", percentage: "17%" },
    { name: "Design", employees: "26 employees", amount: "$98K", percentage: "12%" },
    { name: "HR & Admin", employees: "34 employees", amount: "$110K", percentage: "13%" },
  ];

  const payrollRecords = [
    {
      name: "Sarah Mitchell",
      empId: "EMP-001",
      avatar: "https://i.pravatar.cc/150?img=5",
      department: "Design",
      baseSalary: "$4,200",
      overtime: "$320",
      deductions: "$840",
      netPay: "$3,680",
      status: "Paid",
    },
    {
      name: "James Rodriguez",
      empId: "EMP-002",
      avatar: "https://i.pravatar.cc/150?img=7",
      department: "Engineering",
      baseSalary: "$5,100",
      overtime: "$120",
      deductions: "$1,020",
      netPay: "$4,200",
      status: "Paid",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Payroll Management
          </Typography>
          <Typography color="text.secondary">Monitor payroll processing and records</Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<Filter size={16} />}>
            Filters
          </Button>
          <Button variant="outlined" startIcon={<Download size={16} />}>
            Export
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Payroll Trends ($K)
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
                Payroll Records
              </Typography>
              <Stack spacing={2}>
                {payrollRecords.map((record) => (
                  <Card key={record.empId} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={record.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{record.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {record.department} · {record.empId}
                          </Typography>
                        </Box>
                        <Typography fontWeight={700}>{record.netPay}</Typography>
                        <Chip label={record.status} color="success" size="small" />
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
                Department Breakdown
              </Typography>
              <Stack spacing={2}>
                {departmentBreakdown.map((dept) => (
                  <Stack key={dept.name} direction="row" justifyContent="space-between">
                    <Box>
                      <Typography fontWeight={600}>{dept.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {dept.employees}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: "right" }}>
                      <Typography fontWeight={700}>{dept.amount}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {dept.percentage}
                      </Typography>
                    </Box>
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
