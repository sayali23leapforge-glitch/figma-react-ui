import { CheckCircle, Calendar, DollarSign, FileText, AlertCircle, Users } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function FinanceApproval() {
  const financeChecklist = [
    { item: "Budget Allocation", status: "complete", detail: "Sufficient funds available" },
    { item: "Tax Calculations", status: "complete", detail: "All calculations verified" },
    { item: "Compliance Check", status: "complete", detail: "Regulatory requirements met" },
    { item: "Bank Account Validation", status: "complete", detail: "All accounts verified" },
    { item: "Manager Approval", status: "complete", detail: "Approved by Michael Chen" },
    { item: "Finance Review", status: "pending", detail: "Pending your approval" },
    { item: "Fund Transfer", status: "pending", detail: "Awaiting approval" },
  ];

  const financialBreakdown = [
    { label: "Gross Payroll", amount: "$1,240,000", color: "text.primary" },
    { label: "Federal Tax Withholding", amount: "-$186,000", color: "error.main" },
    { label: "State Tax Withholding", amount: "-$62,000", color: "error.main" },
    { label: "Social Security", amount: "-$24,800", color: "error.main" },
    { label: "Medicare", amount: "-$18,000", color: "error.main" },
    { label: "Benefits & 401(k)", amount: "-$7,200", color: "error.main" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Finance Approval
        </Typography>
        <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
          <Typography variant="body2">Home</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2">Payroll</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2" color="text.primary">
            Finance Approval
          </Typography>
        </Stack>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3, bgcolor: "#eff6ff" }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CheckCircle size={20} color="#fff" />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={700}>Payroll Awaiting Finance Approval</Typography>
              <Typography variant="body2" color="text.secondary">
                December 2024 payroll has been approved by management and requires final finance approval.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Balance: <strong>APR-2024-12-002</strong> · Submitted: <strong>Dec 20, 2024 10:48 AM</strong>
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Employees", value: "247", color: "info.main", icon: Users, chip: "YTD" },
          { label: "Total Gross Pay", value: "$942K", color: "success.main", icon: DollarSign, chip: "Net Pay" },
          { label: "Tax Withheld", value: "$310K", color: "warning.main", icon: FileText, chip: "Taxes" },
          { label: "Processing Time", value: "2.3h", color: "secondary.main", icon: Calendar, chip: "Avg" },
        ].map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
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
                  <Chip label={stat.chip} size="small" />
                </Stack>
                <Typography variant="h5" fontWeight={700}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Financial Breakdown
              </Typography>
              <Stack spacing={1}>
                {financialBreakdown.map((line) => (
                  <Stack key={line.label} direction="row" alignItems="center" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      {line.label}
                    </Typography>
                    <Typography fontWeight={700} sx={{ color: line.color }}>
                      {line.amount}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
              <Divider sx={{ my: 2 }} />
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Typography fontWeight={700}>Net Payroll</Typography>
                <Typography fontWeight={700} color="success.main">
                  $942,000
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Approval Checklist
              </Typography>
              <Stack spacing={1}>
                {financeChecklist.map((item) => (
                  <Stack key={item.item} direction="row" spacing={2} alignItems="flex-start">
                    <Box sx={{ mt: 0.5 }}>
                      {item.status === "complete" ? (
                        <CheckCircle size={16} color="#16a34a" />
                      ) : (
                        <AlertCircle size={16} color="#f59e0b" />
                      )}
                    </Box>
                    <Box>
                      <Typography fontWeight={600}>{item.item}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.detail}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
              <Stack spacing={1} sx={{ mt: 3 }}>
                <Button variant="contained" color="success">
                  Approve Payroll
                </Button>
                <Button variant="outlined" color="error">
                  Reject Payroll
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
