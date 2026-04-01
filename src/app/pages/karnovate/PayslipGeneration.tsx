import { FileText, Download, Search } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export function PayslipGeneration() {
  const employees = [
    {
      name: "Sarah Johnson",
      empId: "EMP-001",
      avatar: "https://i.pravatar.cc/150?img=5",
      department: "Engineering",
      grossPay: "$8,500",
      netPay: "$6,420",
      status: "Ready",
    },
    {
      name: "Michael Chen",
      empId: "EMP-002",
      avatar: "https://i.pravatar.cc/150?img=7",
      department: "Marketing",
      grossPay: "$6,200",
      netPay: "$4,680",
      status: "Ready",
    },
    {
      name: "David Wilson",
      empId: "EMP-003",
      avatar: "https://i.pravatar.cc/150?img=11",
      department: "Sales",
      grossPay: "$7,100",
      netPay: "$5,360",
      status: "Ready",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Payslip Generation
          </Typography>
          <Typography color="text.secondary">Generate and download employee payslips</Typography>
        </Box>
        <Button variant="outlined" startIcon={<Download size={16} />}>
          Download All
        </Button>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            placeholder="Search employees..."
            InputProps={{
              startAdornment: <Search size={16} />,
            }}
          />
        </CardContent>
      </Card>

      <Stack spacing={2}>
        {employees.map((employee) => (
          <Card key={employee.empId} variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                <Avatar src={employee.avatar} />
                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={700}>{employee.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {employee.department} · {employee.empId}
                  </Typography>
                </Box>
                <Typography fontWeight={700}>{employee.netPay}</Typography>
                <Chip label={employee.status} color="success" size="small" />
                <Button variant="outlined" startIcon={<FileText size={16} />}>
                  Download
                </Button>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
