import { useState } from "react";
import { Link } from "react-router";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Divider,
  Drawer,
  IconButton,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  Avatar,
} from "@mui/material";
import {
  Menu,
  Bell,
  User as UserIcon,
  Download,
  Search,
  X,
  Filter,
  LogIn,
  UserPlus,
  ShieldAlert,
  Trash2,
  Mail,
  Clock,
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
    description: "Sarah Johnson logged in to IAM Admin",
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
    metadata: { targetEmail: "alex@innovate.com" },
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
  {
    id: "4",
    type: "User Deleted",
    title: "User Deleted",
    description: "User account removed from system",
    user: "Admin User",
    email: "admin@karnovate.com",
    timestamp: "3 hours ago",
    severity: "Critical",
    icon: "trash",
    metadata: { targetEmail: "old.user@example.co" },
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
      return UserIcon;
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

export function AuditLogMobile() {
  const [showFilters, setShowFilters] = useState(false);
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
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.50", display: "flex", flexDirection: "column" }}>
      <Box sx={{ bgcolor: "grey.900", color: "common.white" }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 1.5 }}>
          <IconButton size="small" sx={{ color: "common.white" }}>
            <Menu size={20} />
          </IconButton>
          <Stack direction="row" spacing={1} alignItems="center">
            <Box sx={{ width: 32, height: 32, bgcolor: "warning.main", borderRadius: 2, display: "grid", placeItems: "center", fontWeight: 700 }}>
              K
            </Box>
            <Typography fontWeight={600}>Karnovate</Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <IconButton size="small" sx={{ color: "common.white", position: "relative" }}>
              <Bell size={18} />
              <Box sx={{ position: "absolute", top: 4, right: 4, width: 8, height: 8, bgcolor: "error.main", borderRadius: "50%" }} />
            </IconButton>
            <Avatar
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              sx={{ width: 24, height: 24 }}
            />
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 2, py: 2 }}>
        <Typography variant="h6" fontWeight={700}>
          Audit Log
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 0.5 }} alignItems="center">
          <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#64748b" }}>
            Home
          </Typography>
          <Typography color="text.secondary">•</Typography>
          <Typography component={Link} to="/karnovate/iam" style={{ textDecoration: "none", color: "#64748b" }}>
            IAM
          </Typography>
          <Typography color="text.secondary">•</Typography>
          <Typography color="text.primary">Audit Logs</Typography>
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 2, py: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography fontWeight={700}>Activity Timeline</Typography>
            <Typography variant="caption" color="text.secondary">
              Real-time audit trail
            </Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <IconButton size="small" sx={{ bgcolor: "primary.main", color: "common.white" }} onClick={() => setShowFilters(true)}>
              <Filter size={18} />
            </IconButton>
            <IconButton size="small" sx={{ bgcolor: "primary.main", color: "common.white" }}>
              <Download size={18} />
            </IconButton>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ flex: 1, p: 2, overflowY: "auto" }}>
        <Stack spacing={2}>
          {auditEvents.map((event) => {
            const IconComponent = getIconComponent(event.icon);
            return (
              <Paper key={event.id} variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: "grey.100",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <IconComponent size={18} />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Typography variant="subtitle2" fontWeight={700}>
                        {event.title}
                      </Typography>
                      <Chip label={event.severity} size="small" color={severityColor(event.severity) as any} />
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                      {event.description}
                    </Typography>
                    <Stack spacing={1}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <UserIcon size={14} />
                        <Typography variant="caption" color="text.secondary" noWrap>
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
                          <Typography variant="caption" color="text.secondary" noWrap>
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

      <Drawer anchor="right" open={showFilters} onClose={() => setShowFilters(false)}>
        <Box sx={{ width: 320, display: "flex", flexDirection: "column", height: "100%" }}>
          <Box sx={{ bgcolor: "grey.900", color: "common.white", px: 2, py: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography fontWeight={700}>Filters</Typography>
              <IconButton size="small" sx={{ color: "common.white" }} onClick={() => setShowFilters(false)}>
                <X size={18} />
              </IconButton>
            </Stack>
          </Box>

          <Box sx={{ flex: 1, p: 2, overflowY: "auto" }}>
            <Stack spacing={3}>
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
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
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Action Type
                </Typography>
                <Select fullWidth value={actionType} onChange={(e) => setActionType(e.target.value)}>
                  <MenuItem value="All Actions">All Actions</MenuItem>
                  <MenuItem value="User Login">User Login</MenuItem>
                  <MenuItem value="User Created">User Created</MenuItem>
                  <MenuItem value="User Deleted">User Deleted</MenuItem>
                  <MenuItem value="Permission Modified">Permission Modified</MenuItem>
                </Select>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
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
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Date Range
                </Typography>
                <Stack spacing={1.5}>
                  <TextField placeholder="dd-mm-yyyy" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                  <TextField placeholder="dd-mm-yyyy" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                </Stack>
                <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
                  <Chip label="Today" size="small" color="primary" />
                  <Chip label="7 days" size="small" />
                  <Chip label="30 days" size="small" />
                </Stack>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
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
            </Stack>
          </Box>

          <Divider />
          <Box sx={{ p: 2 }}>
            <Stack spacing={1}>
              <Button variant="contained" onClick={() => setShowFilters(false)}>
                Apply Filters
              </Button>
              <Button variant="outlined">Reset</Button>
            </Stack>
          </Box>
        </Box>
      </Drawer>
    </Box>
  );
}
