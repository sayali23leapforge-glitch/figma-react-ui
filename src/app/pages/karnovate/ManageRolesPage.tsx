import {
  Shield,
  Users,
  User,
  Key,
  AlertCircle,
  Search,
  Settings,
  Download,
  Eye,
  Edit,
  Trash2,
  CreditCard,
} from "lucide-react";
import {
  Avatar,
  AvatarGroup,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  FormControl,
  IconButton,
  InputAdornment,
  Link,
  MenuItem,
  Paper,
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

export function ManageRolesPage() {
  const stats = [
    {
      label: "Total Roles",
      value: "156",
      icon: Shield,
      badge: "Active",
      color: "#2563EB",
      bg: "#EFF6FF",
      iconBg: "#DBEAFE",
      badgeBg: "#DCFCE7",
      badgeColor: "#166534",
    },
    {
      label: "Assigned Users",
      value: "1,247",
      change: "+12",
      icon: Users,
      color: "#7C3AED",
      bg: "#F5F3FF",
      iconBg: "#EDE9FE",
      badgeBg: "#DBEAFE",
      badgeColor: "#1D4ED8",
    },
    {
      label: "Custom Roles",
      value: "42",
      icon: Key,
      badge: "Custom",
      color: "#EA580C",
      bg: "#FFF7ED",
      iconBg: "#FFEDD5",
      badgeBg: "#FEF9C3",
      badgeColor: "#854D0E",
    },
    {
      label: "Pending Reviews",
      value: "8",
      icon: AlertCircle,
      badge: "Review",
      color: "#DC2626",
      bg: "#FEF2F2",
      iconBg: "#FEE2E2",
      badgeBg: "#FEE2E2",
      badgeColor: "#B91C1C",
    },
  ];

  const roles = [
    {
      id: 1,
      name: "Super Admin",
      description: "Full system access",
      icon: Shield,
      iconBg: "#FEE2E2",
      type: "System",
      typeBg: "#FEE2E2",
      typeColor: "#B91C1C",
      category: "All",
      categoryBg: "#F3F4F6",
      categoryColor: "#374151",
      permissions: "247 permissions",
      users: 3,
      userAvatars: [
        "https://i.pravatar.cc/150?img=15",
        "https://i.pravatar.cc/150?img=16",
        "https://i.pravatar.cc/150?img=17",
      ],
      created: "System Default",
      status: "Active",
      statusBg: "#DCFCE7",
      statusColor: "#166534",
    },
    {
      id: 2,
      name: "Tenant Admin",
      description: "Tenant-level administration",
      icon: User,
      iconBg: "#DBEAFE",
      type: "System",
      typeBg: "#DBEAFE",
      typeColor: "#1D4ED8",
      category: "Admin",
      categoryBg: "#DBEAFE",
      categoryColor: "#1D4ED8",
      permissions: "156 permissions",
      users: 24,
      userAvatars: [
        "https://i.pravatar.cc/150?img=1",
        "https://i.pravatar.cc/150?img=2",
      ],
      moreUsers: "+22",
      created: "System Default",
      status: "Active",
      statusBg: "#DCFCE7",
      statusColor: "#166534",
    },
    {
      id: 3,
      name: "User Manager",
      description: "User management capabilities",
      icon: Users,
      iconBg: "#DCFCE7",
      type: "Custom",
      typeBg: "#EDE9FE",
      typeColor: "#6D28D9",
      category: "Users",
      categoryBg: "#DCFCE7",
      categoryColor: "#166534",
      permissions: "42 permissions",
      users: 89,
      userAvatars: [
        "https://i.pravatar.cc/150?img=3",
        "https://i.pravatar.cc/150?img=4",
        "https://i.pravatar.cc/150?img=5",
      ],
      moreUsers: "+87",
      created: "Jan 15, 2024",
      status: "Active",
      statusBg: "#DCFCE7",
      statusColor: "#166534",
    },
    {
      id: 4,
      name: "Viewer",
      description: "Read-only access",
      icon: Eye,
      iconBg: "#FEF9C3",
      type: "System",
      typeBg: "#DBEAFE",
      typeColor: "#1D4ED8",
      category: "Read",
      categoryBg: "#FEF9C3",
      categoryColor: "#854D0E",
      permissions: "18 permissions",
      users: 342,
      userAvatars: [
        "https://i.pravatar.cc/150?img=6",
        "https://i.pravatar.cc/150?img=7",
        "https://i.pravatar.cc/150?img=8",
      ],
      moreUsers: "+340",
      created: "System Default",
      status: "Active",
      statusBg: "#DCFCE7",
      statusColor: "#166534",
    },
    {
      id: 5,
      name: "Billing Manager",
      description: "Financial operations",
      icon: CreditCard,
      iconBg: "#FFEDD5",
      type: "Custom",
      typeBg: "#EDE9FE",
      typeColor: "#6D28D9",
      category: "Billing",
      categoryBg: "#FFEDD5",
      categoryColor: "#9A3412",
      permissions: "28 permissions",
      users: 12,
      userAvatars: [
        "https://i.pravatar.cc/150?img=9",
        "https://i.pravatar.cc/150?img=10",
      ],
      moreUsers: "+10",
      created: "Feb 3, 2024",
      status: "Pending",
      statusBg: "#FEF9C3",
      statusColor: "#854D0E",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="#111827">
              Manage Roles
            </Typography>
            <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="inherit">
                IAM
              </Link>
              <Typography color="#111827">Manage Roles</Typography>
            </Breadcrumbs>
          </Box>
          <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
            Create Role
          </Button>
        </Stack>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => {
            const StatIcon = stat.icon;
            return (
              <Card key={stat.label} sx={{ flex: 1, bgcolor: stat.bg, borderRadius: 3, border: "1px solid #E5E7EB" }}>
                <CardContent>
                  <Stack direction="row" alignItems="flex-start" justifyContent="space-between" sx={{ mb: 2 }}>
                    <Box sx={{ bgcolor: stat.iconBg, p: 1.5, borderRadius: 2 }}>
                      <StatIcon size={24} color={stat.color} />
                    </Box>
                    {(stat.badge || stat.change) && (
                      <Chip
                        label={stat.badge ?? stat.change}
                        size="small"
                        sx={{ bgcolor: stat.badgeBg, color: stat.badgeColor, fontWeight: 600 }}
                      />
                    )}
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
              <TextField
                fullWidth
                placeholder="Search roles..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} color="#9CA3AF" />
                    </InputAdornment>
                  ),
                }}
              />
              <FormControl sx={{ minWidth: 180 }}>
                <Select defaultValue="all-roles">
                  <MenuItem value="all-roles">All Roles</MenuItem>
                  <MenuItem value="system">System</MenuItem>
                  <MenuItem value="custom">Custom</MenuItem>
                </Select>
              </FormControl>
              <FormControl sx={{ minWidth: 180 }}>
                <Select defaultValue="all-permissions">
                  <MenuItem value="all-permissions">All Permissions</MenuItem>
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="users">Users</MenuItem>
                  <MenuItem value="billing">Billing</MenuItem>
                </Select>
              </FormControl>
              <IconButton sx={{ border: "1px solid #E5E7EB", borderRadius: 2 }}>
                <Settings size={18} />
              </IconButton>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent sx={{ borderBottom: "1px solid #E5E7EB" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
              <Typography variant="h6" fontWeight={600} color="#111827">
                Role Management
              </Typography>
              <Stack direction="row" spacing={1}>
                <Button variant="outlined" startIcon={<Download size={16} />}>
                  Export
                </Button>
                <Button variant="outlined" startIcon={<Settings size={16} />}>
                  Settings
                </Button>
              </Stack>
            </Stack>
          </CardContent>
          <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 0 }}>
            <Table>
              <TableHead sx={{ bgcolor: "#F9FAFB" }}>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox />
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 12, letterSpacing: 0.5, color: "#6B7280" }}>
                    ROLE NAME
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 12, letterSpacing: 0.5, color: "#6B7280" }}>
                    TYPE
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 12, letterSpacing: 0.5, color: "#6B7280" }}>
                    PERMISSIONS
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 12, letterSpacing: 0.5, color: "#6B7280" }}>
                    USERS
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 12, letterSpacing: 0.5, color: "#6B7280" }}>
                    CREATED
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 12, letterSpacing: 0.5, color: "#6B7280" }}>
                    STATUS
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, fontSize: 12, letterSpacing: 0.5, color: "#6B7280" }}>
                    ACTIONS
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {roles.map((role) => {
                  const RoleIcon = role.icon;
                  return (
                    <TableRow key={role.id} hover>
                      <TableCell padding="checkbox">
                        <Checkbox />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box sx={{ width: 40, height: 40, bgcolor: role.iconBg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <RoleIcon size={20} color="#374151" />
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
                        <Chip label={role.type} size="small" sx={{ bgcolor: role.typeBg, color: role.typeColor, fontWeight: 600 }} />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Chip label={role.category} size="small" sx={{ bgcolor: role.categoryBg, color: role.categoryColor, fontWeight: 600 }} />
                          <Typography variant="body2" color="#6B7280">
                            {role.permissions}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <AvatarGroup max={4} sx={{ "& .MuiAvatar-root": { width: 28, height: 28, fontSize: 12 } }}>
                            {role.userAvatars.map((avatar) => (
                              <Avatar key={avatar} src={avatar} />
                            ))}
                          </AvatarGroup>
                          {role.moreUsers && (
                            <Typography variant="body2" color="#6B7280">
                              {role.moreUsers}
                            </Typography>
                          )}
                          <Typography fontWeight={600} color="#111827">
                            {role.users}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="#6B7280">
                          {role.created}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip label={role.status} size="small" sx={{ bgcolor: role.statusBg, color: role.statusColor, fontWeight: 600 }} />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={1}>
                          <IconButton size="small" sx={{ bgcolor: "#EFF6FF" }}>
                            <Eye size={16} color="#2563EB" />
                          </IconButton>
                          <IconButton size="small" sx={{ bgcolor: "#F3F4F6" }}>
                            <Edit size={16} color="#4B5563" />
                          </IconButton>
                          <IconButton size="small" sx={{ bgcolor: "#FEE2E2" }}>
                            <Trash2 size={16} color="#DC2626" />
                          </IconButton>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
          <Box sx={{ px: 3, py: 2, borderTop: "1px solid #E5E7EB" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
              <Typography variant="body2" color="#6B7280">
                Showing 1-5 of 156 roles
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center">
                <Button variant="outlined" size="small" disabled>
                  Previous
                </Button>
                <Button variant="contained" size="small" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
                  1
                </Button>
                <Button variant="outlined" size="small">
                  2
                </Button>
                <Button variant="outlined" size="small">
                  3
                </Button>
                <Typography variant="body2" color="#6B7280">
                  ...
                </Typography>
                <Button variant="outlined" size="small">
                  32
                </Button>
                <Button variant="outlined" size="small">
                  Next
                </Button>
              </Stack>
            </Stack>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}
