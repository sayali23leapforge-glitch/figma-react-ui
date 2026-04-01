import { CheckCircle, Calendar, DollarSign, Clock, Download, Bell, BarChart3 } from "lucide-react";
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

export function PayrollApprovalSuccess() {
  const financialBreakdown = [
    { label: "Gross Payroll", amount: "$1,240,000" },
    { label: "Federal Tax Withholding", amount: "-$186,000" },
    { label: "State Tax Withholding", amount: "-$62,000" },
    { label: "Social Security", amount: "-$24,800" },
    { label: "Medicare", amount: "-$18,000" },
    { label: "Benefits & 401(k)", amount: "-$7,200" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Manager Approval
        </Typography>
        <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
          <Typography variant="body2" color="primary.main">
            Home
          </Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2" color="primary.main">
            Payroll
          </Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2" color="text.primary">
            Manager Approval
          </Typography>
        </Stack>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3, bgcolor: "success.main", color: "#fff" }}>
        <CardContent>
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  bgcolor: "rgba(255,255,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CheckCircle size={24} />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  Payroll Approved Successfully
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  December 2024 payroll has been approved and sent for final processing
                </Typography>
                <Typography variant="caption" sx={{ opacity: 0.9 }}>
                  Approved By: Michael Chen · Date: Dec 30, 2024 10:45 AM
                </Typography>
              </Box>
            </Stack>
            <Button variant="contained" color="inherit" startIcon={<Download size={16} />}>
              Download Report
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Employees Processed", value: "247", icon: CheckCircle, chip: "Approved", color: "success.main" },
          { label: "Total Disbursement", value: "$942K", icon: DollarSign, chip: "Final", color: "info.main" },
          { label: "Processing Time", value: "2.3h", icon: Clock, chip: "Avg", color: "warning.main" },
          { label: "Alerts", value: "0", icon: Bell, chip: "Clear", color: "secondary.main" },
        ].map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: stat.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <stat.icon size={18} color="#fff" />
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
                    <Typography fontWeight={700}>{line.amount}</Typography>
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
                Next Actions
              </Typography>
              <Stack spacing={1}>
                <Button variant="outlined" startIcon={<Calendar size={16} />}>
                  Schedule Payroll Audit
                </Button>
                <Button variant="outlined" startIcon={<BarChart3 size={16} />}>
                  View Analytics
                </Button>
                <Button variant="outlined" startIcon={<Bell size={16} />}>
                  Notify Teams
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
