import {
  Box,
  Button,
  Chip,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { AlertTriangle, FileText, Globe, Search, ShieldX, Eye } from "lucide-react";

const events = [
  { user: "sarah.johnson@company.com", ip: "192.168.1.100", location: "Unknown", timestamp: "2024-01-15 14:32:15" },
  { user: "sarah.johnson@company.com", ip: "192.168.1.100", location: "Unknown", timestamp: "2024-01-15 14:31:42" },
  { user: "sarah.johnson@company.com", ip: "192.168.1.100", location: "Unknown", timestamp: "2024-01-15 14:30:08" },
  { user: "sarah.johnson@company.com", ip: "192.168.1.100", location: "Unknown", timestamp: "2024-01-15 14:28:53" },
  { user: "sarah.johnson@company.com", ip: "192.168.1.100", location: "Unknown", timestamp: "2024-01-15 14:27:19" },
];

export function AuditLogsFiltered() {
  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Audit Logs
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1 }} alignItems="center">
            {["Home", "IAM", "Audit Logs"].map((crumb, index) => (
              <Stack key={crumb} direction="row" spacing={1} alignItems="center">
                <Typography color={index === 2 ? "text.primary" : "primary.main"} variant="body2">
                  {crumb}
                </Typography>
                {index < 2 && <Typography color="text.secondary">/</Typography>}
              </Stack>
            ))}
          </Stack>
        </Box>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} md={9}>
          <Stack spacing={3}>
            <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: "error.light" }}>
              <Stack direction="row" spacing={2}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: "error.main",
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                    color: "common.white",
                  }}
                >
                  <AlertTriangle size={20} />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography fontWeight={700}>Filtered by Alert</Typography>
                    <Chip label="CRITICAL" size="small" color="error" />
                  </Stack>
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Showing audit logs related to: <strong>Multiple Failed Login Attempts</strong> - sarah.johnson@company.com
                  </Typography>
                  <Button variant="text" sx={{ mt: 1 }}>
                    ← Back to All Logs
                  </Button>
                </Box>
              </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
              <Typography fontWeight={700} sx={{ mb: 2 }}>
                Active Filters
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap">
                {[
                  { label: "User: sarah.johnson@company.com", color: "info" },
                  { label: "Event: Authentication Failed", color: "secondary" },
                  { label: "IP: 192.168.1.100", color: "success" },
                  { label: "Time: Last 24 hours", color: "warning" },
                ].map((filter) => (
                  <Chip key={filter.label} label={filter.label} color={filter.color as any} onDelete={() => {}} />
                ))}
              </Stack>
            </Paper>

            <Grid container spacing={2}>
              {[
                { label: "Total Events", value: "127", icon: FileText, color: "primary.light" },
                { label: "Failed Attempts", value: "5", icon: ShieldX, color: "error.light" },
                { label: "Unique IPs", value: "3", icon: Globe, color: "secondary.light" },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <Grid item xs={12} md={4} key={stat.label}>
                    <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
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

            <Paper variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    bgcolor: "grey.100",
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Download size={18} />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography fontWeight={700}>Export Options</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Download filtered logs in your preferred format
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1}>
                  <Button variant="outlined" size="small">
                    CSV
                  </Button>
                  <Button variant="outlined" size="small">
                    PDF
                  </Button>
                </Stack>
              </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ borderRadius: 3 }}>
              <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.200" }}>
                <Typography fontWeight={700}>Event Timeline</Typography>
              </Box>
              <Box sx={{ p: 3 }}>
                <TextField
                  fullWidth
                  placeholder="Search..."
                  InputProps={{
                    startAdornment: (
                      <Box sx={{ mr: 1 }}>
                        <Search size={16} />
                      </Box>
                    ),
                  }}
                />
                <Stack spacing={2} sx={{ mt: 2 }}>
                  {events.map((event, index) => (
                    <Paper key={index} variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "error.light" }}>
                      <Stack direction="row" spacing={2}>
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            bgcolor: "error.main",
                            color: "common.white",
                            borderRadius: "50%",
                            display: "grid",
                            placeItems: "center",
                          }}
                        >
                          <ShieldX size={18} />
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>Authentication Failed</Typography>
                          <Typography variant="body2" color="text.secondary">
                            Login attempt failed due to incorrect password
                          </Typography>
                          <Grid container spacing={2} sx={{ mt: 1 }}>
                            {[
                              { label: "User", value: event.user },
                              { label: "IP Address", value: event.ip },
                              { label: "Location", value: event.location },
                            ].map((row) => (
                              <Grid item xs={12} md={4} key={row.label}>
                                <Typography variant="caption" color="text.secondary">
                                  {row.label}
                                </Typography>
                                <Typography variant="body2" fontWeight={600}>
                                  {row.value}
                                </Typography>
                              </Grid>
                            ))}
                          </Grid>
                          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                            Timestamp: {event.timestamp}
                          </Typography>
                        </Box>
                      </Stack>
                    </Paper>
                  ))}
                </Stack>
              </Box>
            </Paper>
          </Stack>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Typography fontWeight={700} sx={{ mb: 2 }}>
              Event Details
            </Typography>
            <Box
              sx={{
                width: 48,
                height: 48,
                bgcolor: "error.main",
                color: "common.white",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                mb: 2,
              }}
            >
              <ShieldX size={20} />
            </Box>
            <Typography variant="h6" fontWeight={700}>
              Authentication Failed
            </Typography>
            <Chip label="FAILED" size="small" color="error" sx={{ mt: 1 }} />

            <Stack spacing={2} sx={{ mt: 3 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  USER INFORMATION
                </Typography>
                <Stack spacing={1} sx={{ mt: 1 }}>
                  {[
                    { label: "Email", value: "sarah.johnson@co" },
                    { label: "User ID", value: "USR-12345" },
                    { label: "Role", value: "Account Manager" },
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
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  SESSION DETAILS
                </Typography>
                <Stack spacing={1} sx={{ mt: 1 }}>
                  {[
                    { label: "IP Address", value: "192.168.1.100" },
                    { label: "Location", value: "Unknown" },
                    { label: "User Agent", value: "Chrome 98" },
                    { label: "Device", value: "Desktop" },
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
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  TIMESTAMP
                </Typography>
                <Stack spacing={1} sx={{ mt: 1 }}>
                  {[
                    { label: "Occurred", value: "2 minutes ago" },
                    { label: "Exact Time", value: "2024-01-15 14:32" },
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
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">
                  FAILURE REASON
                </Typography>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "grey.50", mt: 1 }}>
                  <Typography variant="body2">
                    Invalid credentials provided. Password does not match stored hash.
                  </Typography>
                </Paper>
              </Box>
            </Stack>

            <Button variant="contained" color="warning" fullWidth startIcon={<Eye size={16} />} sx={{ mt: 3 }}>
              View User Profile
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
