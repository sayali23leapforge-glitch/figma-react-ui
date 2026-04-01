import { Shield, Users, Key, Edit, Eye } from "lucide-react";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export function RoleManagement() {
  const roles = [
    { icon: Shield, name: "Super Admin", desc: "Full system access and control", users: 3, permissions: 24, color: "#EDE9FE", badge: "#7C3AED" },
    { icon: Users, name: "Admin", desc: "Administrative access to tenant", users: 12, permissions: 18, color: "#DBEAFE", badge: "#2563EB" },
    { icon: Users, name: "Manager", desc: "Team and department management", users: 45, permissions: 12, color: "#DCFCE7", badge: "#16A34A" },
    { icon: Edit, name: "Editor", desc: "Content creation and editing", users: 89, permissions: 8, color: "#FFEDD5", badge: "#EA580C" },
    { icon: Eye, name: "Viewer", desc: "Read-only access to resources", users: 157, permissions: 4, color: "#F3F4F6", badge: "#6B7280" },
  ];

  const stats = [
    { label: "Total Roles", value: "5", icon: Shield, color: "#2563EB", bg: "#EFF6FF" },
    { label: "Assigned Users", value: "306", icon: Users, color: "#16A34A", bg: "#ECFDF3" },
    { label: "Total Permissions", value: "66", icon: Key, color: "#7C3AED", bg: "#F5F3FF" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#111827">
            Role Management
          </Typography>
          <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
            <Link underline="hover" color="#2563EB">
              Home
            </Link>
            <Link underline="hover" color="#2563EB">
              IAM
            </Link>
            <Typography color="#111827">Roles</Typography>
          </Breadcrumbs>
        </Box>
        <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
          Create Role
        </Button>
      </Stack>

      <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB", bgcolor: stat.bg }}>
              <CardContent>
                <Box sx={{ width: 48, height: 48, bgcolor: "#FFFFFF", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                  <Icon size={22} color={stat.color} />
                </Box>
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

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
        <CardContent sx={{ borderBottom: "1px solid #E5E7EB" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Typography fontWeight={700} color="#111827">
              Roles
            </Typography>
            <TextField placeholder="Search roles..." size="small" sx={{ minWidth: 240 }} />
          </Stack>
        </CardContent>
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Box key={role.name} sx={{ p: 3, borderTop: "1px solid #F3F4F6", "&:hover": { bgcolor: "#F9FAFB" } }}>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ width: 56, height: 56, bgcolor: role.color, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={24} color="#111827" />
                    </Box>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography fontWeight={700} color="#111827">
                          {role.name}
                        </Typography>
                        <Box sx={{ bgcolor: role.badge, color: "#FFFFFF", px: 1, py: 0.5, borderRadius: 1, fontSize: 12 }}>
                          {role.users} users
                        </Box>
                      </Stack>
                      <Typography variant="body2" color="#6B7280">
                        {role.desc}
                      </Typography>
                      <Typography variant="caption" color="#6B7280" sx={{ mt: 0.5, display: "block" }}>
                        {role.permissions} permissions granted
                      </Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={2}>
                    <Button variant="outlined">Edit</Button>
                    <Button variant="outlined">View</Button>
                  </Stack>
                </Stack>
              </Box>
            );
          })}
        </Box>
      </Card>
    </Box>
  );
}
