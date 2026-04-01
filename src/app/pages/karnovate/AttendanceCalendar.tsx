import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography,
  Avatar,
} from "@mui/material";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  Calendar as CalendarIcon,
  Clock,
  UserCheck,
  UserX,
} from "lucide-react";
import { Link } from "react-router";

const stats = [
  { label: "Present Today", value: "234", icon: UserCheck, color: "success.light" },
  { label: "Absent Today", value: "8", icon: UserX, color: "error.light" },
  { label: "On Leave", value: "5", icon: CalendarIcon, color: "warning.light" },
  { label: "Avg. Attendance", value: "96%", icon: Clock, color: "info.light" },
];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const calendarDays = [
  ...Array(6).fill(null),
  { date: 1, attendance: 235, absent: 8, leave: 4 },
  { date: 2, attendance: 238, absent: 6, leave: 3 },
  { date: 3, attendance: 240, absent: 5, leave: 2 },
  { date: 4, attendance: 239, absent: 6, leave: 2 },
  { date: 5, attendance: 237, absent: 7, leave: 3 },
  { date: 6, attendance: 236, absent: 8, leave: 3 },
  { date: 7, attendance: 0, absent: 0, leave: 0, isWeekend: true },
  { date: 8, attendance: 0, absent: 0, leave: 0, isWeekend: true },
  { date: 9, attendance: 241, absent: 4, leave: 2 },
  { date: 10, attendance: 239, absent: 6, leave: 2 },
  { date: 11, attendance: 238, absent: 7, leave: 2 },
  { date: 12, attendance: 240, absent: 5, leave: 2 },
  { date: 13, attendance: 237, absent: 7, leave: 3 },
  { date: 14, attendance: 0, absent: 0, leave: 0, isWeekend: true },
  { date: 15, attendance: 0, absent: 0, leave: 0, isWeekend: true },
  { date: 16, attendance: 239, absent: 6, leave: 2 },
  { date: 17, attendance: 241, absent: 4, leave: 2 },
  { date: 18, attendance: 238, absent: 7, leave: 2 },
  { date: 19, attendance: 240, absent: 5, leave: 2 },
  { date: 20, attendance: 236, absent: 8, leave: 3 },
  { date: 21, attendance: 0, absent: 0, leave: 0, isWeekend: true },
  { date: 22, attendance: 0, absent: 0, leave: 0, isWeekend: true },
  { date: 23, attendance: 234, absent: 8, leave: 5, isToday: true },
  { date: 24, attendance: 0, absent: 0, leave: 0 },
  { date: 25, attendance: 0, absent: 0, leave: 0 },
  { date: 26, attendance: 0, absent: 0, leave: 0 },
  { date: 27, attendance: 0, absent: 0, leave: 0 },
  { date: 28, attendance: 0, absent: 0, leave: 0 },
  { date: 29, attendance: 0, absent: 0, leave: 0 },
  { date: 30, attendance: 0, absent: 0, leave: 0 },
  { date: 31, attendance: 0, absent: 0, leave: 0 },
];

const recentActivities = [
  { name: "Sarah Johnson", action: "Marked present", time: "9:00 AM", avatar: "https://i.pravatar.cc/150?img=1", status: "present" },
  { name: "Mark Wilson", action: "Applied for leave", time: "8:45 AM", avatar: "https://i.pravatar.cc/150?img=2", status: "leave" },
  { name: "Emily Davis", action: "Checked in late", time: "10:15 AM", avatar: "https://i.pravatar.cc/150?img=3", status: "late" },
  { name: "David Rodriguez", action: "Marked present", time: "8:55 AM", avatar: "https://i.pravatar.cc/150?img=4", status: "present" },
];

