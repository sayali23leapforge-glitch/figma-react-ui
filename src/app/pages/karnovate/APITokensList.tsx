import {
  Box,
  Avatar,
  Button,
  Chip,
  Divider,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link } from "react-router";
import {
  Shield,
  Users,
  Key,
  Copy,
  Eye,
  Trash2,
  RotateCcw,
  Plus,
  Bell,
  Search,
} from "lucide-react";

const tokens = [
  {
    name: "Production API Key",
    description: "Used for production environment access",
    type: "Admin",
    status: "Active",
    created: "Dec 15, 2024",
    expires: "Dec 15, 2025",
    lastUsed: "2 hours ago",
  },
  {
    name: "Service Integration Token",
    description: "For automated service-to-service communication",
    type: "Service",
    status: "Active",
    created: "Nov 28, 2024",
    expires: "Nov 28, 2025",
    lastUsed: "15 minutes ago",
  },
  {
    name: "Development Token",
    description: "Used for development environment testing",
    type: "User",
    status: "Expired",
    created: "Oct 15, 2024",
    expires: "Dec 15, 2024",
    lastUsed: "3 days ago",
  },
];

const typeColor = (type: string) => {
  if (type === "Admin") return { bg: "success.light", color: "success.dark" };
  if (type === "Service") return { bg: "info.light", color: "info.dark" };
  return { bg: "grey.200", color: "grey.800" };
};

const statusColor = (status: string) => {
  if (status === "Active") return { bg: "success.light", color: "success.dark" };
  return { bg: "grey.200", color: "grey.800" };
};

