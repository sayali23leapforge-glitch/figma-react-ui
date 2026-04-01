import { Shield, Users, Crown, Eye, BarChart3, AlertCircle, CheckCircle, XCircle, Download, Filter, Maximize2 } from "lucide-react";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Link,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function RolePermissionMatrix() {
  const stats = [
    { label: "Active Roles", value: "12", color: "#2563EB", bg: "#EFF6FF" },
    { label: "Permissions", value: "156", color: "#16A34A", bg: "#ECFDF3" },
    { label: "Users Assigned", value: "1,247", color: "#7C3AED", bg: "#F5F3FF" },
    { label: "Conflicts", value: "3", color: "#EA580C", bg: "#FFF7ED" },
  ];

  const roles = [
    { id: "super-admin", name: "Super Admin", description: "Full system access", icon: Crown, iconBg: "#FEE2E2", iconColor: "#DC2626" },
    { id: "admin", name: "Admin", description: "Administrative access", icon: Shield, iconBg: "#DBEAFE", iconColor: "#2563EB" },
    { id: "user-manager", name: "User Manager", description: "User management only", icon: Users, iconBg: "#DCFCE7", iconColor: "#16A34A" },
    { id: "security-officer", name: "Security Officer", description: "Security & audit access", icon: Shield, iconBg: "#EDE9FE", iconColor: "#7C3AED" },
    { id: "analyst", name: "Analyst", description: "Reports & analytics", icon: BarChart3, iconBg: "#FFEDD5", iconColor: "#EA580C" },
    { id: "viewer", name: "Viewer", description: "Read-only access", icon: Eye, iconBg: "#F3F4F6", iconColor: "#6B7280" },
  ];

  const permissions = [
    { id: "user-management", name: "User Management" },
    { id: "tenant-management", name: "Tenant Management" },
    { id: "role-management", name: "Role Management" },
    { id: "security-policies", name: "Security Policies" },
    { id: "audit-logs", name: "Audit Logs" },
    { id: "reports", name: "Reports" },
    { id: "system-config", name: "System Config" },
    { id: "api-access", name: "API Access" },
  ];

  const accessMatrix = {
    "super-admin": ["full", "full", "full", "full", "full", "full", "full", "full"],
    admin: ["full", "full", "read", "full", "full", "full", "none", "none"],
    "user-manager": ["full", "none", "none", "none", "read", "read", "none", "none"],
    "security-officer": ["read", "read", "none", "full", "full", "full", "none", "none"],
    analyst: ["read", "read", "none", "none", "read", "full", "none", "none"],
    viewer: ["read", "read", "read", "read", "read", "read", "none", "none"],
  } as const;

  const getAccessIcon = (level: string) => {
    if (level === "full") {
      return (
        <Box sx={{ width: 28, height: 28, bgcolor: "#22C55E", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CheckCircle size={16} color="#FFFFFF" />
        </Box>
      );
    }
    if (level === "read") {
      return (
        <Box sx={{ width: 28, height: 28, bgcolor: "#EAB308", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <AlertCircle size={16} color="#FFFFFF" />
        </Box>
      );
    }
    return (
      <Box sx={{ width: 28, height: 28, bgcolor: "#EF4444", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <XCircle size={16} color="#FFFFFF" />
      </Box>
    );
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="#111827">
              Permission Matrix
            </Typography>
            <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="inherit">
                IAM
              </Link>
              <Link component={RouterLink} to="/karnovate/roles" underline="hover" color="inherit">
                Roles & Permissions
              </Link>
              <Typography color="#111827">Permission Matrix</Typography>
            </Breadcrumbs>
          </Box>
          <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
            New Role
          </Button>
        </Stack>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 0.5 }}>
            Permission Matrix
          </Typography>
          <Typography variant="body2" color="#6B7280">
            Manage role-based permissions across all system modules
          </Typography>
        </Box>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => (
            <Card key={stat.label} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB", bgcolor: stat.bg }}>
              <CardContent>
                <Typography variant="h4" fontWeight={700} color="#111827">
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
              <TextField fullWidth placeholder="Search roles..." />
              <Select defaultValue="all-modules" sx={{ minWidth: 180 }}>
                <MenuItem value="all-modules">All Modules</MenuItem>
                <MenuItem value="iam">IAM</MenuItem>
                <MenuItem value="hrm">HRM</MenuItem>
              </Select>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent sx={{ borderBottom: "1px solid #E5E7EB" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
              <Typography fontWeight={700} color="#111827">
                Role Permission Matrix
              </Typography>
              <Stack direction="row" spacing={1}>
                <Button variant="outlined" startIcon={<Download size={16} />}>
                  Export
                </Button>
                <Button variant="outlined" startIcon={<Filter size={16} />}>
                  Filter
                </Button>
                <Button variant="outlined">
                  <Maximize2 size={16} />
                </Button>
              </Stack>
            </Stack>
          </CardContent>
          <CardContent sx={{ p: 0 }}>
            <Box sx={{ overflowX: "auto" }}>
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ position: "sticky", left: 0, bgcolor: "#F9FAFB", zIndex: 1, fontWeight: 600, color: "#6B7280" }}>
                      Role / Permission
                    </TableCell>
                    {permissions.map((permission) => (
                      <TableCell key={permission.id} align="center" sx={{ fontWeight: 600, color: "#6B7280" }}>
                        {permission.name}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {roles.map((role) => {
                    const Icon = role.icon;
                    return (
                      <TableRow key={role.id} hover>
                        <TableCell sx={{ position: "sticky", left: 0, bgcolor: "#FFFFFF", zIndex: 1 }}>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Box sx={{ bgcolor: role.iconBg, p: 1, borderRadius: 2 }}>
                              <Icon size={18} color={role.iconColor} />
                            </Box>
                            <Box>
                              <Typography fontWeight={600} color="#111827">
                                {role.name}
                              </Typography>
                              <Typography variant="body2" color="#6B7280">
                                {role.description}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        {accessMatrix[role.id].map((level, idx) => (
                          <TableCell key={idx} align="center">
                            {getAccessIcon(level)}
                          </TableCell>
                        ))}
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </Box>
          </CardContent>
          <CardContent sx={{ bgcolor: "#F9FAFB", borderTop: "1px solid #E5E7EB" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
              <Typography fontWeight={700} color="#111827">
                Permission Legend
              </Typography>
              <Stack direction="row" spacing={2} alignItems="center">
                <Stack direction="row" spacing={1} alignItems="center">
                  <Box sx={{ width: 20, height: 20, bgcolor: "#22C55E", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <CheckCircle size={12} color="#FFFFFF" />
                  </Box>
                  <Typography variant="body2" color="#374151">
                    Full Access
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Box sx={{ width: 20, height: 20, bgcolor: "#EAB308", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <AlertCircle size={12} color="#FFFFFF" />
                  </Box>
                  <Typography variant="body2" color="#374151">
                    Read Only
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Box sx={{ width: 20, height: 20, bgcolor: "#EF4444", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <XCircle size={12} color="#FFFFFF" />
                  </Box>
                  <Typography variant="body2" color="#374151">
                    No Access
                  </Typography>
                </Stack>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
