import { useState } from "react";
import { Link } from "react-router";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Download, Bell, LogIn, UserPlus, Shield, Trash2, FileDown } from "lucide-react";

interface AuditEvent {
  id: string;
  type: string;
  title: string;
  description: string;
  user: string;
  email: string;
  time: string;
  ip: string;
  severity: "Info" | "Warning" | "Critical";
  icon: any;
}

const events: AuditEvent[] = [
  {
    id: "1",
    type: "User Login",
    title: "User Login",
    description: "Sarah Johnson successfully logged in to IAM Admin",
    user: "Sarah Johnson",
    email: "sarah.j@acmecorp.co",
    time: "2 minutes ago",
    ip: "192.168.1.45",
    severity: "Info",
    icon: LogIn,
  },
  {
    id: "2",
    type: "User Created",
    title: "User Created",
    description: "New user account created for Alex Rivera",
    user: "Admin",
    email: "m.chen@techstart.io",
    time: "15 minutes ago",
    ip: "10.0.1.23",
    severity: "Info",
    icon: UserPlus,
  },
  {
    id: "3",
    type: "Permission Modified",
    title: "Permission Modified",
    description: "Admin permissions granted to Marcus Chen",
    user: "Super Admin",
    email: "admin@karnovate.com",
    time: "1 hour ago",
    ip: "192.168.1.100",
    severity: "Warning",
    icon: Shield,
  },
  {
    id: "4",
    type: "User Deleted",
    title: "User Deleted",
    description: "User account removed from system",
    user: "Admin",
    email: "admin@karnovate.com",
    time: "3 hours ago",
    ip: "192.168.1.100",
    severity: "Critical",
    icon: Trash2,
  },
];

const severityCounts = {
  Info: 324,
  Warning: 56,
  Critical: 12,
};

const severityColor = (severity: AuditEvent["severity"]) => {
  if (severity === "Info") return "info";
  if (severity === "Warning") return "warning";
  return "error";
};

export function AuditLogsTimeline() {
  const [selectedUser, setSelectedUser] = useState("");
  const [selectedAction, setSelectedAction] = useState("All Actions");
  const [selectedProduct, setSelectedProduct] = useState("All Products");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [severityInfo, setSeverityInfo] = useState(false);
  const [severityWarning, setSeverityWarning] = useState(false);
  const [severityCritical, setSeverityCritical] = useState(false);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.50" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 4, py: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h5" fontWeight={700} sx={{ mb: 0.5 }}>
              Audit Logs
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#64748b" }}>
                Home
              </Typography>
              <Typography color="text.secondary">/</Typography>
              <Typography color="text.secondary">IAM</Typography>
              <Typography color="text.secondary">/</Typography>
              <Typography color="text.primary">Audit Logs</Typography>
            </Stack>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <IconButton size="small">
              <Bell size={18} />
            </IconButton>
            <Button variant="contained" startIcon={<Download size={16} />}>
              Export
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ display: "flex" }}>
        <Box sx={{ width: 360, bgcolor: "common.white", borderRight: "1px solid", borderColor: "grey.200", p: 3 }}>
          <Typography variant="subtitle2" fontWeight={700}>
            Filters
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Refine your audit log search
          </Typography>

          <Stack spacing={3}>
            <Box>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                User
              </Typography>
              <TextField
                fullWidth
                placeholder="Search users..."
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
              />
            </Box>

            <Box>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Action Type
              </Typography>
              <Select fullWidth value={selectedAction} onChange={(e) => setSelectedAction(e.target.value)}>
                <MenuItem value="All Actions">All Actions</MenuItem>
                <MenuItem value="User Login">User Login</MenuItem>
                <MenuItem value="User Created">User Created</MenuItem>
                <MenuItem value="Permission Modified">Permission Modified</MenuItem>
                <MenuItem value="User Deleted">User Deleted</MenuItem>
              </Select>
            </Box>

            <Box>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Product
              </Typography>
              <Select fullWidth value={selectedProduct} onChange={(e) => setSelectedProduct(e.target.value)}>
                <MenuItem value="All Products">All Products</MenuItem>
                <MenuItem value="IAM System">IAM System</MenuItem>
                <MenuItem value="HRM Suite">HRM Suite</MenuItem>
                <MenuItem value="Analytics">Analytics</MenuItem>
              </Select>
            </Box>

            <Box>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Date Range
              </Typography>
              <Stack direction="row" spacing={1}>
                <TextField placeholder="dd-mm-yyyy" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} />
                <TextField placeholder="dd-mm-yyyy" value={dateTo} onChange={(e) => setDateTo(e.target.value)} />
              </Stack>
              <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
                <Chip label="Today" size="small" />
                <Chip label="Last 7 days" size="small" />
                <Chip label="Last 30 days" size="small" />
              </Stack>
            </Box>

            <Box>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Severity
              </Typography>
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Checkbox checked={severityInfo} onChange={(e) => setSeverityInfo(e.target.checked)} />
                    <Typography variant="body2">Info</Typography>
                  </Stack>
                  <Chip label={severityCounts.Info} size="small" color="info" />
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Checkbox checked={severityWarning} onChange={(e) => setSeverityWarning(e.target.checked)} />
                    <Typography variant="body2">Warning</Typography>
                  </Stack>
                  <Chip label={severityCounts.Warning} size="small" color="warning" />
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Checkbox checked={severityCritical} onChange={(e) => setSeverityCritical(e.target.checked)} />
                    <Typography variant="body2">Critical</Typography>
                  </Stack>
                  <Chip label={severityCounts.Critical} size="small" color="error" />
                </Stack>
              </Stack>
            </Box>

            <Stack spacing={1}>
              <Button variant="contained">Apply Filters</Button>
              <Button variant="outlined">Reset</Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ flex: 1, p: 4 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
            <Box>
              <Typography variant="h6" fontWeight={700}>
                Activity Timeline
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Real-time audit trail of system events
              </Typography>
            </Box>
            <Stack direction="row" spacing={1.5}>
              <Button variant="outlined" size="small" startIcon={<Download size={14} />}>
                Export CSV
              </Button>
              <Button variant="outlined" size="small" startIcon={<FileDown size={14} />}>
                Export PDF
              </Button>
            </Stack>
          </Stack>

          <Stack spacing={2}>
            {events.map((event) => {
              const Icon = event.icon;
              return (
                <Paper key={event.id} variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        bgcolor: "grey.100",
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <Icon size={20} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                        <Box>
                          <Typography fontWeight={700}>{event.title}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {event.description}
                          </Typography>
                        </Box>
                        <Chip label={event.severity} size="small" color={severityColor(event.severity) as any} />
                      </Stack>
                      <Stack direction="row" spacing={3} alignItems="center">
                        <Typography variant="caption" color="text.secondary">
                          {event.email}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {event.time}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {event.ip}
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>
                </Paper>
              );
            })}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
