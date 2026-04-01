import { useState } from "react";
import { Link } from "react-router";
import {
  Box,
  Button,
  Chip,
  Grid,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { Download, RefreshCw, AlertTriangle, Shield, LogIn, Activity } from "lucide-react";

interface AuditEvent {
  id: string;
  timestamp: string;
  eventType: string;
  user: string;
  ipAddress: string;
  risk: "Critical" | "High" | "Medium" | "Low";
  details: string;
}

const events: AuditEvent[] = [
  {
    id: "1",
    timestamp: "2024-01-15 14:32:45",
    eventType: "Failed Login Attempt",
    user: "unknown@suspicious.com",
    ipAddress: "185.220.101.45",
    risk: "Critical",
    details: "Multiple failed login attempts from Russia",
  },
  {
    id: "2",
    timestamp: "2024-01-15 14:28:12",
    eventType: "User Created",
    user: "admin@company.com",
    ipAddress: "192.168.1.100",
    risk: "Low",
    details: "New user account created: john.doe@company.com",
  },
  {
    id: "3",
    timestamp: "2024-01-15 14:15:33",
    eventType: "Permission Changed",
    user: "admin@company.com",
    ipAddress: "192.168.1.100",
    risk: "High",
    details: "Elevated permissions granted to sarah.johnson@company.com",
  },
  {
    id: "4",
    timestamp: "2024-01-15 13:45:22",
    eventType: "Data Export",
    user: "manager@company.com",
    ipAddress: "10.0.1.23",
    risk: "Medium",
    details: "Exported user database (247 records)",
  },
  {
    id: "5",
    timestamp: "2024-01-15 13:20:11",
    eventType: "Login Success",
    user: "sarah.johnson@company.com",
    ipAddress: "192.168.1.45",
    risk: "Low",
    details: "Successful login from San Francisco, CA",
  },
];

const stats = [
  { label: "Critical Events", value: "27", icon: AlertTriangle, color: "error.light" },
  { label: "Security Events", value: "156", icon: Shield, color: "warning.light" },
  { label: "Login Events", value: "1,247", icon: LogIn, color: "info.light" },
  { label: "Success Rate", value: "98.2%", icon: Activity, color: "success.light" },
];

const riskChip = (risk: AuditEvent["risk"]) => {
  switch (risk) {
    case "Critical":
      return { label: "Critical", color: "error" as const };
    case "High":
      return { label: "High", color: "warning" as const };
    case "Medium":
      return { label: "Medium", color: "info" as const };
    default:
      return { label: "Low", color: "success" as const };
  }
};

export function AuditHistory() {
  const [dateRange, setDateRange] = useState("Last 24 hours");
  const [eventType, setEventType] = useState("All events");
  const [riskLevel, setRiskLevel] = useState("All levels");
  const [userIp, setUserIp] = useState("");

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.50" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ md: "center" }}>
          <Box>
            <Typography variant="h5" fontWeight={700}>
              Audit History
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }} alignItems="center">
              <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#64748b" }}>
                Home
              </Typography>
              <Typography color="text.secondary">/</Typography>
              <Typography component={Link} to="/karnovate/security-policies-overview" style={{ textDecoration: "none", color: "#64748b" }}>
                Security
              </Typography>
              <Typography color="text.secondary">/</Typography>
              <Typography color="text.primary">Audit History</Typography>
            </Stack>
          </Box>
          <Button variant="contained" startIcon={<Download size={16} />}>
            Export Logs
          </Button>
        </Stack>
      </Box>

      <Box sx={{ px: 4, py: 3 }}>
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Filters & Search
          </Typography>
          <Grid container spacing={2} sx={{ mb: 2 }}>
            <Grid item xs={12} md={3}>
              <Typography variant="caption" color="text.secondary">
                Date Range
              </Typography>
              <Select fullWidth value={dateRange} onChange={(e) => setDateRange(e.target.value)} sx={{ mt: 1 }}>
                <MenuItem value="Last 24 hours">Last 24 hours</MenuItem>
                <MenuItem value="Last 7 days">Last 7 days</MenuItem>
                <MenuItem value="Last 30 days">Last 30 days</MenuItem>
                <MenuItem value="Custom range">Custom range</MenuItem>
              </Select>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="caption" color="text.secondary">
                Event Type
              </Typography>
              <Select fullWidth value={eventType} onChange={(e) => setEventType(e.target.value)} sx={{ mt: 1 }}>
                <MenuItem value="All events">All events</MenuItem>
                <MenuItem value="Login Events">Login Events</MenuItem>
                <MenuItem value="User Management">User Management</MenuItem>
                <MenuItem value="Permission Changes">Permission Changes</MenuItem>
                <MenuItem value="Data Access">Data Access</MenuItem>
              </Select>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="caption" color="text.secondary">
                Risk Level
              </Typography>
              <Select fullWidth value={riskLevel} onChange={(e) => setRiskLevel(e.target.value)} sx={{ mt: 1 }}>
                <MenuItem value="All levels">All levels</MenuItem>
                <MenuItem value="Critical">Critical</MenuItem>
                <MenuItem value="High">High</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="Low">Low</MenuItem>
              </Select>
            </Grid>
            <Grid item xs={12} md={3}>
              <Typography variant="caption" color="text.secondary">
                User/IP
              </Typography>
              <TextField
                fullWidth
                placeholder="Search user or IP..."
                value={userIp}
                onChange={(e) => setUserIp(e.target.value)}
                sx={{ mt: 1 }}
              />
            </Grid>
          </Grid>
          <Stack direction="row" spacing={1.5}>
            <Button variant="contained">Apply Filters</Button>
            <Button variant="outlined">Reset</Button>
          </Stack>
        </Paper>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Grid item xs={12} md={3} key={stat.label}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: stat.color }}>
                  <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        bgcolor: "common.white",
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <Icon size={20} />
                    </Box>
                    <Box>
                      <Typography variant="body2">{stat.label}</Typography>
                      <Typography variant="h4" fontWeight={700}>
                        {stat.value}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </Grid>
            );
          })}
        </Grid>

        <Paper variant="outlined" sx={{ borderRadius: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" alignItems={{ md: "center" }} sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.200" }}>
            <Box>
              <Typography variant="h6" fontWeight={700}>
                Recent Audit Events
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Showing 1-20 of 4,827 events
              </Typography>
            </Box>
            <Button variant="text" startIcon={<RefreshCw size={16} />}>
              Refresh
            </Button>
          </Stack>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "grey.50" }}>
                  {["Timestamp", "Event Type", "User", "IP Address", "Risk", "Details", "Actions"].map((label) => (
                    <TableCell key={label} sx={{ textTransform: "uppercase", fontSize: 12, color: "text.secondary" }}>
                      {label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {events.map((event) => {
                  const risk = riskChip(event.risk);
                  return (
                    <TableRow key={event.id} hover>
                      <TableCell>{event.timestamp}</TableCell>
                      <TableCell>{event.eventType}</TableCell>
                      <TableCell>{event.user}</TableCell>
                      <TableCell sx={{ fontFamily: "monospace" }}>{event.ipAddress}</TableCell>
                      <TableCell>
                        <Chip label={risk.label} size="small" color={risk.color} />
                      </TableCell>
                      <TableCell sx={{ maxWidth: 240 }}>
                        <Typography variant="body2" noWrap>
                          {event.details}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Button size="small" variant="text">
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ p: 3, borderTop: "1px solid", borderColor: "grey.200" }}>
            <Typography variant="body2" color="text.secondary">
              Showing <strong>1-5</strong> of <strong>4,827</strong> events
            </Typography>
            <Stack direction="row" spacing={1}>
              {["<", "1", "2", "3", "...", "250", ">"].map((label) => (
                <Button key={label} size="small" variant={label === "1" ? "contained" : "outlined"}>
                  {label}
                </Button>
              ))}
            </Stack>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}
