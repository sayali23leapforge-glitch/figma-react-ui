import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Bell, User, Plus, Search, ChevronDown, Settings, Server, Shield,
  FileText, Activity, HelpCircle, RotateCw, Copy, Eye
} from "lucide-react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

interface Role {
  id: string;
  name: string;
  type: "SYSTEM" | "CUSTOM";
  description: string;
  userCount: number;
}

interface PermissionMatrix {
  [feature: string]: {
    [permission: string]: boolean;
  };
}

export function RolesPermissionsDesktop() {
  const [selectedRole, setSelectedRole] = useState("super-admin");
  const [searchQuery, setSearchQuery] = useState("");

  const roles: Role[] = [
    {
      id: "super-admin",
      name: "Super Admin",
      type: "SYSTEM",
      description: "Full system access",
      userCount: 2,
    },
    {
      id: "admin",
      name: "Admin",
      type: "SYSTEM",
      description: "Administrative access",
      userCount: 34,
    },
    {
      id: "manager",
      name: "Manager",
      type: "CUSTOM",
      description: "Team management",
      userCount: 56,
    },
    {
      id: "user",
      name: "User",
      type: "SYSTEM",
      description: "Standard user access",
      userCount: 98,
    },
    {
      id: "viewer",
      name: "Viewer",
      type: "SYSTEM",
      description: "Read-only access",
      userCount: 47,
    },
  ];

  const [permissions, setPermissions] = useState<PermissionMatrix>({
    "User Management": {
      VIEW: true,
      CREATE: true,
      UPDATE: true,
      DELETE: true,
      ADMIN: true,
    },
    Users: {
      VIEW: true,
      CREATE: true,
      UPDATE: true,
      DELETE: true,
      ADMIN: true,
    },
    Roles: {
      VIEW: true,
      CREATE: true,
      UPDATE: true,
      DELETE: true,
      ADMIN: true,
    },
  });

  const togglePermission = (feature: string, permission: string) => {
    setPermissions((prev) => ({
      ...prev,
      [feature]: {
        ...prev[feature],
        [permission]: !prev[feature][permission],
      },
    }));
  };

  const selectedRoleData = roles.find((r) => r.id === selectedRole);
  const permissionKeys = ["VIEW", "CREATE", "UPDATE", "DELETE", "ADMIN"];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ width: 280, bgcolor: "#0F172A", color: "#E2E8F0", display: "flex", flexDirection: "column" }}>
        <Box sx={{ p: 3, borderBottom: "1px solid #1E293B" }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ width: 40, height: 40, bgcolor: "#F97316", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography fontWeight={700} color="#FFFFFF">
                K
              </Typography>
            </Box>
            <Box>
              <Typography fontWeight={700} color="#FFFFFF">
                Karnovate
              </Typography>
              <Typography variant="caption" color="#94A3B8">
                Enterprise Suite
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ px: 2, py: 1, bgcolor: "rgba(34,197,94,0.15)", borderRadius: 2 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "#22C55E", borderRadius: "50%" }} />
            <Typography variant="body2" color="#86EFAC">
              Production
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3, borderBottom: "1px solid #1E293B" }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: "#F97316", width: 32, height: 32, fontSize: 14 }}>IA</Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={600} color="#FFFFFF" variant="body2">
                IAM Admin
              </Typography>
              <Typography variant="caption" color="#94A3B8">
                Identity & Access
              </Typography>
            </Box>
            <ChevronDown size={16} />
          </Stack>
        </Box>

        <Box sx={{ flex: 1, py: 2 }}>
          <Stack spacing={0.5}>
            <Box
              component={RouterLink}
              to="/karnovate"
              sx={{
                px: 3,
                py: 1.5,
                color: "#E2E8F0",
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                textDecoration: "none",
                "&:hover": { bgcolor: "#1E293B" },
              }}
            >
              <Activity size={18} />
              <Typography variant="body2">Dashboard</Typography>
              <Chip label="12" size="small" sx={{ ml: "auto", bgcolor: "#2563EB", color: "#FFFFFF", fontWeight: 600 }} />
            </Box>
          </Stack>

          <Typography variant="caption" color="#64748B" fontWeight={700} sx={{ px: 3, pt: 3, pb: 1, letterSpacing: 1 }}>
            CORE MANAGEMENT
          </Typography>
          <Stack spacing={0.5}>
            <Box
              component={RouterLink}
              to="/karnovate/tenants"
              sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}
            >
              <Server size={18} />
              <Typography variant="body2">Tenants</Typography>
              <Chip label="8" size="small" sx={{ ml: "auto", bgcolor: "#334155", color: "#E2E8F0", fontWeight: 600 }} />
            </Box>
            <Box
              component={RouterLink}
              to="/karnovate/users"
              sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}
            >
              <User size={18} />
              <Typography variant="body2">Users</Typography>
              <Chip label="247" size="small" sx={{ ml: "auto", bgcolor: "#334155", color: "#E2E8F0", fontWeight: 600 }} />
            </Box>
            <Box
              component={RouterLink}
              to="/karnovate/roles"
              sx={{
                px: 3,
                py: 1.5,
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                textDecoration: "none",
                bgcolor: "#1E293B",
                borderLeft: "3px solid #F97316",
              }}
            >
              <Shield size={18} />
              <Typography variant="body2">Roles & Permissions</Typography>
              <ChevronDown size={16} style={{ marginLeft: "auto" }} />
            </Box>
            <Box
              component={RouterLink}
              to="/karnovate/products"
              sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}
            >
              <Settings size={18} />
              <Typography variant="body2">Products & Apps</Typography>
            </Box>
          </Stack>

          <Typography variant="caption" color="#64748B" fontWeight={700} sx={{ px: 3, pt: 3, pb: 1, letterSpacing: 1 }}>
            SECURITY
          </Typography>
          <Stack spacing={0.5}>
            <Box
              component={RouterLink}
              to="/karnovate/security"
              sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}
            >
              <Shield size={18} />
              <Typography variant="body2">Security Policies</Typography>
            </Box>
            <Box
              component={RouterLink}
              to="/karnovate/audit"
              sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}
            >
              <FileText size={18} />
              <Typography variant="body2">Audit Logs</Typography>
              <Box sx={{ width: 8, height: 8, bgcolor: "#EF4444", borderRadius: "50%", ml: "auto" }} />
            </Box>
          </Stack>
        </Box>

        <Divider sx={{ borderColor: "#1E293B" }} />
        <Box sx={{ py: 2 }}>
          <Box
            component={RouterLink}
            to="/help"
            sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}
          >
            <HelpCircle size={18} />
            <Typography variant="body2">Help Center</Typography>
          </Box>
        </Box>
        <Divider sx={{ borderColor: "#1E293B" }} />
        <Box sx={{ p: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" sx={{ width: 40, height: 40 }} />
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={600} color="#FFFFFF" variant="body2">
                Michael Chen
              </Typography>
              <Typography variant="caption" color="#94A3B8">
                Super Admin
              </Typography>
            </Box>
            <IconButton size="small" sx={{ color: "#94A3B8" }}>
              <Settings size={16} />
            </IconButton>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
          <Stack direction={{ xs: "column", lg: "row" }} spacing={2} alignItems={{ lg: "center" }} justifyContent="space-between">
            <Box>
              <Typography variant="h5" fontWeight={700} color="#111827">
                Roles & Permissions
              </Typography>
              <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
                <Link component={RouterLink} to="/" underline="hover" color="#2563EB">
                  Home
                </Link>
                <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">
                  IAM
                </Link>
                <Typography color="#111827">Roles & Permissions</Typography>
              </Breadcrumbs>
            </Box>
            <Stack direction="row" spacing={2} alignItems="center">
              <IconButton sx={{ bgcolor: "#F3F4F6" }}>
                <Bell size={18} color="#475569" />
              </IconButton>
              <Button variant="outlined" startIcon={<Eye size={16} />} sx={{ borderColor: "#D1D5DB" }}>
                View History
              </Button>
              <Button variant="contained" startIcon={<Plus size={16} />} sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
                Create Role
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ display: "flex", flex: 1, minHeight: 0 }}>
          <Box sx={{ width: 360, bgcolor: "#FFFFFF", borderRight: "1px solid #E5E7EB", p: 3, overflowY: "auto" }}>
            <Box sx={{ mb: 3 }}>
              <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>
                Roles
              </Typography>
              <TextField
                fullWidth
                placeholder="Search roles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={16} color="#94A3B8" />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            <Stack spacing={2}>
              {roles.map((role) => (
                <Card
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  sx={{
                    borderRadius: 2,
                    border: selectedRole === role.id ? "1px solid #BFDBFE" : "1px solid #E5E7EB",
                    bgcolor: selectedRole === role.id ? "#EFF6FF" : "#FFFFFF",
                    cursor: "pointer",
                    "&:hover": { bgcolor: "#F9FAFB" },
                  }}
                >
                  <CardContent sx={{ p: 2.5 }}>
                    <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={2} sx={{ mb: 1.5 }}>
                      <Box>
                        <Typography fontWeight={700} color="#111827">
                          {role.name}
                        </Typography>
                        <Chip
                          label={role.type}
                          size="small"
                          sx={{
                            mt: 0.5,
                            bgcolor: role.type === "SYSTEM" ? "#FEE2E2" : "#DBEAFE",
                            color: role.type === "SYSTEM" ? "#B91C1C" : "#1D4ED8",
                            fontWeight: 600,
                          }}
                        />
                      </Box>
                      <IconButton size="small" sx={{ bgcolor: "#F3F4F6" }}>
                        <Copy size={14} />
                      </IconButton>
                    </Stack>
                    <Typography variant="body2" color="#6B7280" sx={{ mb: 1.5 }}>
                      {role.description}
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <User size={14} color="#64748B" />
                      <Typography variant="caption" color="#6B7280">
                        {role.userCount} users
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Box>

          <Box sx={{ flex: 1, p: 4, overflowY: "auto" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h6" fontWeight={700} color="#111827">
                  Permission Matrix
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  {selectedRoleData?.name} Role
                </Typography>
              </Box>
              <Button variant="outlined" startIcon={<RotateCw size={16} />} sx={{ borderColor: "#D1D5DB" }}>
                Reset to Default
              </Button>
            </Stack>

            <Card sx={{ borderRadius: 2, border: "1px solid #E5E7EB" }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: "#F9FAFB" }}>
                    <TableCell sx={{ fontWeight: 700, color: "#111827" }}>Feature</TableCell>
                    {permissionKeys.map((perm) => (
                      <TableCell key={perm} align="center" sx={{ fontWeight: 700, color: "#111827" }}>
                        {perm}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={6} sx={{ bgcolor: "#F9FAFB" }}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <User size={16} color="#475569" />
                        <Typography variant="body2" fontWeight={700} color="#374151">
                          USER MANAGEMENT
                        </Typography>
                      </Stack>
                    </TableCell>
                  </TableRow>
                  <TableRow hover>
                    <TableCell>Users</TableCell>
                    {permissionKeys.map((perm) => (
                      <TableCell key={perm} align="center">
                        <Checkbox
                          checked={permissions["Users"]?.[perm]}
                          onChange={() => togglePermission("Users", perm)}
                          color="primary"
                        />
                      </TableCell>
                    ))}
                  </TableRow>
                  <TableRow hover>
                    <TableCell>Roles</TableCell>
                    {permissionKeys.map((perm) => (
                      <TableCell key={perm} align="center">
                        <Checkbox
                          checked={permissions["Roles"]?.[perm]}
                          onChange={() => togglePermission("Roles", perm)}
                          color="primary"
                        />
                      </TableCell>
                    ))}
                  </TableRow>
                </TableBody>
              </Table>
            </Card>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
