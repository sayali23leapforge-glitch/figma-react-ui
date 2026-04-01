import { Box, Stack, Typography, Card } from "@mui/material";
import { Clock, Calendar, CheckCircle, TrendingUp } from "lucide-react";

export function TimeAttendanceFlow() {
  const attendanceStats = [
    {
      icon: Clock,
      label: "Clock In/Out",
      value: "9:00 AM - 6:00 PM",
      color: "primary.main",
    },
    {
      icon: Calendar,
      label: "Monthly Attendance",
      value: "95.5%",
      color: "success.main",
    },
    {
      icon: CheckCircle,
      label: "Present Days",
      value: "21 / 22",
      color: "secondary.main",
    },
    {
      icon: TrendingUp,
      label: "Overtime",
      value: "8.5 hours",
      color: "warning.main",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}>
        <Box sx={{ px: { xs: 3, md: 8 }, py: 3 }}>
          <Typography variant="h5" fontWeight={800} color="text.primary">
            Time & Attendance Flow
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Employee time tracking and attendance management
          </Typography>
        </Box>
      </Box>

      <Box sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} flexWrap="wrap">
          {attendanceStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} sx={{ p: 3, width: { xs: "100%", md: "48%" } }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    bgcolor: stat.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "common.white",
                    mb: 2,
                  }}
                >
                  <Icon size={22} />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
                <Typography variant="h5" fontWeight={700} color="text.primary" sx={{ mt: 0.5 }}>
                  {stat.value}
                </Typography>
              </Card>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}
