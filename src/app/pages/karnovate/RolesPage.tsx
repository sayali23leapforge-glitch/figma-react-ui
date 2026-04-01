import { Link as RouterLink } from "react-router";
import { Shield, Users, Key } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export function RolesPage() {
  const roles = [
    { icon: Shield, name: "Super Admin", desc: "Full system access", users: 3, permissions: 24, color: "#EDE9FE" },
    { icon: Users, name: "Admin", desc: "Administrative access", users: 12, permissions: 18, color: "#DBEAFE" },
    { icon: Users, name: "Manager", desc: "Team management", users: 45, permissions: 12, color: "#DCFCE7" },
    { icon: Key, name: "Editor", desc: "Content management", users: 89, permissions: 8, color: "#FFEDD5" },
    { icon: Shield, name: "Viewer", desc: "Read-only access", users: 157, permissions: 4, color: "#F3F4F6" },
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
            Roles & Permissions
          </Typography>
          <Typography variant="body2" color="#6B7280">
            Manage user roles and access controls
          </Typography>
        </Box>
        <Button component={RouterLink} to="/karnovate/create-new-role" variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
          Create New Role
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
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
              <TextField placeholder="Search roles..." size="small" />
              <Button component={RouterLink} to="/karnovate/permission-matrix" variant="outlined">
                View Permission Matrix
              </Button>
            </Stack>
          </Stack>
        </CardContent>
        <Box>
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Box key={role.name} sx={{ p: 3, borderTop: "1px solid #F3F4F6", "&:hover": { bgcolor: "#F9FAFB" } }}>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ width: 56, height: 56, bgcolor: role.color, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={22} color="#111827" />
                    </Box>
                    <Box>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                        <Typography fontWeight={700} color="#111827">
                          {role.name}
                        </Typography>
                        <Chip label={`${role.users} users`} size="small" sx={{ bgcolor: "#DBEAFE", color: "#1D4ED8", fontWeight: 600 }} />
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
                    <Button component={RouterLink} to="/karnovate/edit-role-page" variant="outlined">
                      Edit
                    </Button>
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
