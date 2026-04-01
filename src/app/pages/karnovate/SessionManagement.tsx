import { Users, PauseCircle, Globe, Timer, RefreshCw, Ban } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

export function SessionManagement() {
  const activeSessions = [
    { user: "Sarah Johnson", email: "sarah.johnson@acme.com", avatar: "https://i.pravatar.cc/150?img=5", device: "Chrome on MacOS", location: "San Francisco, CA", ip: "192.168.1.100", lastActive: "2 min ago", status: "Active" },
    { user: "Michael Chen", email: "michael.chen@acme.com", avatar: "https://i.pravatar.cc/150?img=7", device: "Safari on iPhone", location: "New York, NY", ip: "203.0.113.45", lastActive: "15 min ago", status: "Active" },
    { user: "Emma Davis", email: "emma.davis@acme.com", avatar: "https://i.pravatar.cc/150?img=9", device: "Firefox on Windows", location: "Austin, TX", ip: "198.51.100.25", lastActive: "1 hour ago", status: "Idle" },
  ];

  const stats = [
    { label: "Active Sessions", value: "127", icon: Users, color: "#16A34A", bg: "#DCFCE7" },
    { label: "Idle Sessions", value: "23", icon: PauseCircle, color: "#D97706", bg: "#FEF3C7" },
    { label: "Total Users Online", value: "150", icon: Globe, color: "#2563EB", bg: "#DBEAFE" },
    { label: "Avg Session Duration", value: "2.4h", icon: Timer, color: "#7C3AED", bg: "#EDE9FE" },
  ];

  return (
    <Box sx={{ p: 3, bgcolor: "#F8FAFC", minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#111827">Session Management</Typography>
          <Typography variant="body2" color="#6B7280" sx={{ mt: 0.5 }}>Home / Security / Sessions</Typography>
        </Box>
        <Button variant="contained" startIcon={<Ban size={16} />} sx={{ bgcolor: "#EF4444", "&:hover": { bgcolor: "#DC2626" } }}>
          Terminate All
        </Button>
      </Stack>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Box sx={{ width: 48, height: 48, bgcolor: stat.bg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                  <Icon size={20} color={stat.color} />
                </Box>
                <Typography variant="h4" fontWeight={800} color="#111827">{stat.value}</Typography>
                <Typography variant="body2" color="#6B7280">{stat.label}</Typography>
              </CardContent>
            </Card>
          );
        })}
      </Stack>

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
        <CardContent sx={{ borderBottom: "1px solid #E5E7EB" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Box>
              <Typography fontWeight={700} color="#111827">Active Sessions</Typography>
              <Typography variant="body2" color="#6B7280">Monitor and manage user sessions</Typography>
            </Box>
            <Stack direction="row" spacing={2}>
              <TextField placeholder="Search sessions..." size="small" />
              <Button variant="outlined" startIcon={<RefreshCw size={16} />}>Refresh</Button>
            </Stack>
          </Stack>
        </CardContent>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#F9FAFB" }}>
              {['User','Device','Location','IP Address','Last Active','Status','Actions'].map((label) => (
                <TableCell key={label} sx={{ fontSize: 12, textTransform: "uppercase", color: "#6B7280", fontWeight: 700 }}>{label}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {activeSessions.map((session) => (
              <TableRow key={session.email} hover>
                <TableCell>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar src={session.avatar} />
                    <Box>
                      <Typography fontWeight={600} color="#111827">{session.user}</Typography>
                      <Typography variant="caption" color="#6B7280">{session.email}</Typography>
                    </Box>
                  </Stack>
                </TableCell>
                <TableCell>{session.device}</TableCell>
                <TableCell>{session.location}</TableCell>
                <TableCell sx={{ fontFamily: "monospace" }}>{session.ip}</TableCell>
                <TableCell>{session.lastActive}</TableCell>
                <TableCell>
                  <Chip label={session.status} size="small" sx={{ bgcolor: session.status === "Active" ? "#DCFCE7" : "#FEF3C7", color: session.status === "Active" ? "#166534" : "#A16207", fontWeight: 600 }} />
                </TableCell>
                <TableCell>
                  <Button variant="text" color="error">Terminate</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </Box>
  );
}
