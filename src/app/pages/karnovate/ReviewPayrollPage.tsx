import { Users, DollarSign, Download, Filter } from "lucide-react";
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

export function ReviewPayrollPage() {
  const checklist = [
    { label: "Employee Data", status: "verified", desc: "247 employees verified" },
    { label: "Attendance Records", status: "verified", desc: "All records validated" },
    { label: "Overtime Calculations", status: "verified", desc: "45 employees with OT" },
    { label: "Tax Calculations", status: "warning", desc: "3 discrepancies found" },
    { label: "Benefits Deductions", status: "verified", desc: "All deductions applied" },
    { label: "Compliance Check", status: "verified", desc: "All regulations met" },
  ];

  const employees = [
    { name: "Sarah Johnson", role: "Software Engineer", grossPay: "$10,500", ot: "+$1,005 OT", deductions: "$2,000", netPay: "$8,500", status: "Verified", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "James Anderson", role: "Product Manager", grossPay: "$11,800", ot: "+$300 OT", deductions: "$2,800", netPay: "$9,200", status: "Review", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "David Martinez", role: "Marketing Lead", grossPay: "$9,900", ot: "+$500 bonus", deductions: "$1,700", netPay: "$7,800", status: "Verified", avatar: "https://i.pravatar.cc/150?img=11" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Review Payroll
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 0.5 }}>
            <Typography variant="body2" color="primary.main">
              Home
            </Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="primary.main">
              Payroll
            </Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Review
            </Typography>
          </Stack>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined">Reject Draft</Button>
          <Button variant="contained" color="primary">
            Approve Payroll
          </Button>
        </Stack>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3, bgcolor: "#eff6ff" }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ fontSize: 22 }}>✓</Box>
            <Box>
              <Typography fontWeight={700}>Draft ready for approval</Typography>
              <Typography variant="body2" color="text.secondary">
                Review and verify payroll details before final approval.
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Employee Payroll
              </Typography>
              <Stack spacing={2}>
                {employees.map((employee) => (
                  <Card key={employee.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={employee.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{employee.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {employee.role}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Gross: {employee.grossPay} · Deductions: {employee.deductions} · OT: {employee.ot}
                          </Typography>
                        </Box>
                        <Typography fontWeight={700}>{employee.netPay}</Typography>
                        <Chip label={employee.status} color={employee.status === "Verified" ? "success" : "warning"} />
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
                Checklist
              </Typography>
              <Stack spacing={1}>
                {checklist.map((item) => (
                  <Stack key={item.label} direction="row" justifyContent="space-between">
                    <Box>
                      <Typography fontWeight={600}>{item.label}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {item.desc}
                      </Typography>
                    </Box>
                    <Chip
                      label={item.status}
                      color={item.status === "verified" ? "success" : "warning"}
                      size="small"
                    />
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
