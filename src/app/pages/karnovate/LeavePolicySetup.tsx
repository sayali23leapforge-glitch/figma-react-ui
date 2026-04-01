import { Settings, Calendar, Download, Copy, History, Edit2, Trash2 } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  IconButton,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

export function LeavePolicySetup() {
  const leaveTypes = [
    {
      name: "Annual Leave",
      status: "Active",
      annualAllocation: "25 days",
      maxConsecutive: "15 days",
      requiresApproval: "Yes",
    },
    {
      name: "Sick Leave",
      status: "Active",
      annualAllocation: "12 days",
      maxConsecutive: "7 days",
      requiresApproval: "No",
    },
    {
      name: "Maternity",
      status: "Active",
      annualAllocation: "90 days",
      maxConsecutive: "90 days",
      requiresApproval: "Yes",
    },
    {
      name: "Casual Leave",
      status: "Active",
      annualAllocation: "8 days",
      maxConsecutive: "3 days",
      requiresApproval: "Yes",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Leave Policy Setup
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">HRM</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">Leave Management</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Policy Setup
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" startIcon={<Download size={16} />}>
          Save Changes
        </Button>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <Tabs value={0} sx={{ borderBottom: 1, borderColor: "divider", px: 2 }}>
          {["General Policies", "Leave Types", "Approval Rules", "Calendar Settings"].map((label, index) => (
            <Tab key={label} label={label} value={index} />
          ))}
        </Tabs>
        <CardContent>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <History size={16} />
              <Typography variant="body2" color="text.secondary">
                Last updated: 2 hours ago
              </Typography>
            </Stack>
            <Button variant="outlined" startIcon={<Copy size={16} />}>
              Duplicate Policy
            </Button>
          </Stack>

          <Grid container spacing={2}>
            {leaveTypes.map((leaveType) => (
              <Grid item xs={12} md={6} key={leaveType.name}>
                <Card variant="outlined" sx={{ borderRadius: 3 }}>
                  <CardContent>
                    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography fontWeight={700}>{leaveType.name}</Typography>
                      <Chip label={leaveType.status} color="success" size="small" />
                    </Stack>
                    <Stack spacing={1}>
                      <Typography variant="body2" color="text.secondary">
                        Annual Allocation: <strong>{leaveType.annualAllocation}</strong>
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Max Consecutive: <strong>{leaveType.maxConsecutive}</strong>
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Requires Approval: <strong>{leaveType.requiresApproval}</strong>
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                      <Button size="small" variant="outlined" startIcon={<Edit2 size={14} />}>
                        Edit
                      </Button>
                      <IconButton size="small" color="error">
                        <Trash2 size={14} />
                      </IconButton>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}
