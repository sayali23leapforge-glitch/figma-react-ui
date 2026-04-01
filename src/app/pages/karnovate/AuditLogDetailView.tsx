import {
  Avatar,
  Box,
  Button,
  Chip,
  IconButton,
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
import { Filter, Download, Shield, Settings, Save, Search } from "lucide-react";

const auditEvents = [
  { timestamp: "Dec 22, 2024\n2:45 PM", event: "Token Revoked", desc: "Production API key deleted", user: "Michael Chen", userRole: "Super Admin", avatar: "https://i.pravatar.cc/150?img=7", resource: "tok_prod_a8f3jzk9m1n4p7q2", resourceType: "Production API Key", ip: "192.168.1.100", status: "Critical", statusColor: "error" },
  { timestamp: "Dec 22, 2024\n2:43 PM", event: "Token Revocation Initiated", desc: "Revocation process started", user: "Michael Chen", userRole: "Super Admin", avatar: "https://i.pravatar.cc/150?img=7", resource: "tok_prod_a8f3jzk9m1n4p7q2", resourceType: "Production API Key", ip: "192.168.1.100", status: "Warning", statusColor: "warning" },
  { timestamp: "Dec 22, 2024\n1:15 PM", event: "Token Used", desc: "API request authenticated", user: "API Client", userRole: "Automated System", avatar: "", resource: "tok_prod_a8f3jzk9m1n4p7q2", resourceType: "Production API Key", ip: "203.0.113.45", status: "Success", statusColor: "success" },
  { timestamp: "Dec 22, 2024\n11:30 AM", event: "Authentication Failed", desc: "Invalid token used", user: "Unknown", userRole: "Unauthorized", avatar: "", resource: "tok_invalid_xyz123", resourceType: "Invalid Token", ip: "198.51.100.25", status: "Failed", statusColor: "error" },
  { timestamp: "Dec 22, 2024\n9:45 AM", event: "Token Created", desc: "New API token generated", user: "Sarah Wilson", userRole: "Developer", avatar: "https://i.pravatar.cc/150?img=5", resource: "tok_dev_b7k2m5n8p1q4r9s6", resourceType: "Development API Key", ip: "192.168.1.150", status: "Success", statusColor: "success" },
];

export function AuditLogDetailView() {
  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Audit Log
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
        <Stack direction="row" spacing={1.5}>
          <Button variant="outlined" startIcon={<Filter size={16} />}>
            Filter
          </Button>
          <Button variant="outlined" startIcon={<Download size={16} />}>
            Export
          </Button>
        </Stack>
      </Stack>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: 3,
              bgcolor: "primary.main",
              color: "common.white",
              display: "grid",
              placeItems: "center",
            }}
          >
            <Shield size={26} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" fontWeight={700}>
              IAM Security Suite
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Identity and Access Management Platform
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 1 }}>
              <Chip label="Active" size="small" color="success" />
              <Typography variant="body2" color="text.secondary">
                Version 2.1.0
              </Typography>
              <Typography variant="body2" color="text.secondary">
                247 Users
              </Typography>
            </Stack>
          </Box>
          <Stack direction="row" spacing={1.5}>
            <Button variant="outlined" startIcon={<Settings size={16} />}>
              Configure
            </Button>
            <Button variant="contained" startIcon={<Save size={16} />}>
              Save
            </Button>
          </Stack>
        </Stack>
      </Paper>

      <Paper variant="outlined" sx={{ borderRadius: 3 }}>
        <Stack direction="row" spacing={2} sx={{ px: 3, borderBottom: "1px solid", borderColor: "grey.200" }}>
          {["Overview", "Users", "Roles", "Features", "Tokens"].map((tab) => (
            <Button
              key={tab}
              color={tab === "Tokens" ? "primary" : "inherit"}
              sx={{ borderBottom: tab === "Tokens" ? "2px solid" : "2px solid transparent", borderRadius: 0, py: 2 }}
            >
              {tab}
            </Button>
          ))}
        </Stack>

        <Box sx={{ p: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 2 }}>
            <Box>
              <Typography fontWeight={700}>Audit Log</Typography>
              <Typography variant="body2" color="text.secondary">
                Detailed log of all token-related activities and security events
              </Typography>
            </Box>
            <Stack direction="row" spacing={1.5}>
              <Button variant="outlined" startIcon={<Filter size={16} />}>
                Filter
              </Button>
              <Button variant="outlined" startIcon={<Download size={16} />}>
                Export
              </Button>
            </Stack>
          </Stack>

          <TextField
            fullWidth
            placeholder="Search audit logs..."
            InputProps={{
              startAdornment: (
                <IconButton size="small" sx={{ mr: 1 }}>
                  <Search size={16} />
                </IconButton>
              ),
            }}
            sx={{ mb: 2 }}
          />

          <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 2 }}>
            <Button variant="outlined">All Events</Button>
            <Select size="small" defaultValue="All Users" sx={{ minWidth: 180 }}>
              <MenuItem value="All Users">All Users</MenuItem>
              <MenuItem value="Michael Chen">Michael Chen</MenuItem>
              <MenuItem value="Sarah Wilson">Sarah Wilson</MenuItem>
            </Select>
            <Select size="small" defaultValue="Last 24 hours" sx={{ minWidth: 180 }}>
              <MenuItem value="Last 24 hours">Last 24 hours</MenuItem>
              <MenuItem value="Last 7 days">Last 7 days</MenuItem>
              <MenuItem value="Last 30 days">Last 30 days</MenuItem>
            </Select>
          </Stack>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "grey.50" }}>
                  {["Timestamp", "Event", "User", "Resource", "IP Address", "Status"].map((label) => (
                    <TableCell key={label} sx={{ textTransform: "uppercase", fontSize: 12, color: "text.secondary" }}>
                      {label}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {auditEvents.map((event) => (
                  <TableRow key={`${event.event}-${event.timestamp}`} hover>
                    <TableCell sx={{ whiteSpace: "pre-line" }}>{event.timestamp}</TableCell>
                    <TableCell>
                      <Typography fontWeight={600}>{event.event}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {event.desc}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        {event.avatar ? (
                          <Avatar src={event.avatar} sx={{ width: 32, height: 32 }} />
                        ) : (
                          <Avatar sx={{ width: 32, height: 32 }}>?</Avatar>
                        )}
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {event.user}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {event.userRole}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography sx={{ fontFamily: "monospace" }} variant="body2">
                        {event.resource}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {event.resourceType}
                      </Typography>
                    </TableCell>
                    <TableCell sx={{ fontFamily: "monospace" }}>{event.ip}</TableCell>
                    <TableCell>
                      <Chip label={event.status} size="small" color={event.statusColor as any} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Showing 1-5 of 247 audit entries
          </Typography>

          <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 2 }}>
            {["Previous", "1", "2", "3", "...", "50", "Next"].map((label) => (
              <Button key={label} size="small" variant={label === "1" ? "contained" : "outlined"}>
                {label}
              </Button>
            ))}
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}
