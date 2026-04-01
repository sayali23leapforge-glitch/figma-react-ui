import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  TextField,
  MenuItem,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Checkbox,
  Avatar,
  Chip,
  IconButton,
  Link,
} from "@mui/material";
import {
  Users,
  Clock,
  AlertTriangle,
  Smartphone,
  Search,
  Settings as SettingsIcon,
  Eye,
  XCircle,
  Download,
} from "lucide-react";

interface Session {
  id: string;
  user: {
    name: string;
    email: string;
    avatar: string;
  };
  device: {
    name: string;
    type: "Desktop" | "Mobile";
    os: string;
  };
  location: {
    city: string;
    country: string;
    ip: string;
  };
  started: string;
  duration: string;
  status: "Active" | "Suspicious";
}

export function ViewSessionsMain() {
  const [showAlert, setShowAlert] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sessionFilter, setSessionFilter] = useState("All Sessions");
  const [deviceFilter, setDeviceFilter] = useState("All Devices");

  const sessions: Session[] = [
    {
      id: "1",
      user: {
        name: "Sarah Johnson",
        email: "sarah.johnson@company.com",
        avatar: "https://i.pravatar.cc/150?img=1",
      },
      device: {
        name: "Chrome 120",
        type: "Desktop",
        os: "Windows 11",
      },
      location: {
        city: "New York",
        country: "US",
        ip: "192.168.1.45",
      },
      started: "2 hours ago",
      duration: "2h 15m",
      status: "Active",
    },
    {
      id: "2",
      user: {
        name: "Michael Chen",
        email: "m.chen@company.com",
        avatar: "https://i.pravatar.cc/150?img=12",
      },
      device: {
        name: "Safari",
        type: "Mobile",
        os: "iOS 17.2",
      },
      location: {
        city: "San Francisco",
        country: "US",
        ip: "10.0.1.23",
      },
      started: "45 minutes ago",
      duration: "45m",
      status: "Active",
    },
    {
      id: "3",
      user: {
        name: "Emma Davis",
        email: "emma.d@company.com",
        avatar: "https://i.pravatar.cc/150?img=5",
      },
      device: {
        name: "Firefox 121",
        type: "Desktop",
        os: "macOS 14",
      },
      location: {
        city: "London",
        country: "UK",
        ip: "172.16.0.89",
      },
      started: "3 hours ago",
      duration: "3h 22m",
      status: "Active",
    },
    {
      id: "4",
      user: {
        name: "James Wilson",
        email: "j.wilson@company.com",
        avatar: "https://i.pravatar.cc/150?img=13",
      },
      device: {
        name: "Chrome",
        type: "Mobile",
        os: "Android 14",
      },
      location: {
        city: "Toronto",
        country: "CA",
        ip: "198.51.100.42",
      },
      started: "1 hour ago",
      duration: "1h 08m",
      status: "Active",
    },
    {
      id: "5",
      user: {
        name: "Lisa Anderson",
        email: "l.anderson@company.com",
        avatar: "https://i.pravatar.cc/150?img=9",
      },
      device: {
        name: "Edge 120",
        type: "Desktop",
        os: "Windows 11",
      },
      location: {
        city: "Sydney",
        country: "AU",
        ip: "203.0.113.15",
      },
      started: "5 hours ago",
      duration: "5h 34m",
      status: "Active",
    },
  ];

  const stats = [
    {
      label: "Active Sessions",
      value: "1,246",
      badge: "Live",
      badgeColor: "success",
      icon: Users,
      color: "success.main",
    },
    {
      label: "Avg. Duration",
      value: "4.2h",
      badge: "24h",
      badgeColor: "primary",
      icon: Clock,
      color: "primary.main",
    },
    {
      label: "Suspicious Sessions",
      value: "22",
      badge: "Alert",
      badgeColor: "error",
      icon: AlertTriangle,
      color: "error.main",
    },
    {
      label: "Mobile Sessions",
      value: "67%",
      badge: "Mobile",
      badgeColor: "secondary",
      icon: Smartphone,
      color: "secondary.main",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" sx={{ px: { xs: 3, md: 8 }, py: 3 }}>
          <Box>
            <Typography variant="h5" fontWeight={700} color="text.primary">
              View Sessions
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Typography variant="body2">/</Typography>
              <Link component={RouterLink} to="/karnovate/security-policies-overview" underline="hover" color="inherit">
                Security
              </Link>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2" color="text.primary">
                Sessions
              </Typography>
            </Stack>
          </Box>
          <Button variant="contained" color="error" startIcon={<XCircle size={16} />}>
            Revoke Session
          </Button>
        </Stack>
      </Box>

      <Box sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} sx={{ p: 3, flex: 1 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2,
                      bgcolor: "grey.100",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: stat.color,
                    }}
                  >
                    <Icon size={20} />
                  </Box>
                  <Chip label={stat.badge} size="small" color={stat.badgeColor as any} />
                </Stack>
                <Typography variant="h5" fontWeight={700} color="text.primary">
                  {stat.value}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {stat.label}
                </Typography>
              </Card>
            );
          })}
        </Stack>

        {showAlert && (
          <Card sx={{ p: 3, mb: 3, bgcolor: "error.light", borderColor: "error.main" }}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
              <Stack direction="row" spacing={2} alignItems="center">
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    bgcolor: "error.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "common.white",
                  }}
                >
                  <AlertTriangle size={18} />
                </Box>
                <Box>
                  <Typography variant="subtitle1" fontWeight={700} color="error.dark">
                    Session Revoked Successfully
                  </Typography>
                  <Typography variant="body2" color="error.dark">
                    User "Unknown User" session from Russia has been terminated and access revoked.
                  </Typography>
                </Box>
              </Stack>
              <IconButton onClick={() => setShowAlert(false)}>
                <XCircle size={18} />
              </IconButton>
            </Stack>
          </Card>
        )}

        <Card sx={{ p: 3, mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "stretch", md: "center" }}>
            <TextField
              fullWidth
              placeholder="Search sessions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <Box sx={{ mr: 1.5, display: "flex", alignItems: "center" }}>
                    <Search size={18} />
                  </Box>
                ),
              }}
            />
            <TextField select value={sessionFilter} onChange={(e) => setSessionFilter(e.target.value)} sx={{ minWidth: 160 }}>
              {["All Sessions", "Active", "Suspicious"].map((option) => (
                <MenuItem key={option} value={option}>{option}</MenuItem>
              ))}
            </TextField>
            <TextField select value={deviceFilter} onChange={(e) => setDeviceFilter(e.target.value)} sx={{ minWidth: 160 }}>
              {["All Devices", "Desktop", "Mobile"].map((option) => (
                <MenuItem key={option} value={option}>{option}</MenuItem>
              ))}
            </TextField>
            <Button variant="outlined" startIcon={<SettingsIcon size={16} />}>
              Settings
            </Button>
          </Stack>
        </Card>

        <Card sx={{ overflow: "hidden" }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              Active Sessions
            </Typography>
            <Stack direction="row" spacing={1}>
              <IconButton size="small">
                <Download size={18} />
              </IconButton>
              <IconButton size="small">
                <SettingsIcon size={18} />
              </IconButton>
            </Stack>
          </Stack>

          <Box sx={{ overflowX: "auto" }}>
            <Table>
              <TableHead sx={{ bgcolor: "grey.50" }}>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox />
                  </TableCell>
                  <TableCell>User</TableCell>
                  <TableCell>Device</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Started</TableCell>
                  <TableCell>Duration</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sessions.map((session) => (
                  <TableRow key={session.id} hover>
                    <TableCell padding="checkbox">
                      <Checkbox />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={session.user.avatar} />
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                            {session.user.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {session.user.email}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" color="text.primary">
                        {session.device.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {session.device.type} | {session.device.os}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" color="text.primary">
                        {session.location.city}, {session.location.country}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {session.location.ip}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {session.started}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" color="text.primary">
                        {session.duration}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={session.status} size="small" color={session.status === "Active" ? "success" : "error"} />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton size="small">
                          <Eye size={16} />
                        </IconButton>
                        <IconButton size="small" color="error">
                          <XCircle size={16} />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between" sx={{ px: 3, py: 2.5, borderTop: "1px solid", borderColor: "divider" }}>
            <Typography variant="body2" color="text.secondary">
              Showing 1-5 of 1,246 sessions
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" size="small">Prev</Button>
              <Button variant="contained" size="small">1</Button>
              <Button variant="outlined" size="small">2</Button>
              <Button variant="outlined" size="small">3</Button>
              <Button variant="outlined" size="small">25</Button>
              <Button variant="outlined" size="small">Next</Button>
            </Stack>
          </Stack>
        </Card>
      </Box>
    </Box>
  );
}
