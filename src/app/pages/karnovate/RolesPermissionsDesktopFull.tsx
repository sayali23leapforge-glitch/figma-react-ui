import { Fragment, useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  User, Plus, Search, ChevronDown, Settings, Server, Shield,
  FileText, Activity, RotateCw, Download, Eye, Copy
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

export function RolesPermissionsDesktopFull() {
  const [changesCount] = useState(3);

  const roles = [
    { id: "super-admin", name: "Super Admin", type: "System", desc: "Full system access and control", users: 2 },
    { id: "admin", name: "Admin", type: "System", desc: "Administrative access with limitations", users: 15 },
    { id: "manager", name: "Manager", type: "Custom", desc: "Team and project management", users: 45 },
    { id: "editor", name: "Editor", type: "Custom", desc: "Content creation and editing", users: 78 },
    { id: "viewer", name: "Viewer", type: "System", desc: "Read-only access", users: 107 },
  ];

  const permissions = {
    "USER MANAGEMENT": [
      { name: "Users", view: true, create: true, update: true, delete: true, admin: true },
      { name: "Roles", view: true, create: true, update: true, delete: true, admin: true },
      { name: "Groups", view: true, create: true, update: true, delete: true, admin: true },
    ],
    "SYSTEM SETTINGS": [
      { name: "Security Policies", view: true, create: true, update: true, delete: true, admin: true },
      { name: "Audit Logs", view: true, create: false, update: false, delete: false, admin: true },
      { name: "System Configuration", view: true, create: false, update: true, delete: false, admin: true },
    ],
    "CONTENT MANAGEMENT": [
      { name: "Documents", view: true, create: true, update: true, delete: true, admin: false },
      { name: "Media Files", view: true, create: true, update: true, delete: false, admin: false },
      { name: "Templates", view: true, create: false, update: true, delete: false, admin: false },
    ],
    "ANALYTICS": [
      { name: "Reports", view: true, create: true, update: false, delete: false, admin: true },
      { name: "Dashboards", view: true, create: false, update: false, delete: false, admin: false },
    ],
  };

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

          <Typography variant="caption" color="#64748B" fontWeight={700} sx={{ px: 3, pt: 3, pb: 1, letterSpacing: 1 }}>
            CORE MANAGEMENT
          </Typography>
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
            <ChevronDown size={16} style={{ marginLeft: "auto", transform: "rotate(180deg)" }} />
          </Box>
          <Box sx={{ ml: 4, mt: 1 }}>
            <Stack spacing={0.5}>
              <Link component={RouterLink} to="/karnovate/roles/management" underline="none" color="#CBD5F5" sx={{ px: 2, py: 1 }}>
                Role Management
              </Link>
              <Link
                component={RouterLink}
                to="/karnovate/roles/matrix"
                underline="none"
                color="#FFFFFF"
                sx={{ px: 2, py: 1, bgcolor: "#334155", borderRadius: 2 }}
              >
                Permission Matrix
              </Link>
              <Link component={RouterLink} to="/karnovate/roles/policies" underline="none" color="#CBD5F5" sx={{ px: 2, py: 1 }}>
                Access Policies
              </Link>
            </Stack>
          </Box>

          <Box
            component={RouterLink}
            to="/karnovate/products"
            sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}
          >
            <Settings size={18} />
            <Typography variant="body2">Products & Apps</Typography>
          </Box>

          <Typography variant="caption" color="#64748B" fontWeight={700} sx={{ px: 3, pt: 3, pb: 1, letterSpacing: 1 }}>
            SECURITY
          </Typography>
          <Box
            component={RouterLink}
            to="/karnovate/audit"
            sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}
          >
            <FileText size={18} />
            <Typography variant="body2">Audit Logs</Typography>
            <Box sx={{ width: 8, height: 8, bgcolor: "#EF4444", borderRadius: "50%", ml: "auto" }} />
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
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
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
            <Stack direction="row" spacing={2}>
              <Button variant="outlined" startIcon={<Download size={16} />} sx={{ borderColor: "#D1D5DB" }}>
                Export
              </Button>
              <Button variant="contained" startIcon={<Plus size={16} />} sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
                Create Role
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ display: "flex", flex: 1, minHeight: 0 }}>
          <Box sx={{ width: 320, bgcolor: "#FFFFFF", borderRight: "1px solid #E5E7EB", p: 3, overflowY: "auto" }}>
            <Box sx={{ mb: 3 }}>
              <Typography fontWeight={700} color="#111827">
                Roles
              </Typography>
              <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>
                8 total
              </Typography>
              <TextField
                fullWidth
                placeholder="Search roles..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={16} color="#94A3B8" />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            <Typography variant="caption" fontWeight={700} color="#6B7280" sx={{ textTransform: "uppercase", letterSpacing: 1 }}>
              System Roles
            </Typography>
            <Stack spacing={2} sx={{ mt: 2, mb: 3 }}>
              {roles.filter((r) => r.type === "System").map((role) => (
                <Card key={role.id} sx={{ borderRadius: 2, border: "1px solid #E5E7EB", bgcolor: "#EFF6FF" }}>
                  <CardContent sx={{ p: 2 }}>
                    <Stack direction="row" justifyContent="space-between" spacing={2} sx={{ mb: 1 }}>
                      <Box sx={{ flex: 1 }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography fontWeight={700} color="#111827" variant="body2">
                            {role.name}
                          </Typography>
                          <Chip label="System" size="small" sx={{ bgcolor: "#FEE2E2", color: "#B91C1C", fontWeight: 600 }} />
                        </Stack>
                        <Typography variant="caption" color="#6B7280">
                          {role.desc}
                        </Typography>
                      </Box>
                      <IconButton size="small" sx={{ bgcolor: "#F3F4F6" }}>
                        <Copy size={14} />
                      </IconButton>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <User size={14} color="#64748B" />
                      <Typography variant="caption" color="#6B7280">
                        {role.users} users
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>

            <Typography variant="caption" fontWeight={700} color="#6B7280" sx={{ textTransform: "uppercase", letterSpacing: 1 }}>
              Custom Roles
            </Typography>
            <Stack spacing={2} sx={{ mt: 2 }}>
              {roles.filter((r) => r.type === "Custom").map((role) => (
                <Card key={role.id} sx={{ borderRadius: 2, border: "1px solid #E5E7EB", "&:hover": { bgcolor: "#F9FAFB" } }}>
                  <CardContent sx={{ p: 2 }}>
                    <Stack direction="row" justifyContent="space-between" spacing={2} sx={{ mb: 1 }}>
                      <Box sx={{ flex: 1 }}>
                        <Typography fontWeight={700} color="#111827" variant="body2">
                          {role.name}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          {role.desc}
                        </Typography>
                      </Box>
                      <IconButton size="small" sx={{ bgcolor: "#F3F4F6" }}>
                        <Copy size={14} />
                      </IconButton>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <User size={14} color="#64748B" />
                      <Typography variant="caption" color="#6B7280">
                        {role.users} users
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
                  Permissions Matrix
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  Configure permissions for Super Admin role
                </Typography>
              </Box>
              <Button variant="outlined" startIcon={<RotateCw size={16} />} sx={{ borderColor: "#D1D5DB" }}>
                Reset to Default
              </Button>
            </Stack>

            <Card sx={{ borderRadius: 2, border: "1px solid #E5E7EB", mb: 3 }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: "#F9FAFB" }}>
                    <TableCell sx={{ fontWeight: 700, color: "#374151", textTransform: "uppercase", fontSize: 12 }}>
                      Feature
                    </TableCell>
                    {["View", "Create", "Update", "Delete", "Admin"].map((label) => (
                      <TableCell key={label} align="center" sx={{ fontWeight: 700, color: "#374151", textTransform: "uppercase", fontSize: 12 }}>
                        {label}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {Object.entries(permissions).map(([section, items]) => (
                    <Fragment key={section}>
                      <TableRow>
                        <TableCell colSpan={6} sx={{ bgcolor: "#F9FAFB", fontWeight: 700, textTransform: "uppercase", fontSize: 12, color: "#6B7280" }}>
                          {section}
                        </TableCell>
                      </TableRow>
                      {items.map((item) => (
                        <TableRow key={item.name} hover>
                          <TableCell sx={{ color: "#111827" }}>{item.name}</TableCell>
                          <TableCell align="center">
                            <Checkbox checked={item.view} onChange={() => undefined} />
                          </TableCell>
                          <TableCell align="center">
                            <Checkbox checked={item.create} onChange={() => undefined} />
                          </TableCell>
                          <TableCell align="center">
                            <Checkbox checked={item.update} onChange={() => undefined} />
                          </TableCell>
                          <TableCell align="center">
                            <Checkbox checked={item.delete} onChange={() => undefined} />
                          </TableCell>
                          <TableCell align="center">
                            <Checkbox checked={item.admin} onChange={() => undefined} />
                          </TableCell>
                        </TableRow>
                      ))}
                    </Fragment>
                  ))}
                </TableBody>
              </Table>
            </Card>

            <Card sx={{ borderRadius: 2, border: "1px solid #E5E7EB" }}>
              <CardContent sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
                <Typography variant="body2" color="#6B7280">
                  {changesCount} changes made to permissions
                </Typography>
                <Stack direction="row" spacing={2}>
                  <Button variant="text" sx={{ color: "#475569" }}>
                    Cancel
                  </Button>
                  <Button variant="contained" startIcon={<Eye size={16} />} sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
                    Preview Changes
                  </Button>
                  <Button variant="contained" startIcon={<Download size={16} />} sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
                    Save Changes
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
