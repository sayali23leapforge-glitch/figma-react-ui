import { Calendar, Clock, Upload, X, Check, Send, Save, AlertCircle } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export function ApplyLeave() {
  const leaveBalance = [
    { type: "Annual Leave", remaining: 18, total: 25, color: "primary.main" },
    { type: "Sick Leave", remaining: 8, total: 12, color: "error.main" },
    { type: "Casual Leave", remaining: 3, total: 8, color: "success.main" },
  ];

  const recentApplications = [
    { type: "Annual Leave", date: "Dec 10-12, 2024", status: "approved" },
    { type: "Sick Leave", date: "Nov 28, 2024", status: "approved" },
    { type: "Casual Leave", date: "Nov 15, 2024", status: "pending" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Apply Leave
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">HRM</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">Leave Management</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Apply Leave
            </Typography>
          </Stack>
        </Box>
        <Button variant="outlined">Back to Dashboard</Button>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="h6" fontWeight={700}>
                  Leave Application Form
                </Typography>
                <Chip label="Draft" color="info" />
              </Stack>
              <Divider sx={{ mb: 2 }} />
              <Stack spacing={3}>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel>Leave Type *</InputLabel>
                      <Select label="Leave Type *" value="">
                        <MenuItem value="Annual Leave">Annual Leave</MenuItem>
                        <MenuItem value="Sick Leave">Sick Leave</MenuItem>
                        <MenuItem value="Casual Leave">Casual Leave</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField label="Priority Level" value="Normal" fullWidth InputProps={{ readOnly: true }} />
                  </Grid>
                </Grid>

                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField label="Start Date *" type="date" fullWidth InputLabelProps={{ shrink: true }} />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField label="End Date *" type="date" fullWidth InputLabelProps={{ shrink: true }} />
                  </Grid>
                </Grid>

                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField label="Duration" value="3 Days" fullWidth InputProps={{ readOnly: true }} />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField label="Apply To" value="John Smith (Manager)" fullWidth InputProps={{ readOnly: true }} />
                  </Grid>
                </Grid>

                <TextField label="Reason for Leave *" multiline rows={4} fullWidth />
                <TextField label="Additional Notes" multiline rows={3} fullWidth />

                <Card variant="outlined" sx={{ borderRadius: 3 }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Upload size={18} />
                      <Box>
                        <Typography fontWeight={600}>Supporting Documents</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Upload any supporting documents (optional).
                        </Typography>
                      </Box>
                      <Button variant="outlined" sx={{ ml: "auto" }}>
                        Upload
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>

                <Stack direction="row" spacing={2} justifyContent="flex-end">
                  <Button variant="outlined" startIcon={<Save size={16} />}>
                    Save Draft
                  </Button>
                  <Button variant="contained" color="warning" endIcon={<Send size={16} />}>
                    Submit Application
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Leave Balance
                </Typography>
                <Stack spacing={2}>
                  {leaveBalance.map((balance) => (
                    <Box key={balance.type}>
                      <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Typography variant="body2">{balance.type}</Typography>
                        <Typography fontWeight={700} sx={{ color: balance.color }}>
                          {balance.remaining}/{balance.total}
                        </Typography>
                      </Stack>
                      <Divider sx={{ mt: 1 }} />
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Recent Applications
                </Typography>
                <Stack spacing={2}>
                  {recentApplications.map((app) => (
                    <Stack key={app.type} spacing={0.5}>
                      <Typography fontWeight={600}>{app.type}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {app.date}
                      </Typography>
                      <Chip
                        size="small"
                        label={app.status}
                        color={app.status === "approved" ? "success" : "warning"}
                        sx={{ width: "fit-content" }}
                      />
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3, bgcolor: "#fff7ed" }}>
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="flex-start">
                  <AlertCircle size={18} color="#f59e0b" />
                  <Box>
                    <Typography fontWeight={700}>Important</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Leave requests must be submitted at least 2 days in advance unless it is an emergency.
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
