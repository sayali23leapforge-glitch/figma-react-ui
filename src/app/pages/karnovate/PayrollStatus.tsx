import { DollarSign, Users, Clock, Calendar, Download, CheckCircle, AlertCircle } from "lucide-react";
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

export function PayrollStatus() {
  const departmentStatus = [
    {
      department: "Engineering",
      icon: "💻",
      employees: 78,
      amount: "$312,450",
      status: "Completed",
      lastProcessed: "Dec 15, 2024",
    },
    {
      department: "Sales",
      icon: "📊",
      employees: 45,
      amount: "$189,230",
      status: "Completed",
      lastProcessed: "Dec 15, 2024",
    },
    {
      department: "Marketing",
      icon: "📈",
      employees: 32,
      amount: "$124,880",
      status: "Pending",
      lastProcessed: "-",
    },
    {
      department: "Product",
      icon: "🎨",
      employees: 28,
      amount: "$118,340",
      status: "Processing",
      lastProcessed: "Dec 15, 2024",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Payroll Status
          </Typography>
          <Typography color="text.secondary">Department-level processing status</Typography>
        </Box>
        <Button variant="outlined" startIcon={<Download size={16} />}>
          Export
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Total Payroll", value: "$2.4M", icon: DollarSign, color: "info.main" },
          { label: "Employees", value: "247", icon: Users, color: "success.main" },
          { label: "Processing", value: "2 Dept", icon: Clock, color: "warning.main" },
          { label: "Completed", value: "2 Dept", icon: CheckCircle, color: "secondary.main" },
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

      <Grid container spacing={2}>
        {departmentStatus.map((dept) => (
          <Grid item xs={12} md={6} key={dept.department}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ fontSize: 22 }}>{dept.icon}</Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography fontWeight={700}>{dept.department}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {dept.employees} employees · {dept.amount}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Last processed: {dept.lastProcessed}
                    </Typography>
                  </Box>
                  <Chip
                    label={dept.status}
                    color={dept.status === "Completed" ? "success" : dept.status === "Processing" ? "warning" : "info"}
                  />
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
