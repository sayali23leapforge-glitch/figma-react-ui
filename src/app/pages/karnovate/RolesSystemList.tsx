import { Link as RouterLink } from "react-router";
import { Crown, Users, Shield, User, Search, Filter, Eye, Edit, Bell } from "lucide-react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export function RolesSystemList() {
  const roles = [
    {
      id: "super-admin",
      name: "Super Admin",
      type: "Full system access",
      icon: Crown,
      iconBg: "#FEE2E2",
      iconColor: "#DC2626",
      badge: "System",
      badgeColor: "#FEE2E2",
      badgeText: "#B91C1C",
      description: "Complete administrative control over all system features and user management",
      users: [
        "https://i.pravatar.cc/150?img=1",
        "https://i.pravatar.cc/150?img=2",
      ],
      userCount: 2,
      permissions: "All",
      permissionsBadge: "#FEE2E2",
      permissionsText: "#B91C1C",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
    },
    {
      id: "admin",
      name: "Admin",
      type: "Administrative access",
      icon: Shield,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      badge: "System",
      badgeColor: "#DBEAFE",
      badgeText: "#1D4ED8",
      description: "Administrative privileges with some restrictions on critical system settings",
      users: [
        "https://i.pravatar.cc/150?img=3",
        "https://i.pravatar.cc/150?img=4",
        "https://i.pravatar.cc/150?img=5",
        "https://i.pravatar.cc/150?img=6",
        "https://i.pravatar.cc/150?img=7",
      ],
      userCount: 5,
      moreUsers: "+2",
      permissions: "High Level",
      permissionsBadge: "#DBEAFE",
      permissionsText: "#1D4ED8",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
    },
    {
      id: "manager",
      name: "Manager",
      type: "Team management",
      icon: Users,
      iconBg: "#EDE9FE",
      iconColor: "#7C3AED",
      badge: "Custom",
      badgeColor: "#EDE9FE",
      badgeText: "#6D28D9",
      description: "Manage team members, assign tasks, and access departmental resources",
      users: [
        "https://i.pravatar.cc/150?img=8",
        "https://i.pravatar.cc/150?img=9",
        "https://i.pravatar.cc/150?img=10",
        "https://i.pravatar.cc/150?img=11",
        "https://i.pravatar.cc/150?img=12",
      ],
      userCount: 12,
      moreUsers: "+12",
      permissions: "Medium Level",
      permissionsBadge: "#EDE9FE",
      permissionsText: "#6D28D9",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
    },
    {
      id: "employee",
      name: "Employee",
      type: "Standard user",
      icon: User,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      badge: "System",
      badgeColor: "#DCFCE7",
      badgeText: "#166534",
      description: "Basic access to company resources and personal workspace features",
      users: [
        "https://i.pravatar.cc/150?img=13",
        "https://i.pravatar.cc/150?img=14",
        "https://i.pravatar.cc/150?img=15",
        "https://i.pravatar.cc/150?img=16",
        "https://i.pravatar.cc/150?img=17",
      ],
      userCount: 186,
      moreUsers: "+189",
      permissions: "Basic",
      permissionsBadge: "#DCFCE7",
      permissionsText: "#166534",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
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

      <Box sx={{ maxWidth: 1100, mx: "auto", p: 4 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 1 }}>
            System Roles
          </Typography>
          <Typography variant="body2" color="#6B7280">
            Manage user roles and their associated permissions
          </Typography>
        </Box>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
              <TextField
                fullWidth
                placeholder="Search roles..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} color="#94A3B8" />
                    </InputAdornment>
                  ),
                }}
              />
              <Button variant="outlined" startIcon={<Filter size={16} />}>
                Filter
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Stack spacing={3}>
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Card
                key={role.id}
                component={RouterLink}
                to={`/karnovate/roles/${role.id}`}
                sx={{ borderRadius: 3, border: "1px solid #E5E7EB", textDecoration: "none", color: "inherit", "&:hover": { boxShadow: 3, borderColor: "#93C5FD" } }}
              >
                <CardContent>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "flex-start" }}>
                    <Box sx={{ bgcolor: role.iconBg, width: 64, height: 64, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={28} color={role.iconColor} />
                    </Box>

                    <Box sx={{ flex: 1 }}>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 1 }}>
                        <Box>
                          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                            <Typography variant="h6" fontWeight={700} color="#111827">
                              {role.name}
                            </Typography>
                            <Chip label={role.badge} size="small" sx={{ bgcolor: role.badgeColor, color: role.badgeText, fontWeight: 600 }} />
                          </Stack>
                          <Typography variant="body2" color="#6B7280">
                            {role.type}
                          </Typography>
                        </Box>
                        <Chip label={role.status} size="small" sx={{ bgcolor: role.statusColor, color: role.statusText, fontWeight: 600 }} />
                      </Stack>

                      <Typography variant="body2" color="#374151" sx={{ mb: 2 }}>
                        {role.description}
                      </Typography>

                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Stack direction="row" alignItems="center" sx={{ "& .MuiAvatar-root": { width: 32, height: 32, border: "2px solid #FFFFFF", ml: -0.5 } }}>
                            {role.users.map((avatar, index) => (
                              <Avatar key={`${role.id}-${index}`} src={avatar} />
                            ))}
                            {role.moreUsers && (
                              <Box sx={{ width: 32, height: 32, bgcolor: "#E5E7EB", borderRadius: "50%", border: "2px solid #FFFFFF", ml: -0.5, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Typography variant="caption" fontWeight={700} color="#6B7280">
                                  {role.moreUsers}
                                </Typography>
                              </Box>
                            )}
                          </Stack>
                          <Typography variant="body2" color="#6B7280">
                            {role.userCount} users
                          </Typography>
                          <Chip label={role.permissions} size="small" sx={{ bgcolor: role.permissionsBadge, color: role.permissionsText, fontWeight: 600 }} />
                        </Stack>

                        <Stack direction="row" spacing={1}>
                          <Button variant="outlined" startIcon={<Eye size={16} />}>
                            View
                          </Button>
                          <Button variant="outlined" startIcon={<Edit size={16} />}>
                            Edit
                          </Button>
                        </Stack>
                      </Stack>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}
