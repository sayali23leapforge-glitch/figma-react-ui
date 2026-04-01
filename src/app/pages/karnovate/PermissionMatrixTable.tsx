import {
  Shield,
  Users,
  Key,
  AlertTriangle,
  Download,
  Filter,
  Maximize2,
  Crown,
  User,
  Eye,
  Bell,
  Check,
  Minus,
  X,
  MoreHorizontal,
} from "lucide-react";
import {
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  IconButton,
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
import { Link as RouterLink } from "react-router";

export function PermissionMatrixTable() {
  const stats = [
    { icon: Users, iconBg: "#DBEAFE", iconColor: "#2563EB", value: "12", label: "Active Roles" },
    { icon: Key, iconBg: "#DCFCE7", iconColor: "#16A34A", value: "156", label: "Permissions" },
    { icon: Users, iconBg: "#EDE9FE", iconColor: "#7C3AED", value: "1,247", label: "Users Assigned" },
    { icon: AlertTriangle, iconBg: "#FFEDD5", iconColor: "#EA580C", value: "3", label: "Conflicts" },
  ];

  const permissions = [
    "User Management",
    "Tenant Management",
    "Role Management",
    "Security Policies",
    "Audit Logs",
    "Reports",
    "System Config",
    "Actions",
  ];

  const roles = [
    {
      name: "Super Admin",
      type: "Full system access",
      icon: Crown,
      iconBg: "#FEE2E2",
      iconColor: "#DC2626",
      permissions: [
        { type: "full", color: "#22C55E" },
        { type: "full", color: "#22C55E" },
        { type: "full", color: "#22C55E" },
        { type: "full", color: "#22C55E" },
        { type: "full", color: "#22C55E" },
        { type: "full", color: "#22C55E" },
        { type: "full", color: "#22C55E" },
        { type: "dots", color: "#D1D5DB" },
      ],
    },
    {
      name: "Admin",
      type: "Administrative access",
      icon: Shield,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      permissions: [
        { type: "full", color: "#22C55E" },
        { type: "full", color: "#22C55E" },
        { type: "partial", color: "#EAB308" },
        { type: "full", color: "#22C55E" },
        { type: "full", color: "#22C55E" },
        { type: "full", color: "#22C55E" },
        { type: "none", color: "#EF4444" },
        { type: "dots", color: "#D1D5DB" },
      ],
    },
    {
      name: "User Manager",
      type: "User management only",
      icon: Users,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      permissions: [
        { type: "full", color: "#22C55E" },
        { type: "none", color: "#EF4444" },
        { type: "none", color: "#EF4444" },
        { type: "none", color: "#EF4444" },
        { type: "partial", color: "#EAB308" },
        { type: "partial", color: "#EAB308" },
        { type: "none", color: "#EF4444" },
        { type: "dots", color: "#D1D5DB" },
      ],
    },
    {
      name: "Viewer",
      type: "Read-only access",
      icon: Eye,
      iconBg: "#EDE9FE",
      iconColor: "#7C3AED",
      permissions: [
        { type: "partial", color: "#EAB308" },
        { type: "partial", color: "#EAB308" },
        { type: "partial", color: "#EAB308" },
        { type: "none", color: "#EF4444" },
        { type: "partial", color: "#EAB308" },
        { type: "partial", color: "#EAB308" },
        { type: "none", color: "#EF4444" },
        { type: "dots", color: "#D1D5DB" },
      ],
    },
    {
      name: "Basic User",
      type: "Limited access",
      icon: User,
      iconBg: "#FFEDD5",
      iconColor: "#EA580C",
      permissions: [
        { type: "none", color: "#EF4444" },
        { type: "none", color: "#EF4444" },
        { type: "none", color: "#EF4444" },
        { type: "none", color: "#EF4444" },
        { type: "none", color: "#EF4444" },
        { type: "none", color: "#EF4444" },
        { type: "none", color: "#EF4444" },
        { type: "dots", color: "#D1D5DB" },
      ],
    },
  ];

  const recentChanges = [
    {
      icon: Shield,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      title: "Admin role updated",
      description: "2 hours ago by Michael Chen",
    },
    {
      icon: Users,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      title: "New role created: Content Editor",
      description: "5 hours ago by Sarah Johnson",
    },
    {
      icon: AlertTriangle,
      iconBg: "#FEF9C3",
      iconColor: "#CA8A04",
      title: "Permission conflict resolved",
      description: "Yesterday by System",
    },
  ];

  const renderPermissionIcon = (type: string, color: string) => {
    if (type === "dots") {
      return (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <MoreHorizontal size={16} color="#9CA3AF" />
        </Box>
      );
    }

    const iconProps = { size: 14, color: "#FFFFFF" };
    const icon = type === "full" ? <Check {...iconProps} /> : type === "partial" ? <Minus {...iconProps} /> : <X {...iconProps} />;

    return (
      <Box sx={{ width: 24, height: 24, bgcolor: color, borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto" }}>
        {icon}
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
              <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="#2563EB">
                IAM
              </Link>
              <Link component={RouterLink} to="/karnovate/roles" underline="hover" color="#2563EB">
                Roles & Permissions
              </Link>
              <Typography color="#111827">Permission Matrix</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ position: "relative" }}>
              <Badge badgeContent={3} color="error">
                <IconButton sx={{ border: "1px solid #E5E7EB" }}>
                  <Bell size={18} />
                </IconButton>
              </Badge>
            </Box>
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              New Role
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" fontWeight={700} color="#111827" sx={{ mb: 0.5 }}>
            Permission Matrix
          </Typography>
          <Typography variant="body2" color="#6B7280">
            Manage role-based permissions across all system modules
          </Typography>
        </Box>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
          <TextField placeholder="Search roles..." sx={{ maxWidth: 360, flex: 1 }} />
          <Button variant="outlined">All Modules</Button>
        </Stack>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
          <Card sx={{ flex: 2, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
                <Typography variant="h6" fontWeight={600} color="#111827">
                  Role Permission Matrix
                </Typography>
                <Stack direction="row" spacing={1}>
                  <IconButton sx={{ border: "1px solid #E5E7EB" }}>
                    <Download size={16} />
                  </IconButton>
                  <IconButton sx={{ border: "1px solid #E5E7EB" }}>
                    <Filter size={16} />
                  </IconButton>
                  <IconButton sx={{ border: "1px solid #E5E7EB" }}>
                    <Maximize2 size={16} />
                  </IconButton>
                </Stack>
              </Stack>

              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 600, color: "#374151" }}>Role / Permission</TableCell>
                    {permissions.map((permission) => (
                      <TableCell key={permission} align="center" sx={{ fontWeight: 600, color: "#374151" }}>
                        <Typography variant="caption">{permission}</Typography>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {roles.map((role) => {
                    const Icon = role.icon;
                    return (
                      <TableRow key={role.name} hover>
                        <TableCell>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Box sx={{ bgcolor: role.iconBg, p: 1, borderRadius: 2 }}>
                              <Icon size={18} color={role.iconColor} />
                            </Box>
                            <Box>
                              <Typography fontWeight={600} color="#111827">
                                {role.name}
                              </Typography>
                              <Typography variant="caption" color="#6B7280">
                                {role.type}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        {role.permissions.map((permission, permIndex) => (
                          <TableCell key={`${role.name}-${permIndex}`} align="center">
                            {renderPermissionIcon(permission.type, permission.color)}
                          </TableCell>
                        ))}
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>

              <Box sx={{ mt: 3, pt: 3, borderTop: "1px solid #E5E7EB" }}>
                <Typography fontWeight={600} color="#111827" sx={{ mb: 2 }}>
                  Permission Legend
                </Typography>
                <Stack spacing={1}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ width: 16, height: 16, bgcolor: "#22C55E", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Check size={10} color="#FFFFFF" />
                    </Box>
                    <Typography variant="body2" color="#374151">
                      Full Access - Create, Read, Update, Delete
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ width: 16, height: 16, bgcolor: "#EAB308", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Minus size={10} color="#FFFFFF" />
                    </Box>
                    <Typography variant="body2" color="#374151">
                      Read Only - View permissions only
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ width: 16, height: 16, bgcolor: "#EF4444", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <X size={10} color="#FFFFFF" />
                    </Box>
                    <Typography variant="body2" color="#374151">
                      No Access - Permission denied
                    </Typography>
                  </Stack>
                </Stack>
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 2 }}>
                Recent Changes
              </Typography>
              <Stack spacing={2}>
                {recentChanges.map((change) => {
                  const Icon = change.icon;
                  return (
                    <Box key={change.title} sx={{ p: 2, bgcolor: "#F9FAFB", borderRadius: 2, display: "flex", gap: 2, alignItems: "flex-start" }}>
                      <Box sx={{ bgcolor: change.iconBg, p: 1, borderRadius: 2 }}>
                        <Icon size={16} color={change.iconColor} />
                      </Box>
                      <Box>
                        <Typography variant="body2" fontWeight={600} color="#111827">
                          {change.title}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          {change.description}
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </Box>
  );
}
