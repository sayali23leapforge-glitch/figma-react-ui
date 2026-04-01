import {
  Users,
  Key,
  Layers,
  CheckCircle,
  FileText,
  BarChart3,
  Settings,
  Crown,
  UserCog,
  Eye,
} from "lucide-react";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  FormControl,
  Link,
  MenuItem,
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
import { Link as RouterLink } from "react-router";

export function PermissionMatrixDetailed() {
  const stats = [
    { icon: Users, label: "Total Roles", value: "12", badge: "Active", badgeBg: "#DCFCE7", badgeColor: "#166534" },
    { icon: Key, label: "Permissions", value: "87", badge: "Updated", badgeBg: "#DBEAFE", badgeColor: "#1D4ED8" },
    { icon: Layers, label: "Categories", value: "18", badge: "8 Groups", badgeBg: "#FFEDD5", badgeColor: "#9A3412" },
    { icon: CheckCircle, label: "Assignments", value: "1,044", badge: "98%", badgeBg: "#DCFCE7", badgeColor: "#166534" },
  ];

  const roles = [
    { id: "super-admin", name: "Super Admin", type: "System", icon: Crown, color: "#FEE2E2", iconColor: "#DC2626" },
    { id: "admin", name: "Admin", type: "System", icon: Users, color: "#DBEAFE", iconColor: "#2563EB" },
    { id: "editor", name: "Editor", type: "Custom", icon: FileText, color: "#EDE9FE", iconColor: "#7C3AED" },
    { id: "viewer", name: "Viewer", type: "Custom", icon: Eye, color: "#DCFCE7", iconColor: "#16A34A" },
    { id: "analyst", name: "Analyst", type: "Custom", icon: BarChart3, color: "#FFEDD5", iconColor: "#EA580C" },
    { id: "support", name: "Support", type: "Custom", icon: UserCog, color: "#CCFBF1", iconColor: "#0D9488" },
  ];

  const permissionCategories = [
    {
      id: "user-management",
      name: "User Management",
      icon: Users,
      permissionCount: 8,
      permissions: [
        { id: "view-users", name: "View Users", description: "Can view user list", superAdmin: true, admin: true, editor: true, viewer: true, analyst: false, support: true },
        { id: "create-users", name: "Create Users", description: "Can create new users", superAdmin: true, admin: true, editor: false, viewer: false, analyst: false, support: false },
        { id: "edit-users", name: "Edit Users", description: "Can modify user data", superAdmin: true, admin: true, editor: true, viewer: false, analyst: false, support: false },
        { id: "delete-users", name: "Delete Users", description: "Can remove users", superAdmin: true, admin: true, editor: false, viewer: false, analyst: false, support: false },
      ],
    },
    {
      id: "content-management",
      name: "Content Management",
      icon: FileText,
      permissionCount: 6,
      permissions: [
        { id: "view-content", name: "View Content", description: "Can view all content", superAdmin: true, admin: true, editor: true, viewer: true, analyst: true, support: false },
        { id: "create-content", name: "Create Content", description: "Can create new content", superAdmin: true, admin: true, editor: true, viewer: false, analyst: false, support: false },
        { id: "publish-content", name: "Publish Content", description: "Can publish to live", superAdmin: true, admin: true, editor: false, viewer: false, analyst: false, support: false },
      ],
    },
    {
      id: "analytics-reports",
      name: "Analytics & Reports",
      icon: BarChart3,
      permissionCount: 5,
      permissions: [
        { id: "view-analytics", name: "View Analytics", description: "Can view dashboards", superAdmin: true, admin: true, editor: false, viewer: false, analyst: true, support: false },
        { id: "export-reports", name: "Export Reports", description: "Can download reports", superAdmin: true, admin: true, editor: false, viewer: false, analyst: true, support: false },
      ],
    },
  ];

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
              <Link component={RouterLink} to="/karnovate/roles" underline="hover" color="inherit">
                Roles & Permissions
              </Link>
              <Typography color="#111827">Matrix</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined">Export</Button>
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              Save Changes
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => {
            const StatIcon = stat.icon;
            return (
              <Card key={stat.label} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                    <Box sx={{ bgcolor: "#DBEAFE", p: 1.5, borderRadius: 2 }}>
                      <StatIcon size={24} color="#2563EB" />
                    </Box>
                    <Chip label={stat.badge} size="small" sx={{ bgcolor: stat.badgeBg, color: stat.badgeColor, fontWeight: 600 }} />
                  </Stack>
                  <Typography variant="h4" fontWeight={700} color="#111827">
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" color="#6B7280">
                    {stat.label}
                  </Typography>
                </CardContent>
              </Card>
            );
          })}
        </Stack>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
              <TextField fullWidth placeholder="Search roles or permissions..." />
              <FormControl sx={{ minWidth: 180 }}>
                <Select defaultValue="all-categories">
                  <MenuItem value="all-categories">All Categories</MenuItem>
                  <MenuItem value="user-management">User Management</MenuItem>
                  <MenuItem value="content">Content</MenuItem>
                  <MenuItem value="analytics">Analytics</MenuItem>
                </Select>
              </FormControl>
              <FormControl sx={{ minWidth: 180 }}>
                <Select defaultValue="all-tenants">
                  <MenuItem value="all-tenants">All Tenants</MenuItem>
                  <MenuItem value="acme">Acme Corp</MenuItem>
                  <MenuItem value="techno">TechnoLogic</MenuItem>
                </Select>
              </FormControl>
              <Button variant="outlined" startIcon={<Settings size={16} />}>
                Filters
              </Button>
              <Button variant="outlined">Reset</Button>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: "#F9FAFB" }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, fontSize: 12, letterSpacing: 0.5 }}>
                    <Checkbox />
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 12, letterSpacing: 0.5 }}>
                    Permission
                  </TableCell>
                  {roles.map((role) => {
                    const Icon = role.icon;
                    return (
                      <TableCell key={role.id} align="center">
                        <Stack alignItems="center" spacing={1}>
                          <Box sx={{ bgcolor: role.color, p: 1, borderRadius: 2 }}>
                            <Icon size={18} color={role.iconColor} />
                          </Box>
                          <Typography variant="caption" fontWeight={600} color="#111827">
                            {role.name}
                          </Typography>
                          <Chip label={role.type} size="small" sx={{ fontSize: 10 }} />
                        </Stack>
                      </TableCell>
                    );
                  })}
                </TableRow>
              </TableHead>
              <TableBody>
                {permissionCategories.map((category) => {
                  const CategoryIcon = category.icon;
                  return (
                    <React.Fragment key={category.id}>
                      <TableRow sx={{ bgcolor: "#F9FAFB" }}>
                        <TableCell colSpan={roles.length + 2}>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <CategoryIcon size={18} color="#6B7280" />
                            <Typography fontWeight={600} color="#111827">
                              {category.name}
                            </Typography>
                            <Chip label={`${category.permissionCount} permissions`} size="small" sx={{ bgcolor: "#F3F4F6", color: "#374151" }} />
                          </Stack>
                        </TableCell>
                      </TableRow>
                      {category.permissions.map((permission) => (
                        <TableRow key={permission.id} hover>
                          <TableCell>
                            <Checkbox />
                          </TableCell>
                          <TableCell>
                            <Typography fontWeight={600} color="#111827">
                              {permission.name}
                            </Typography>
                            <Typography variant="body2" color="#6B7280">
                              {permission.description}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Checkbox checked={permission.superAdmin} />
                          </TableCell>
                          <TableCell align="center">
                            <Checkbox checked={permission.admin} />
                          </TableCell>
                          <TableCell align="center">
                            <Checkbox checked={permission.editor} />
                          </TableCell>
                          <TableCell align="center">
                            <Checkbox checked={permission.viewer} />
                          </TableCell>
                          <TableCell align="center">
                            <Checkbox checked={permission.analyst} />
                          </TableCell>
                          <TableCell align="center">
                            <Checkbox checked={permission.support} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </React.Fragment>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </Box>
    </Box>
  );
}
