import { useState } from "react";
import { Link } from "react-router";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Divider,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
  Avatar,
} from "@mui/material";
import {
  Settings,
  Mail,
  FileText,
  Headphones,
  Search,
  Download,
  Bell,
  User,
  LogIn,
  UserPlus,
  ShieldAlert,
  Trash2,
  ChevronDown,
  Server,
  HelpCircle,
  Clock,
  Filter,
} from "lucide-react";

interface AuditEvent {
  id: string;
  type: string;
  title: string;
  description: string;
  user: string;
  email: string;
  timestamp: string;
  severity: "Info" | "Warning" | "Critical";
  icon: "login" | "user" | "shield" | "trash";
  metadata?: {
    ip?: string;
    targetEmail?: string;
  };
}

const auditEvents: AuditEvent[] = [
  {
    id: "1",
    type: "User Login",
    title: "User Login",
    description: "Sarah Johnson successfully logged in to IAM Admin",
    user: "Sarah Johnson",
    email: "sarah.j@acmecorp.com",
    timestamp: "2 minutes ago",
    severity: "Info",
    icon: "login",
    metadata: { ip: "192.168.1.45" },
  },
  {
    id: "2",
    type: "User Created",
    title: "User Created",
    description: "New user account created for Alex Rivera",
    user: "Marcus Chen",
    email: "m.chen@techstart.io",
    timestamp: "15 minutes ago",
    severity: "Info",
    icon: "user",
    metadata: { targetEmail: "alex.r@innovate.com" },
  },
  {
    id: "3",
    type: "Permission Modified",
    title: "Permission Modified",
    description: "Admin permissions granted to Marcus Chen",
    user: "Super Admin",
    email: "admin@karnovate.com",
    timestamp: "1 hour ago",
    severity: "Warning",
    icon: "shield",
  },
];

const getIconComponent = (icon: string) => {
  switch (icon) {
    case "login":
      return LogIn;
    case "user":
      return UserPlus;
    case "shield":
      return ShieldAlert;
    case "trash":
      return Trash2;
    default:
      return User;
  }
};

const severityColor = (severity: string) => {
  switch (severity) {
    case "Info":
      return "info";
    case "Warning":
      return "warning";
    case "Critical":
      return "error";
    default:
      return "default";
  }
};