export function AttendanceCalendar() {
  const [currentMonth] = useState("March 2026");

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.50" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ md: "center" }}>
          <Box>
            <Typography variant="h4" fontWeight={700}>
              Attendance Calendar
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }} alignItems="center">
              <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#64748b" }}>
                Home
              </Typography>
              <Typography color="text.secondary">/</Typography>
              <Typography component={Link} to="/karnovate/hrm/attendance" style={{ textDecoration: "none", color: "#64748b" }}>
                Attendance
              </Typography>
              <Typography color="text.secondary">/</Typography>
              <Typography color="text.primary">Calendar</Typography>
            </Stack>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" startIcon={<Download size={16} />}>
              Export
            </Button>
            <Button variant="contained" color="warning" component={Link} to="/karnovate/hrm/attendance/regularization">
              Request Regularization
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ p: 4 }}>
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Grid item xs={12} md={3} key={stat.label}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                      <Typography variant="h4" fontWeight={700}>
                        {stat.value}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        bgcolor: stat.color,
                        borderRadius: 2,
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <Icon size={22} />
                    </Box>
                  </Stack>
                </Paper>
              </Grid>
            );
          })}
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ md: "center" }} sx={{ mb: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <IconButton size="small">
                    <ChevronLeft size={18} />
                  </IconButton>
                  <Typography variant="h6" fontWeight={700}>
                    {currentMonth}
                  </Typography>
                  <IconButton size="small">
                    <ChevronRight size={18} />
                  </IconButton>
                </Stack>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Select size="small" defaultValue="all" sx={{ minWidth: 160 }}>
                    <MenuItem value="all">All Departments</MenuItem>
                    <MenuItem value="engineering">Engineering</MenuItem>
                    <MenuItem value="sales">Sales</MenuItem>
                    <MenuItem value="marketing">Marketing</MenuItem>
                  </Select>
                  <IconButton size="small" sx={{ border: "1px solid", borderColor: "grey.300" }}>
                    <Filter size={16} />
                  </IconButton>
                </Stack>
              </Stack>

              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 1, mb: 1 }}>
                  {weekDays.map((day) => (
                    <Typography key={day} align="center" variant="caption" color="text.secondary" sx={{ py: 1 }}>
                      {day}
                    </Typography>
                  ))}
                </Box>
                <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 1 }}>
                  {calendarDays.map((day, index) => (
                    <Box
                      key={index}
                      sx={{
                        minHeight: 110,
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: day?.isToday ? "warning.main" : day?.isWeekend ? "grey.200" : "grey.300",
                        bgcolor: day ? (day.isWeekend ? "grey.50" : "common.white") : "grey.50",
                        p: 1,
                        boxShadow: day?.isToday ? 2 : 0,
                      }}
                    >
                      {day && (
                        <Box>
                          <Typography variant="caption" fontWeight={600} color={day.isToday ? "warning.main" : "text.primary"}>
                            {day.date}
                            {day.isToday && <Typography component="span" variant="caption" sx={{ ml: 0.5 }}>(Today)</Typography>}
                          </Typography>
                          {!day.isWeekend && day.attendance > 0 && (
                            <Stack spacing={0.5} sx={{ mt: 1 }}>
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                <Box sx={{ width: 8, height: 8, bgcolor: "success.main", borderRadius: "50%" }} />
                                <Typography variant="caption" color="text.secondary">
                                  {day.attendance}
                                </Typography>
                              </Stack>
                              {day.absent > 0 && (
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <Box sx={{ width: 8, height: 8, bgcolor: "error.main", borderRadius: "50%" }} />
                                  <Typography variant="caption" color="text.secondary">
                                    {day.absent}
                                  </Typography>
                                </Stack>
                              )}
                              {day.leave > 0 && (
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                  <Box sx={{ width: 8, height: 8, bgcolor: "warning.main", borderRadius: "50%" }} />
                                  <Typography variant="caption" color="text.secondary">
                                    {day.leave}
                                  </Typography>
                                </Stack>
                              )}
                            </Stack>
                          )}
                        </Box>
                      )}
                    </Box>
                  ))}
                </Box>
              </Box>

              <Stack direction="row" spacing={3} justifyContent="center" sx={{ pt: 2, borderTop: "1px solid", borderColor: "grey.200" }}>
                {[
                  { label: "Present", color: "success.main" },
                  { label: "Absent", color: "error.main" },
                  { label: "On Leave", color: "warning.main" },
                  { label: "Weekend", color: "grey.400" },
                ].map((item) => (
                  <Stack key={item.label} direction="row" spacing={1} alignItems="center">
                    <Box sx={{ width: 10, height: 10, bgcolor: item.color, borderRadius: "50%" }} />
                    <Typography variant="caption" color="text.secondary">
                      {item.label}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Recent Activities
              </Typography>
              <Stack spacing={2}>
                {recentActivities.map((activity) => (
                  <Stack key={activity.name} direction="row" spacing={1.5} alignItems="flex-start" sx={{ pb: 2, borderBottom: "1px solid", borderColor: "grey.100" }}>
                    <Avatar src={activity.avatar} sx={{ width: 40, height: 40 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" fontWeight={600}>
                        {activity.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {activity.action}
                      </Typography>
                      <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mt: 0.5 }}>
                        <Clock size={12} />
                        <Typography variant="caption" color="text.secondary">
                          {activity.time}
                        </Typography>
                      </Stack>
                    </Box>
                    <Chip
                      label={activity.status === "present" ? "Present" : activity.status === "leave" ? "Leave" : "Late"}
                      size="small"
                      color={activity.status === "present" ? "success" : activity.status === "leave" ? "warning" : "secondary"}
                    />
                  </Stack>
                ))}
              </Stack>
              <Button variant="outlined" fullWidth sx={{ mt: 2 }} component={Link} to="/karnovate/hrm/attendance/activity-log">
                View All Activities
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
