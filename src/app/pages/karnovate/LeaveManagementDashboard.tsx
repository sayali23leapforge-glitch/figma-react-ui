import { Calendar, Users, CheckCircle, Clock, Download } from "lucide-react";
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

export function LeaveManagementDashboard() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Leave Management
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">Leave Management</Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="primary" startIcon={<Download size={16} />}>
          Export Report
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Leave Requests", value: "45", icon: Calendar, chip: "This month", color: "info.main" },
          { label: "Approved", value: "38", icon: CheckCircle, chip: "+15%", color: "success.main" },
          { label: "Awaiting Approval", value: "12", icon: Clock, chip: "Pending", color: "warning.main" },
          { label: "Employees Currently", value: "28", icon: Users, chip: "On leave", color: "secondary.main" },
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
                Leave Calendar - December 2024
              </Typography>
              <Grid container spacing={1} sx={{ mb: 2 }}>
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <Grid item xs={1.71} key={day}>
                    <Typography variant="body2" color="text.secondary" align="center">
                      {day}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
              <Grid container spacing={1}>
                {Array.from({ length: 31 }, (_, index) => (
                  <Grid item xs={1.71} key={index}>
                    <Card variant="outlined" sx={{ borderRadius: 2, textAlign: "center", p: 1 }}>
                      <Typography variant="body2">{index + 1}</Typography>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Employees on Leave
              </Typography>
              <Stack spacing={2}>
                {[
                  { name: "Sarah Johnson", role: "Marketing", avatar: "https://i.pravatar.cc/150?img=5" },
                  { name: "David Lee", role: "Engineering", avatar: "https://i.pravatar.cc/150?img=7" },
                  { name: "Emma Wilson", role: "Design", avatar: "https://i.pravatar.cc/150?img=9" },
                ].map((employee) => (
                  <Stack key={employee.name} direction="row" spacing={2} alignItems="center">
                    <Avatar src={employee.avatar} />
                    <Box>
                      <Typography fontWeight={600}>{employee.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {employee.role}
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