export function AuditLogsMain() {
  const [userSearch, setUserSearch] = useState("");
  const [actionType, setActionType] = useState("All Actions");
  const [product, setProduct] = useState("All Products");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedSeverities, setSelectedSeverities] = useState({
    info: true,
    warning: true,
    critical: true,
  });

  const toggleSeverity = (severity: keyof typeof selectedSeverities) => {
    setSelectedSeverities((prev) => ({ ...prev, [severity]: !prev[severity] }));
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "grey.50" }}>
      <Box sx={{ width: 260, bgcolor: "grey.900", color: "common.white", display: { xs: "none", md: "flex" }, flexDirection: "column" }}>
        <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ width: 40, height: 40, bgcolor: "warning.main", borderRadius: 2, display: "grid", placeItems: "center" }}>
              K
            </Box>
            <Box>
              <Typography fontWeight={600}>Karnovate</Typography>
              <Typography variant="caption" color="grey.400">
                Enterprise Suite
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ bgcolor: "success.dark", p: 1, borderRadius: 2 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "success.light", borderRadius: "50%" }} />
            <Typography variant="caption" color="success.light">
              Production
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={{ width: 32, height: 32, bgcolor: "warning.main", borderRadius: "50%", display: "grid", placeItems: "center" }}>
              IA
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                IAM Admin
              </Typography>
              <Typography variant="caption" color="grey.400">
                Identity & Access
              </Typography>
            </Box>
            <ChevronDown size={16} />
          </Stack>
        </Box>

        <Box sx={{ px: 2, py: 3, flex: 1 }}>
          <Stack spacing={1}>
            <Button component={Link} to="/karnovate" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Settings size={16} />
                <Typography variant="body2">Dashboard</Typography>
              </Stack>
              <Chip label="12" size="small" color="primary" />
            </Button>

            <Typography variant="caption" color="grey.500" sx={{ px: 2, pt: 2 }}>
              CORE MANAGEMENT
            </Typography>

            <Button component={Link} to="/karnovate/tenants" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Server size={16} />
                <Typography variant="body2">Tenants</Typography>
              </Stack>
              <Chip label="8" size="small" />
            </Button>
            <Button component={Link} to="/karnovate/users" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Settings size={16} />
                <Typography variant="body2">Users</Typography>
              </Stack>
              <Chip label="247" size="small" />
            </Button>

            <Typography variant="caption" color="grey.500" sx={{ px: 2, pt: 2 }}>
              SECURITY
            </Typography>

            <Button component={Link} to="/karnovate/security/policies" color="inherit" sx={{ justifyContent: "flex-start" }}>
              <Settings size={16} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                Security Policies
              </Typography>
            </Button>
            <Button component={Link} to="/karnovate/security/sessions" color="inherit" sx={{ justifyContent: "flex-start" }}>
              <Settings size={16} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                Sessions & Tokens
              </Typography>
            </Button>
            <Button component={Link} to="/karnovate/audit-logs" color="inherit" sx={{ justifyContent: "space-between", bgcolor: "grey.800" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Settings size={16} />
                <Typography variant="body2">Audit Logs</Typography>
              </Stack>
              <Box sx={{ width: 8, height: 8, bgcolor: "error.main", borderRadius: "50%" }} />
            </Button>

            <Typography variant="caption" color="grey.500" sx={{ px: 2, pt: 2 }}>
              ANALYTICS
            </Typography>

            <Button component={Link} to="/karnovate/reports" color="inherit" sx={{ justifyContent: "flex-start" }}>
              <Settings size={16} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                Reports
              </Typography>
            </Button>
            <Button component={Link} to="/karnovate/alerts" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Settings size={16} />
                <Typography variant="body2">Alerts</Typography>
              </Stack>
              <Chip label="3" size="small" color="error" />
            </Button>
            <Button component={Link} to="/karnovate/settings" color="inherit" sx={{ justifyContent: "flex-start" }}>
              <Settings size={16} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                Advanced Settings
              </Typography>
            </Button>
          </Stack>
        </Box>

        <Box sx={{ borderTop: "1px solid", borderColor: "grey.800", py: 2 }}>
          <Button component={Link} to="/help" color="inherit" sx={{ justifyContent: "flex-start", px: 2 }}>
            <HelpCircle size={16} />
            <Typography variant="body2" sx={{ ml: 1 }}>
              Help Center
            </Typography>
          </Button>
          <Button component={Link} to="/docs" color="inherit" sx={{ justifyContent: "flex-start", px: 2 }}>
            <FileText size={16} />
            <Typography variant="body2" sx={{ ml: 1 }}>
              Documentation
            </Typography>
          </Button>
          <Button component={Link} to="/support" color="inherit" sx={{ justifyContent: "flex-start", px: 2 }}>
            <Headphones size={16} />
            <Typography variant="body2" sx={{ ml: 1 }}>
              Support
            </Typography>
          </Button>
        </Box>

        <Box sx={{ p: 2, borderTop: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              sx={{ width: 40, height: 40 }}
            />
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                Michael Chen
              </Typography>
              <Typography variant="caption" color="grey.400">
                Super Admin
              </Typography>
            </Box>
            <IconButton size="small" sx={{ color: "grey.400" }}>
              <Settings size={14} />
            </IconButton>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 4, py: 2.5 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h5" fontWeight={700}>
                Audit Logs
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 0.5 }} alignItems="center">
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
            <Stack direction="row" spacing={1.5} alignItems="center">
              <IconButton size="small">
                <Bell size={18} />
              </IconButton>
              <IconButton size="small">
                <User size={18} />
              </IconButton>
              <Button variant="contained" startIcon={<Download size={16} />}>
                Export
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ display: "flex", flex: 1 }}>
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
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <IconButton size="small" sx={{ mr: 1 }}>
                        <Search size={14} />
                      </IconButton>
                    ),
                  }}
                />
              </Box>

              <Box>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Action Type
                </Typography>
                <Select fullWidth value={actionType} onChange={(e) => setActionType(e.target.value)}>
                  <MenuItem value="All Actions">All Actions</MenuItem>
                  <MenuItem value="User Login">User Login</MenuItem>
                  <MenuItem value="User Created">User Created</MenuItem>
                  <MenuItem value="User Deleted">User Deleted</MenuItem>
                  <MenuItem value="Permission Modified">Permission Modified</MenuItem>
                  <MenuItem value="Session Terminated">Session Terminated</MenuItem>
                </Select>
              </Box>

              <Box>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Product
                </Typography>
                <Select fullWidth value={product} onChange={(e) => setProduct(e.target.value)}>
                  <MenuItem value="All Products">All Products</MenuItem>
                  <MenuItem value="IAM Admin">IAM Admin</MenuItem>
                  <MenuItem value="HelpDesk Pro">HelpDesk Pro</MenuItem>
                  <MenuItem value="Analytics Platform">Analytics Platform</MenuItem>
                </Select>
              </Box>

              <Box>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Date Range
                </Typography>
                <Stack spacing={1}>
                  <TextField placeholder="dd-mm-yyyy" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                  <TextField placeholder="dd-mm-yyyy" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
                  <Chip label="Today" size="small" color="primary" />
                  <Chip label="Last 7 days" size="small" />
                  <Chip label="Last 30 days" size="small" />
                </Stack>
              </Box>

              <Box>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Severity
                </Typography>
                <Stack spacing={1}>
                  {[
                    { key: "info", label: "Info", count: 324, color: "info" },
                    { key: "warning", label: "Warning", count: 56, color: "warning" },
                    { key: "critical", label: "Critical", count: 12, color: "error" },
                  ].map((item) => (
                    <Stack key={item.key} direction="row" justifyContent="space-between" alignItems="center">
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Checkbox
                          checked={selectedSeverities[item.key as keyof typeof selectedSeverities]}
                          onChange={() => toggleSeverity(item.key as keyof typeof selectedSeverities)}
                        />
                        <Typography variant="body2">{item.label}</Typography>
                      </Stack>
                      <Chip label={item.count} size="small" color={item.color as any} />
                    </Stack>
                  ))}
                </Stack>
              </Box>

              <Stack direction="row" spacing={1.5}>
                <Button variant="contained" fullWidth startIcon={<Filter size={16} />}>
                  Apply Filters
                </Button>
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
                <Button variant="outlined" size="small">
                  Export CSV
                </Button>
                <Button variant="outlined" size="small">
                  Export PDF
                </Button>
              </Stack>
            </Stack>

            <Stack spacing={2}>
              {auditEvents.map((event) => {
                const IconComponent = getIconComponent(event.icon);
                return (
                  <Paper key={event.id} variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2,
                          bgcolor: "grey.100",
                          display: "grid",
                          placeItems: "center",
                        }}
                      >
                        <IconComponent size={20} />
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
                        <Stack direction="row" spacing={3} alignItems="center" sx={{ mt: 1 }}>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <User size={14} />
                            <Typography variant="caption" color="text.secondary">
                              {event.email}
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Clock size={14} />
                            <Typography variant="caption" color="text.secondary">
                              {event.timestamp}
                            </Typography>
                          </Stack>
                          {event.metadata?.ip && (
                            <Typography variant="caption" color="text.secondary">
                              IP: {event.metadata.ip}
                            </Typography>
                          )}
                          {event.metadata?.targetEmail && (
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Mail size={14} />
                              <Typography variant="caption" color="text.secondary">
                                {event.metadata.targetEmail}
                              </Typography>
                            </Stack>
                          )}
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
    </Box>
  );
}
