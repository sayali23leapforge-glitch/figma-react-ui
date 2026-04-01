import { useState } from "react";
import { AlertCircle, Download, X, FileText, Shield, User, Clock } from "lucide-react";
import {
  Box,
  Button,
  Chip,
  Drawer,
  Grid,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Link } from "react-router";

export function AuditLogsWithDetails() {
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  const filterSummary = {
    user: "sarah.johnson@company.com",
    event: "Authentication Failed",
    ipRange: "192.168.1.100",
    timeRange: "Last 24 hours",
  };

  const stats = [
    { icon: FileText, label: "Total Events", value: "127", color: "primary.light" },
    { icon: X, label: "Failed Attempts", value: "5", color: "error.light" },
    { icon: Shield, label: "Unique IPs", value: "3", color: "secondary.light" },
    { icon: Clock, label: "Time Span", value: "2m", color: "warning.light" },
  ];

  const events = [
    {
      id: 1,
      type: "Authentication Failed",
      description: "Login attempt failed due to incorrect password",
      user: "sarah.johnson@company.com",
      userId: "USR-8472",
      role: "Administrator",
      ipAddress: "192.168.1.100",
      location: "Unknown",
      userAgent: "Chrome 129.0",
      device: "Windows 11",
      timestamp: "2 minutes ago",
      timestampFull: "2024-01-15 14:23:45 UTC",
      status: "FAILED",
      statusColor: "error",
      failureReason: "Invalid credentials provided. Password does not match user's data.",
      sessionId: "sess_6f4a3b2c1d",
      attemptNumber: 3,
    },
    {
      id: 2,
      type: "Authentication Failed",
      description: "Login attempt failed due to incorrect password",
      user: "sarah.johnson@company.com",
      userId: "USR-8472",
      role: "Administrator",
      ipAddress: "192.168.1.100",
      location: "Unknown",
      userAgent: "Chrome 129.0",
      device: "Windows 11",
      timestamp: "3 minutes ago",
      timestampFull: "2024-01-15 14:22:30 UTC",
      status: "FAILED",
      statusColor: "error",
      failureReason: "Invalid credentials provided. Password does not match user's data.",
      sessionId: "sess_5e3b2c1a9f",
      attemptNumber: 2,
    },
    {
      id: 3,
      type: "Authentication Failed",
      description: "Login attempt failed due to incorrect password",
      user: "sarah.johnson@company.com",
      userId: "USR-8472",
      role: "Administrator",
      ipAddress: "192.168.1.100",
      location: "Unknown",
      userAgent: "Chrome 129.0",
      device: "Windows 11",
      timestamp: "3 minutes ago",
      timestampFull: "2024-01-15 14:21:15 UTC",
      status: "FAILED",
      statusColor: "error",
      failureReason: "Invalid credentials provided. Password does not match user's data.",
      sessionId: "sess_4d2a1b0c8e",
      attemptNumber: 1,
    },
    {
      id: 4,
      type: "Authentication Failed",
      description: "Login attempt failed due to incorrect password",
      user: "sarah.johnson@company.com",
      userId: "USR-8472",
      role: "Administrator",
      ipAddress: "192.168.1.100",
      location: "Unknown",
      userAgent: "Chrome 129.0",
      device: "Windows 11",
      timestamp: "4 minutes ago",
      timestampFull: "2024-01-15 14:20:00 UTC",
      status: "FAILED",
      statusColor: "error",
      failureReason: "Invalid credentials provided. Password does not match user's data.",
      sessionId: "sess_3c1a0b9d7f",
      attemptNumber: 4,
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.50" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ md: "center" }}>
          <Box>
            <Typography variant="h4" fontWeight={700}>
              Audit Logs
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }} alignItems="center">
              <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#64748b" }}>
                Home
              </Typography>
              <Typography color="text.secondary">/</Typography>
              <Typography component={Link} to="/karnovate/iam" style={{ textDecoration: "none", color: "#64748b" }}>
                IAM
              </Typography>
              <Typography color="text.secondary">/</Typography>
              <Typography color="text.primary">Audit Logs</Typography>
            </Stack>
          </Box>
          <Button variant="contained" color="warning" startIcon={<Download size={16} />}>
            Export Logs
          </Button>
        </Stack>
      </Box>

      <Box sx={{ p: 4 }}>
        <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, mb: 3, bgcolor: "error.light" }}>
          <Stack direction="row" spacing={2}>
            <Box
              sx={{
                width: 40,
                height: 40,
                bgcolor: "error.main",
                color: "common.white",
                borderRadius: 2,
                display: "grid",
                placeItems: "center",
              }}
            >
              <AlertCircle size={18} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={700}>Filtered by Alert - CRITICAL</Typography>
              <Typography variant="body2" sx={{ mt: 0.5 }}>
                Showing audit logs related to: <strong>Multiple Failed Login Attempts</strong> - sarah.johnson@company.com
              </Typography>
              <Button component={Link} to="/karnovate/audit-logs" variant="text" sx={{ mt: 1 }}>
                ← Back to All Logs
              </Button>
            </Box>
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, mb: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Typography fontWeight={700}>Active Filters</Typography>
            <Button variant="text">Clear All</Button>
          </Stack>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Chip label={`User: ${filterSummary.user}`} color="info" onDelete={() => {}} />
            <Chip label={`Event: ${filterSummary.event}`} color="secondary" onDelete={() => {}} />
            <Chip label={`IP: ${filterSummary.ipRange}`} color="success" onDelete={() => {}} />
            <Chip label={`Time: ${filterSummary.timeRange}`} color="warning" onDelete={() => {}} />
            <Button variant="outlined" size="small">
              + Add Filter
            </Button>
          </Stack>
        </Paper>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Grid item xs={12} md={3} key={stat.label}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        bgcolor: stat.color,
                        borderRadius: 2,
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <Icon size={18} />
                    </Box>
                    <Box>
                      <Typography variant="h5" fontWeight={700}>
                        {stat.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </Grid>
            );
          })}
        </Grid>

        <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography fontWeight={600}>Export Options</Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" size="small">
                CSV
              </Button>
              <Button variant="outlined" size="small">
                JSON
              </Button>
              <Button variant="outlined" size="small">
                PDF
              </Button>
            </Stack>
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ borderRadius: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ px: 3, py: 2, borderBottom: "1px solid", borderColor: "grey.200" }}>
            <FileText size={18} />
            <Typography variant="h6" fontWeight={700}>
              Event Timeline
            </Typography>
            <Button variant="text" sx={{ ml: "auto" }}>
              Settings
            </Button>
          </Stack>

          <Box>
            {events.map((event) => (
              <Box
                key={event.id}
                sx={{
                  p: 3,
                  borderBottom: "1px solid",
                  borderColor: "grey.200",
                  cursor: "pointer",
                  "&:hover": { bgcolor: "grey.50" },
                }}
                onClick={() => setSelectedEvent(event)}
              >
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      bgcolor: "error.light",
                      borderRadius: 2,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <AlertCircle size={18} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography fontWeight={600}>{event.type}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {event.description}
                        </Typography>
                      </Box>
                      <Chip label={event.status} size="small" color={event.statusColor as any} />
                    </Stack>
                    <Grid container spacing={2} sx={{ mt: 1.5 }}>
                      {[
                        { label: "User", value: event.user },
                        { label: "IP Address", value: event.ipAddress },
                        { label: "Location", value: event.location },
                        { label: "Timestamp", value: event.timestamp },
                      ].map((row) => (
                        <Grid item xs={12} md={3} key={row.label}>
                          <Typography variant="caption" color="text.secondary">
                            {row.label}
                          </Typography>
                          <Typography variant="body2" fontWeight={600}>
                            {row.value}
                          </Typography>
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                </Stack>
              </Box>
            ))}
          </Box>
        </Paper>
      </Box>

      <Drawer anchor="right" open={!!selectedEvent} onClose={() => setSelectedEvent(null)}>
        {selectedEvent && (
          <Box sx={{ width: 460, p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  bgcolor: "error.light",
                  borderRadius: 2,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <AlertCircle size={20} />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  Event Details
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {selectedEvent.type}
                </Typography>
                <Chip label={selectedEvent.status} size="small" color={selectedEvent.statusColor as any} sx={{ mt: 1 }} />
              </Box>
            </Stack>

            <Stack spacing={2.5}>
              <Paper variant="outlined" sx={{ p: 2 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <User size={16} />
                  <Typography fontWeight={600}>User Information</Typography>
                </Stack>
                <Stack spacing={1}>
                  {[
                    { label: "Email", value: selectedEvent.user },
                    { label: "User ID", value: selectedEvent.userId },
                    { label: "Role", value: selectedEvent.role },
                  ].map((row) => (
                    <Stack key={row.label} direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        {row.label}
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {row.value}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 2 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <Shield size={16} />
                  <Typography fontWeight={600}>Session Details</Typography>
                </Stack>
                <Stack spacing={1}>
                  {[
                    { label: "IP Address", value: selectedEvent.ipAddress },
                    { label: "Location", value: selectedEvent.location },
                    { label: "User Agent", value: selectedEvent.userAgent },
                    { label: "Device", value: selectedEvent.device },
                  ].map((row) => (
                    <Stack key={row.label} direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        {row.label}
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {row.value}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 2 }}>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <Clock size={16} />
                  <Typography fontWeight={600}>Timestamp</Typography>
                </Stack>
                <Stack spacing={1}>
                  {[
                    { label: "Occurred", value: selectedEvent.timestampFull },
                    { label: "Exact Time", value: selectedEvent.timestamp },
                  ].map((row) => (
                    <Stack key={row.label} direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        {row.label}
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {row.value}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 2, bgcolor: "error.light" }}>
                <Typography fontWeight={600} sx={{ mb: 1 }}>
                  Failure Reason
                </Typography>
                <Typography variant="body2">{selectedEvent.failureReason}</Typography>
              </Paper>

              <Stack spacing={1.5}>
                <Button variant="contained" color="warning">
                  View User Profile
                </Button>
                <Button variant="outlined">Report Issue</Button>
              </Stack>
            </Stack>
          </Box>
        )}
      </Drawer>
    </Box>
  );
}
