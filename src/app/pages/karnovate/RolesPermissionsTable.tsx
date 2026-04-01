import { Link as RouterLink } from "react-router";
import { Crown, Users, Shield, Key, Building2, Search, Filter, Eye, Edit, MoreHorizontal, Bell } from "lucide-react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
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

export function RolesPermissionsTable() {
  const stats = [
    { label: "Total Roles", value: "156", icon: Shield, color: "#2563EB", bg: "#EFF6FF", badge: "Active", badgeColor: "#DBEAFE", badgeText: "#1D4ED8" },
    { label: "Permissions", value: "892", icon: Key, color: "#7C3AED", bg: "#F5F3FF", badge: "+24", badgeColor: "#EDE9FE", badgeText: "#6D28D9" },
    { label: "Assigned Users", value: "1,247", icon: Users, color: "#16A34A", bg: "#ECFDF3", badge: "+12%", badgeColor: "#DCFCE7", badgeText: "#166534" },
    { label: "Active Tenants", value: "24", icon: Building2, color: "#EA580C", bg: "#FFEDD5", badge: "8", badgeColor: "#FED7AA", badgeText: "#C2410C" },
  ];

  const roles = [
    {
      id: "super-admin",
      name: "Super Admin",
      description: "Full system access",
      icon: Crown,
      iconBg: "#FEE2E2",
      iconColor: "#DC2626",
      type: "System",
      typeBadge: "#FEE2E2",
      permissions: "All (892)",
      users: [
        "https://i.pravatar.cc/150?img=1",
        "https://i.pravatar.cc/150?img=2",
      ],
      userCount: 2,
      tenant: "Global",
      status: "Active",
      statusColor: "#DCFCE7",
    },
    {
      id: "tenant-admin",
      name: "Tenant Admin",
      description: "Manage tenant resources",
      icon: Building2,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      type: "Tenant",
      typeBadge: "#DBEAFE",
      permissions: "156 permissions",
      users: [
        "https://i.pravatar.cc/150?img=3",
        "https://i.pravatar.cc/150?img=4",
      ],
      userCount: 16,
      moreUsers: "+16",
      tenant: "Acme Corp",
      status: "Active",
      statusColor: "#DCFCE7",
    },
    {
      id: "developer",
      name: "Developer",
      description: "API and integration access",
      icon: Shield,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      type: "Custom",
      typeBadge: "#DCFCE7",
      permissions: "89 permissions",
      users: [
        "https://i.pravatar.cc/150?img=5",
        "https://i.pravatar.cc/150?img=6",
        "https://i.pravatar.cc/150?img=7",
      ],
      userCount: 45,
      moreUsers: "+45",
      tenant: "Tech Solutions",
      status: "Active",
      statusColor: "#DCFCE7",
    },
    {
      id: "manager",
      name: "Manager",
      description: "Team management access",
      icon: Users,
      iconBg: "#EDE9FE",
      iconColor: "#7C3AED",
      type: "Custom",
      typeBadge: "#EDE9FE",
      permissions: "67 permissions",
      users: [
        "https://i.pravatar.cc/150?img=8",
      ],
      userCount: 12,
      moreUsers: "+12",
      tenant: "Global Systems",
      status: "Pending",
      statusColor: "#FEF3C7",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={800} color="#111827">
              Roles & Permissions
            </Typography>
            <Breadcrumbs sx={{ color: "#6B7280", mt: 1 }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="#2563EB">
                IAM
              </Link>
              <Typography color="#111827">Roles</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ position: "relative" }}>
              <Box sx={{ position: "absolute", top: -4, right: -4, bgcolor: "#EF4444", color: "#FFFFFF", width: 20, height: 20, borderRadius: "50%", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                3
              </Box>
              <IconButton sx={{ bgcolor: "#F3F4F6" }}>
                <Bell size={18} color="#475569" />
              </IconButton>
            </Box>
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              New Role
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ p: 4 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB", bgcolor: stat.bg }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                    <Box sx={{ bgcolor: "#FFFFFF", width: 48, height: 48, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={22} color={stat.color} />
                    </Box>
                    <Chip label={stat.badge} size="small" sx={{ bgcolor: stat.badgeColor, color: stat.badgeText, fontWeight: 600 }} />
                  </Stack>
                  <Typography variant="h4" fontWeight={800} color="#111827">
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
            <Stack direction={{ xs: "column", lg: "row" }} spacing={2} alignItems={{ lg: "center" }}>
              <TextField
                fullWidth
                placeholder="Search roles by name, description..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} color="#94A3B8" />
                    </InputAdornment>
                  ),
                }}
              />
              <Stack direction="row" spacing={2}>
                <Button variant="outlined">All Tenants</Button>
                <Button variant="outlined">All Status</Button>
                <Button variant="outlined" startIcon={<Filter size={16} />}>
                  More Filters
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#F9FAFB" }}>
                <TableCell padding="checkbox">
                  <Checkbox />
                </TableCell>
                {["Role Name", "Type", "Permissions", "Users", "Tenant", "Status", "Actions"].map((label) => (
                  <TableCell key={label} sx={{ fontSize: 12, textTransform: "uppercase", color: "#6B7280", fontWeight: 700 }}>
                    {label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <TableRow key={role.id} hover>
                    <TableCell padding="checkbox">
                      <Checkbox />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ bgcolor: role.iconBg, width: 40, height: 40, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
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
                    <TableCell>
                      <Chip label={role.type} size="small" sx={{ bgcolor: role.typeBadge, color: role.type === "System" ? "#B91C1C" : "#1D4ED8", fontWeight: 600 }} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="#111827">
                        {role.permissions}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" alignItems="center" sx={{ "& .MuiAvatar-root": { width: 24, height: 24, border: "2px solid #FFFFFF", ml: -0.5 } }}>
                        {role.users.map((avatar, index) => (
                          <Avatar key={`${role.id}-${index}`} src={avatar} />
                        ))}
                        {role.moreUsers && (
                          <Box sx={{ width: 24, height: 24, bgcolor: "#E5E7EB", borderRadius: "50%", border: "2px solid #FFFFFF", ml: -0.5, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Typography variant="caption" fontWeight={600} color="#6B7280">
                              {role.moreUsers}
                            </Typography>
                          </Box>
                        )}
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="#111827">
                        {role.tenant}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: role.status === "Active" ? "#22C55E" : "#EAB308" }} />
                        <Chip label={role.status} size="small" sx={{ bgcolor: role.statusColor, color: role.status === "Active" ? "#166534" : "#A16207", fontWeight: 600 }} />
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton size="small" sx={{ bgcolor: "#F3F4F6" }}>
                          <Eye size={16} color="#475569" />
                        </IconButton>
                        <IconButton size="small" sx={{ bgcolor: "#F3F4F6" }}>
                          <Edit size={16} color="#475569" />
                        </IconButton>
                        <IconButton size="small" sx={{ bgcolor: "#F3F4F6" }}>
                          <MoreHorizontal size={16} color="#475569" />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          <Box sx={{ px: 3, py: 2, bgcolor: "#F9FAFB", borderTop: "1px solid #E5E7EB" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
              <Typography variant="body2" color="#6B7280">
                Showing 1-4 of 156 roles
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center">
                <Button variant="outlined">Prev</Button>
                <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
                  1
                </Button>
                <Button variant="outlined">2</Button>
                <Button variant="outlined">3</Button>
                <Typography variant="body2" color="#6B7280">
                  ...
                </Typography>
                <Button variant="outlined">39</Button>
                <Button variant="outlined">Next</Button>
              </Stack>
            </Stack>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}
