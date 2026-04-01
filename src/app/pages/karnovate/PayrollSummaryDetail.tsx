import {
  Download,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  LinearProgress,
  Link,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function PayrollSummaryDetail() {
  const payrollCycle = {
    id: "PAY-2026-03",
    period: "March 2026",
    payDate: "March 31, 2026",
    status: "pending-approval",
    totalEmployees: 247,
    processedEmployees: 247,
    totalGrossPay: "$1,847,250.00",
    totalDeductions: "$387,320.50",
    totalNetPay: "$1,459,929.50",
    lastUpdated: "March 23, 2026, 10:30 AM",
  };

  const stats = [
    {
      label: "Total Gross Pay",
      value: "$1.84M",
      change: "+3.2%",
      trend: "up",
      icon: DollarSign,
      color: "#2563EB",
      bg: "#EFF6FF",
      iconBg: "#DBEAFE",
    },
    {
      label: "Total Deductions",
      value: "$387K",
      change: "+1.5%",
      trend: "up",
      icon: TrendingDown,
      color: "#DC2626",
      bg: "#FEF2F2",
      iconBg: "#FEE2E2",
    },
    {
      label: "Total Net Pay",
      value: "$1.46M",
      change: "+3.8%",
      trend: "up",
      icon: TrendingUp,
      color: "#16A34A",
      bg: "#ECFDF3",
      iconBg: "#DCFCE7",
    },
    {
      label: "Processing Time",
      value: "18 mins",
      change: "-12%",
      trend: "down",
      icon: Clock,
      color: "#7C3AED",
      bg: "#F5F3FF",
      iconBg: "#EDE9FE",
    },
  ];

  const departmentBreakdown = [
    { department: "Engineering", employees: 82, gross: "$652,400", net: "$489,300", color: "#3B82F6" },
    { department: "Sales", employees: 45, gross: "$387,250", net: "$290,437", color: "#22C55E" },
    { department: "Marketing", employees: 35, gross: "$298,500", net: "$223,875", color: "#FACC15" },
    { department: "Design", employees: 28, gross: "$224,000", net: "$168,000", color: "#EC4899" },
    { department: "Product", employees: 32, gross: "$185,100", net: "$138,825", color: "#8B5CF6" },
    { department: "HR & Admin", employees: 25, gross: "$100,000", net: "$75,000", color: "#06B6D4" },
  ];

  const deductionBreakdown = [
    { type: "Federal Tax", amount: "$184,725", percentage: "10%" },
    { type: "State Tax", amount: "$92,362", percentage: "5%" },
    { type: "Social Security", amount: "$114,803", percentage: "6.2%" },
    { type: "Medicare", amount: "$26,833", percentage: "1.45%" },
    { type: "Health Insurance", amount: "$49,420", percentage: "2.7%" },
    { type: "401(k) Contributions", amount: "$73,863", percentage: "4%" },
    { type: "Other Deductions", amount: "$18,472", percentage: "1%" },
  ];

  const recentPayments = [
    {
      name: "Sarah Johnson",
      position: "Senior Developer",
      department: "Engineering",
      gross: "$8,500.00",
      deductions: "$1,912.50",
      net: "$6,587.50",
      status: "processed",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Mark Wilson",
      position: "Product Manager",
      department: "Product",
      gross: "$9,200.00",
      deductions: "$2,070.00",
      net: "$7,130.00",
      status: "processed",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      name: "Emily Davis",
      position: "UX Designer",
      department: "Design",
      gross: "$7,800.00",
      deductions: "$1,755.00",
      net: "$6,045.00",
      status: "processed",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
    {
      name: "David Rodriguez",
      position: "Marketing Director",
      department: "Marketing",
      gross: "$10,500.00",
      deductions: "$2,362.50",
      net: "$8,137.50",
      status: "processed",
      avatar: "https://i.pravatar.cc/150?img=4",
    },
    {
      name: "Lisa Chen",
      position: "Sales Manager",
      department: "Sales",
      gross: "$8,900.00",
      deductions: "$2,002.50",
      net: "$6,897.50",
      status: "processed",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
  ];

  const approvalSteps = [
    { step: "Generated", status: "completed", date: "Mar 22, 2026" },
    { step: "Finance Review", status: "completed", date: "Mar 22, 2026" },
    { step: "HR Approval", status: "pending", date: null },
    { step: "Final Approval", status: "pending", date: null },
    { step: "Disbursement", status: "pending", date: null },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
              <Typography variant="h4" fontWeight={700} color="#111827">
                Payroll Summary
              </Typography>
              <Chip label="Pending Approval" sx={{ bgcolor: "#FEF9C3", color: "#854D0E", fontWeight: 600 }} />
            </Stack>
            <Breadcrumbs sx={{ color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/hrm/payroll" underline="hover" color="inherit">
                Payroll
              </Link>
              <Typography color="#111827">{payrollCycle.id}</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" startIcon={<Download size={16} />}>
              Export Report
            </Button>
            <Button component={RouterLink} to="/karnovate/hrm/payroll/approval-success" variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }} startIcon={<CheckCircle size={16} />}>
              Approve & Submit
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => {
            const StatIcon = stat.icon;
            return (
              <Card key={stat.label} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB", bgcolor: stat.bg }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Box>
                      <Typography variant="body2" color="#6B7280">
                        {stat.label}
                      </Typography>
                      <Stack direction="row" spacing={1} alignItems="baseline" sx={{ mt: 0.5 }}>
                        <Typography variant="h4" fontWeight={700} color="#111827">
                          {stat.value}
                        </Typography>
                        <Typography variant="body2" fontWeight={600} color={stat.trend === "up" ? "#16A34A" : "#DC2626"}>
                          {stat.change}
                        </Typography>
                      </Stack>
                    </Box>
                    <Box sx={{ bgcolor: stat.iconBg, p: 1.5, borderRadius: 2 }}>
                      <StatIcon size={24} color={stat.color} />
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Stack>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          <Card sx={{ flex: 2, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 2 }}>
                Payroll Period Details
              </Typography>
              <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="caption" color="#6B7280">
                    Period
                  </Typography>
                  <Typography fontWeight={600} color="#111827">
                    {payrollCycle.period}
                  </Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="caption" color="#6B7280">
                    Pay Date
                  </Typography>
                  <Typography fontWeight={600} color="#111827">
                    {payrollCycle.payDate}
                  </Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="caption" color="#6B7280">
                    Employees
                  </Typography>
                  <Typography fontWeight={600} color="#111827">
                    {payrollCycle.totalEmployees}
                  </Typography>
                </Box>
              </Stack>
              <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="caption" color="#6B7280">
                    Total Gross Pay
                  </Typography>
                  <Typography fontWeight={600} color="#111827">
                    {payrollCycle.totalGrossPay}
                  </Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="caption" color="#6B7280">
                    Total Deductions
                  </Typography>
                  <Typography fontWeight={600} color="#111827">
                    {payrollCycle.totalDeductions}
                  </Typography>
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="caption" color="#6B7280">
                    Total Net Pay
                  </Typography>
                  <Typography variant="h6" fontWeight={700} color="#16A34A">
                    {payrollCycle.totalNetPay}
                  </Typography>
                </Box>
              </Stack>
              <Divider sx={{ my: 3 }} />
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                <Typography variant="body2" color="#6B7280">
                  Processing Progress
                </Typography>
                <Typography variant="body2" fontWeight={600} color="#111827">
                  {payrollCycle.processedEmployees}/{payrollCycle.totalEmployees} employees
                </Typography>
              </Stack>
              <LinearProgress variant="determinate" value={100} sx={{ height: 8, borderRadius: 5 }} />
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 2 }}>
                Approval Status
              </Typography>
              <Stack spacing={2}>
                {approvalSteps.map((step) => (
                  <Stack key={step.step} direction="row" spacing={2} alignItems="center">
                    {step.status === "completed" ? (
                      <CheckCircle size={20} color="#16A34A" />
                    ) : (
                      <Clock size={20} color="#9CA3AF" />
                    )}
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" fontWeight={600} color="#111827">
                        {step.step}
                      </Typography>
                      {step.date && (
                        <Typography variant="caption" color="#6B7280">
                          {step.date}
                        </Typography>
                      )}
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Stack>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 2 }}>
              Department Breakdown
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, color: "#6B7280" }}>Department</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, color: "#6B7280" }}>
                      Employees
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, color: "#6B7280" }}>
                      Gross Pay
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, color: "#6B7280" }}>
                      Net Pay
                    </TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600, color: "#6B7280" }}>
                      % of Total
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {departmentBreakdown.map((dept) => (
                    <TableRow key={dept.department} hover>
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Box sx={{ width: 10, height: 10, borderRadius: "999px", bgcolor: dept.color }} />
                          <Typography fontWeight={600} color="#111827">
                            {dept.department}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell align="right">{dept.employees}</TableCell>
                      <TableCell align="right">{dept.gross}</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600 }}>
                        {dept.net}
                      </TableCell>
                      <TableCell align="right" sx={{ color: "#6B7280" }}>
                        {((dept.employees / payrollCycle.totalEmployees) * 100).toFixed(1)}%
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 2 }}>
                Deduction Breakdown
              </Typography>
              <Stack spacing={1}>
                {deductionBreakdown.map((deduction) => (
                  <Stack key={deduction.type} direction="row" justifyContent="space-between" alignItems="center" sx={{ py: 1, borderBottom: "1px solid #F3F4F6" }}>
                    <Typography variant="body2" color="#374151">
                      {deduction.type}
                    </Typography>
                    <Box sx={{ textAlign: "right" }}>
                      <Typography fontWeight={600} color="#111827">
                        {deduction.amount}
                      </Typography>
                      <Typography variant="caption" color="#6B7280">
                        {deduction.percentage}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 2 }}>
                Recent Payments
              </Typography>
              <Stack spacing={2} sx={{ maxHeight: 400, overflow: "auto" }}>
                {recentPayments.map((payment) => (
                  <Stack key={payment.name} direction="row" spacing={2} alignItems="center" sx={{ pb: 2, borderBottom: "1px solid #F3F4F6" }}>
                    <Avatar src={payment.avatar} sx={{ width: 40, height: 40 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" fontWeight={600} color="#111827">
                        {payment.name}
                      </Typography>
                      <Typography variant="caption" color="#6B7280">
                        {payment.position}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: "right" }}>
                      <Typography fontWeight={600} color="#111827">
                        {payment.net}
                      </Typography>
                      <Chip label="Processed" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Stack>

        <Card sx={{ borderRadius: 3, border: "1px solid #BFDBFE", bgcolor: "#EFF6FF" }}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <AlertCircle size={20} color="#2563EB" />
              <Box>
                <Typography fontWeight={600} color="#111827" sx={{ mb: 0.5 }}>
                  Important Notice
                </Typography>
                <Typography variant="body2" color="#374151">
                  This payroll requires HR approval before it can be submitted for disbursement. Please review all details carefully before approving.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