export function APITokensList() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "grey.50" }}>
      <Box
        sx={{
          width: 260,
          bgcolor: "grey.900",
          color: "common.white",
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
        }}
      >
        <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                bgcolor: "primary.main",
                width: 40,
                height: 40,
                borderRadius: 2,
                display: "grid",
                placeItems: "center",
              }}
            >
              <Shield size={20} />
            </Box>
            <Box>
              <Typography variant="subtitle1" fontWeight={700}>
                Karnovate
              </Typography>
              <Typography variant="caption" color="grey.400">
                Enterprise Suite
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 2 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "success.main", borderRadius: 999 }} />
            <Typography variant="caption" color="success.light">
              Production
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                bgcolor: "warning.main",
                width: 36,
                height: 36,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Users size={16} />
            </Box>
            <Box>
              <Typography variant="body2" fontWeight={600}>
                IAM Admin
              </Typography>
              <Typography variant="caption" color="grey.400">
                Security & Access
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ px: 2, py: 3, flex: 1 }}>
          <Stack spacing={1}>
            <Button
              component={Link}
              to="/karnovate"
              color="inherit"
              sx={{ justifyContent: "space-between", px: 2, py: 1.2, bgcolor: "transparent" }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography fontSize={18}>📊</Typography>
                <Typography variant="body2">Dashboard</Typography>
              </Stack>
              <Chip label="12" size="small" sx={{ bgcolor: "warning.main", color: "common.white" }} />
            </Button>

            <Typography variant="caption" sx={{ color: "grey.500", px: 2, pt: 2 }}>
              CORE MANAGEMENT
            </Typography>

            <Button
              component={Link}
              to="/karnovate/tenants"
              color="inherit"
              sx={{ justifyContent: "space-between", px: 2, py: 1.2 }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <Shield size={16} />
                <Typography variant="body2">Tenants</Typography>
              </Stack>
              <Chip label="8" size="small" sx={{ bgcolor: "grey.800", color: "common.white" }} />
            </Button>

            <Button
              component={Link}
              to="/karnovate/users"
              color="inherit"
              sx={{ justifyContent: "space-between", px: 2, py: 1.2 }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <Users size={16} />
                <Typography variant="body2">Users</Typography>
              </Stack>
              <Chip label="247" size="small" sx={{ bgcolor: "grey.800", color: "common.white" }} />
            </Button>

            <Button component={Link} to="/karnovate/roles" color="inherit" sx={{ justifyContent: "flex-start", px: 2, py: 1.2 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Shield size={16} />
                <Typography variant="body2">Roles & Permissions</Typography>
              </Stack>
            </Button>

            <Button
              component={Link}
              to="/karnovate/products"
              sx={{
                justifyContent: "flex-start",
                px: 2,
                py: 1.2,
                bgcolor: "primary.main",
                color: "common.white",
                "&:hover": { bgcolor: "primary.dark" },
              }}
            >
              <Stack direction="row" spacing={1} alignItems="center">
                <Key size={16} />
                <Typography variant="body2">Products & App</Typography>
              </Stack>
            </Button>
          </Stack>
        </Box>

        <Box sx={{ p: 3, borderTop: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar src="https://i.pravatar.cc/150?img=33" sx={{ width: 40, height: 40 }} />
            <Box>
              <Typography variant="body2" fontWeight={600}>
                Michael Chen
              </Typography>
              <Typography variant="caption" color="grey.400">
                Super Admin
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 4, py: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={2}>
            <Box>
              <Typography variant="h5" fontWeight={700}>
                Product Access Management
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 1 }} alignItems="center">
                <Typography component={Link} to="/karnovate" style={{ color: "#1976d2", textDecoration: "none" }}>
                  Home
                </Typography>
                <Typography color="text.secondary">/</Typography>
                <Typography component={Link} to="/karnovate/products" style={{ color: "#1976d2", textDecoration: "none" }}>
                  Products
                </Typography>
                <Typography color="text.secondary">/</Typography>
                <Typography color="text.primary">Access Management</Typography>
              </Stack>
            </Box>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ position: "relative" }}>
                <IconButton sx={{ border: "1px solid", borderColor: "grey.300" }}>
                  <Bell size={18} />
                </IconButton>
                <Box
                  sx={{
                    position: "absolute",
                    top: -6,
                    right: -6,
                    width: 20,
                    height: 20,
                    bgcolor: "error.main",
                    color: "common.white",
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  2
                </Box>
              </Box>
              <Button variant="contained" color="warning">
                + New Product
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ p: 4, flex: 1, overflow: "auto" }}>
          <Paper variant="outlined" sx={{ p: 3, mb: 3, borderRadius: 3 }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between">
              <Stack direction="row" spacing={2} alignItems="center">
                <Box
                  sx={{
                    bgcolor: "primary.main",
                    width: 64,
                    height: 64,
                    borderRadius: 3,
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Shield size={28} color="#fff" />
                </Box>
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    IAM Security Suite
                  </Typography>
                  <Typography color="text.secondary">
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
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Button variant="outlined">Configure</Button>
                <Button variant="contained">Save Changes</Button>
              </Stack>
            </Stack>
          </Paper>

          <Paper variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
            <Stack direction="row" spacing={3} sx={{ px: 3 }} alignItems="center">
              {[
                { label: "Overview", to: "/karnovate/products/overview" },
                { label: "Users", to: "/karnovate/products/users" },
                { label: "Roles", to: "/karnovate/products/roles" },
                { label: "Features", to: "/karnovate/products/features" },
              ].map((tab) => (
                <Button
                  key={tab.label}
                  component={Link}
                  to={tab.to}
                  color="inherit"
                  sx={{ borderBottom: "2px solid transparent", borderRadius: 0, py: 2 }}
                >
                  {tab.label}
                </Button>
              ))}
              <Button
                color="primary"
                sx={{ borderBottom: "2px solid", borderRadius: 0, py: 2 }}
              >
                Tokens
              </Button>
            </Stack>
            <Divider />
            <Box sx={{ p: 4 }}>
              <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" spacing={2}>
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    API Tokens
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manage API access tokens for IAM Security Suite
                  </Typography>
                </Box>
                <Button variant="contained" startIcon={<Plus size={16} />}>
                  Generate Token
                </Button>
              </Stack>

              <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mt: 3 }}>
                <TextField
                  fullWidth
                  placeholder="Search tokens by name or description..."
                  InputProps={{
                    startAdornment: (
                      <Box sx={{ mr: 1, display: "grid", placeItems: "center" }}>
                        <Search size={16} />
                      </Box>
                    ),
                  }}
                />
                <Select displayEmpty defaultValue="All Types" sx={{ minWidth: 160 }}>
                  <MenuItem value="All Types">All Types</MenuItem>
                  <MenuItem value="Admin">Admin</MenuItem>
                  <MenuItem value="Service">Service</MenuItem>
                  <MenuItem value="User">User</MenuItem>
                </Select>
                <Select displayEmpty defaultValue="All Status" sx={{ minWidth: 160 }}>
                  <MenuItem value="All Status">All Status</MenuItem>
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Expired">Expired</MenuItem>
                </Select>
              </Stack>

              <Stack spacing={2.5} sx={{ mt: 3 }}>
                {tokens.map((token) => {
                  const type = typeColor(token.type);
                  const status = statusColor(token.status);
                  return (
                    <Paper key={token.name} variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between">
                        <Stack direction="row" spacing={2} flex={1}>
                          <Box
                            sx={{
                              bgcolor: "grey.100",
                              width: 48,
                              height: 48,
                              borderRadius: 2,
                              display: "grid",
                              placeItems: "center",
                            }}
                          >
                            <Key size={20} />
                          </Box>
                          <Box sx={{ flex: 1 }}>
                            <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap">
                              <Typography fontWeight={700}>{token.name}</Typography>
                              <Chip
                                label={token.type}
                                size="small"
                                sx={{ bgcolor: type.bg, color: type.color }}
                              />
                              <Chip
                                label={token.status}
                                size="small"
                                sx={{ bgcolor: status.bg, color: status.color }}
                              />
                            </Stack>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                              {token.description}
                            </Typography>
                            <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mt: 2 }}>
                              <Typography variant="body2" color="text.secondary">
                                <strong>Created:</strong> {token.created}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                <strong>Expires:</strong> {token.expires}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                <strong>Last used:</strong> {token.lastUsed}
                              </Typography>
                            </Stack>
                          </Box>
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <IconButton size="small" aria-label="Copy">
                            <Copy size={16} />
                          </IconButton>
                          <IconButton size="small" aria-label="View">
                            <Eye size={16} />
                          </IconButton>
                          <IconButton size="small" aria-label="Regenerate">
                            <RotateCcw size={16} />
                          </IconButton>
                          <IconButton size="small" aria-label="Delete" sx={{ color: "error.main" }}>
                            <Trash2 size={16} />
                          </IconButton>
                        </Stack>
                      </Stack>
                    </Paper>
                  );
                })}
              </Stack>
            </Box>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
