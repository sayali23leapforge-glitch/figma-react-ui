import { Plus, Edit2, Trash2, Copy, Eye } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  IconButton,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

export function LeaveTypesManagement() {
  const leaveTypes = [
    {
      name: "Annual Leave",
      description: "Vacation days",
      icon: "✈️",
      status: "Active",
      annualAllocation: "25 days",
      maxConsecutive: "15 days",
      noticeRequired: "7 days",
      requiresApproval: "Yes",
      usageRate: 78,
    },
    {
      name: "Sick Leave",
      description: "Medical leave",
      icon: "🏥",
      status: "Active",
      annualAllocation: "12 days",
      maxConsecutive: "7 days",
      noticeRequired: "Same day",
      requiresApproval: "No",
      usageRate: 45,
    },
    {
      name: "Maternity Leave",
      description: "Parental leave for new mothers",
      icon: "👶",
      status: "Active",
      annualAllocation: "90 days",
      maxConsecutive: "90 days",
      noticeRequired: "30 days",
      requiresApproval: "Yes",
      usageRate: 12,
    },
    {
      name: "Casual Leave",
      description: "Personal time off",
      icon: "☕",
      status: "Active",
      annualAllocation: "8 days",
      maxConsecutive: "3 days",
      noticeRequired: "2 days",
      requiresApproval: "Yes",
      usageRate: 92,
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Leave Types Management
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">HRM</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">Leave Management</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Leave Types
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="primary" startIcon={<Plus size={16} />}>
          Add Leave Type
        </Button>
      </Stack>

      <Grid container spacing={2}>
        {leaveTypes.map((leaveType) => (
          <Grid item xs={12} md={6} key={leaveType.name}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack spacing={2}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ fontSize: 22 }}>{leaveType.icon}</Box>
                      <Box>
                        <Typography fontWeight={700}>{leaveType.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {leaveType.description}
                        </Typography>
                      </Box>
                    </Stack>
                    <Chip label={leaveType.status} color="success" size="small" />
                  </Stack>

                  <Grid container spacing={2}>
                    {[
                      ["Annual Allocation", leaveType.annualAllocation],
                      ["Max Consecutive", leaveType.maxConsecutive],
                      ["Notice Required", leaveType.noticeRequired],
                      ["Requires Approval", leaveType.requiresApproval],
                    ].map(([label, value]) => (
                      <Grid item xs={6} key={label}>
                        <Typography variant="caption" color="text.secondary">
                          {label}
                        </Typography>
                        <Typography fontWeight={600}>{value}</Typography>
                      </Grid>
                    ))}
                  </Grid>

                  <Box>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Typography variant="body2">Usage Rate</Typography>
                      <Typography variant="body2" fontWeight={700}>
                        {leaveType.usageRate}%
                      </Typography>
                    </Stack>
                    <LinearProgress variant="determinate" value={leaveType.usageRate} sx={{ mt: 1 }} />
                  </Box>

                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    <Button size="small" variant="outlined" startIcon={<Eye size={14} />}>
                      View
                    </Button>
                    <Button size="small" variant="outlined" startIcon={<Edit2 size={14} />}>
                      Edit
                    </Button>
                    <IconButton size="small" color="error">
                      <Trash2 size={14} />
                    </IconButton>
                    <IconButton size="small">
                      <Copy size={14} />
                    </IconButton>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
