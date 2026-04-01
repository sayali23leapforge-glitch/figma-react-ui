import { Users, Crown, UserCog, Eye } from "lucide-react";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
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

export function PermissionMatrixSimplified() {
  const roles = [
    { id: "super-admin", name: "SUPER ADMIN", icon: Crown, color: "#DC2626", bg: "#FEE2E2" },
    { id: "admin", name: "ADMIN", icon: Users, color: "#2563EB", bg: "#DBEAFE" },
    { id: "manager", name: "MANAGER", icon: UserCog, color: "#16A34A", bg: "#DCFCE7" },
    { id: "user", name: "USER", icon: Users, color: "#7C3AED", bg: "#EDE9FE" },
    { id: "viewer", name: "VIEWER", icon: Eye, color: "#4B5563", bg: "#F3F4F6" },
  ];

  const permissions = [
    {
      category: "User Management",
      items: [
        { name: "Create Users", superAdmin: true, admin: true, manager: true, user: false, viewer: false },
        { name: "Edit Users", superAdmin: true, admin: true, manager: true, user: false, viewer: false },
        { name: "Delete Users", superAdmin: true, admin: true, manager: false, user: false, viewer: false },
        { name: "View Users", superAdmin: true, admin: true, manager: true, user: true, viewer: true },
      ],
    },
    {
      category: "Roles & Permissions",
      items: [
        { name: "Manage Roles", superAdmin: true, admin: true, manager: false, user: false, viewer: false },
        { name: "Assign Permissions", superAdmin: true, admin: true, manager: false, user: false, viewer: false },
      ],
    },
    {
      category: "System Settings",
      items: [
        { name: "Security Policies", superAdmin: true, admin: false, manager: false, user: false, viewer: false },
        { name: "Audit Logs", superAdmin: true, admin: true, manager: true, user: false, viewer: false },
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
              <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="inherit">
                IAM
              </Link>
              <Link component={RouterLink} to="/karnovate/roles" underline="hover" color="inherit">
                Roles & Permissions
              </Link>
              <Typography color="#111827">Permission Matrix</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined">Export</Button>
            <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
              Save Changes
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", px: 4, py: 4 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 0.5 }}>
            Permission Matrix
          </Typography>
          <Typography variant="body2" color="#6B7280">
            Configure role-based permissions across all features and resource
          </Typography>
        </Box>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
              <TextField fullWidth placeholder="Search permissions..." />
              <Button variant="outlined">All Categories</Button>
              <Typography variant="body2" color="#6B7280">
                3 changes pending
              </Typography>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", overflow: "hidden" }}>
          <Table>
            <TableHead sx={{ bgcolor: "#F9FAFB" }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 600, color: "#6B7280" }}>FEATURE / PERMISSION</TableCell>
                {roles.map((role) => {
                  const Icon = role.icon;
                  return (
                    <TableCell key={role.id} align="center">
                      <Stack alignItems="center" spacing={1}>
                        <Box sx={{ bgcolor: role.bg, p: 1, borderRadius: 2 }}>
                          <Icon size={18} color={role.color} />
                        </Box>
                        <Typography variant="caption" fontWeight={700} color="#111827">
                          {role.name}
                        </Typography>
                      </Stack>
                    </TableCell>
                  );
                })}
              </TableRow>
            </TableHead>
            <TableBody>
              {permissions.map((section) => (
                <React.Fragment key={section.category}>
                  <TableRow sx={{ bgcolor: "#F5F3FF" }}>
                    <TableCell colSpan={roles.length + 1}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Users size={18} color="#7C3AED" />
                        <Typography fontWeight={600} color="#111827">
                          {section.category}
                        </Typography>
                      </Stack>
                    </TableCell>
                  </TableRow>
                  {section.items.map((item) => (
                    <TableRow key={item.name} hover>
                      <TableCell sx={{ color: "#111827" }}>{item.name}</TableCell>
                      <TableCell align="center">
                        <Checkbox checked={item.superAdmin} />
                      </TableCell>
                      <TableCell align="center">
                        <Checkbox checked={item.admin} />
                      </TableCell>
                      <TableCell align="center">
                        <Checkbox checked={item.manager} />
                      </TableCell>
                      <TableCell align="center">
                        <Checkbox checked={item.user} />
                      </TableCell>
                      <TableCell align="center">
                        <Checkbox checked={item.viewer} />
                      </TableCell>
                    </TableRow>
                  ))}
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mt: 3 }}>
          <Typography variant="body2" color="#6B7280">
            Last updated: 2 hours ago by Michael Chen
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined">Reset Changes</Button>
            <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
              Save Changes
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
