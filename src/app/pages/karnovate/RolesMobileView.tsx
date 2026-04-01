import { useState } from "react";
import { Link as RouterLink } from "react-router";
import { Menu, Plus, Search, Copy, Users } from "lucide-react";
import {
  AppBar,
  Box,
  IconButton,
  Link,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";

interface Role {
  id: string;
  name: string;
  type: "System" | "Custom";
  description: string;
  userCount: number;
}

export function RolesMobileView() {
  const [activeTab, setActiveTab] = useState("Roles");
  const [searchQuery, setSearchQuery] = useState("");

  const roles: Role[] = [
    { id: "super-admin", name: "Super Admin", type: "System", description: "Full system access and control", userCount: 2 },
    { id: "admin", name: "Admin", type: "System", description: "Administrative access with limitation", userCount: 15 },
    { id: "manager", name: "Manager", type: "Custom", description: "Team and project management", userCount: 45 },
    { id: "editor", name: "Editor", type: "Custom", description: "Content creation and editing", userCount: 78 },
    { id: "viewer", name: "Viewer", type: "System", description: "Read-only access", userCount: 107 },
  ];

  const filteredRoles = roles.filter((role) => role.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB", display: "flex", flexDirection: "column" }}>
      <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: "1px solid #E5E7EB" }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 1.5 }}>
          <IconButton>
            <Menu size={20} />
          </IconButton>
          <Typography variant="subtitle1" fontWeight={600} color="#111827">
            Roles & Permissions
          </Typography>
          <IconButton sx={{ color: "#F97316" }}>
            <Plus size={20} />
          </IconButton>
        </Stack>
        <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)} variant="fullWidth" textColor="primary" indicatorColor="primary">
          <Tab label="Roles" value="Roles" />
          <Tab label="Permissions" value="Permissions" />
        </Tabs>
      </AppBar>

      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", p: 2 }}>
        <TextField
          fullWidth
          placeholder="Search roles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{ startAdornment: <Search size={16} color="#9CA3AF" /> }}
        />
      </Box>

      <Box sx={{ flex: 1, p: 2 }}>
        <Typography variant="caption" color="#6B7280" sx={{ textTransform: "uppercase", letterSpacing: 1, mb: 2, display: "block" }}>
          System Role
        </Typography>
        <Stack spacing={2} sx={{ mb: 3 }}>
          {filteredRoles
            .filter((role) => role.type === "System")
            .map((role) => (
              <Link
                key={role.id}
                component={RouterLink}
                to={`/karnovate/roles/${role.id}`}
                underline="none"
                sx={{ display: "block", bgcolor: "#EFF6FF", border: "1px solid #DBEAFE", borderRadius: 2, p: 2 }}
              >
                <Stack direction="row" spacing={2} alignItems="flex-start" justifyContent="space-between">
                  <Box sx={{ flex: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                      <Typography fontWeight={700} color="#111827">
                        {role.name}
                      </Typography>
                      <Box sx={{ bgcolor: "#FEE2E2", color: "#B91C1C", px: 1, borderRadius: 1, fontSize: 10 }}>
                        {role.type}
                      </Box>
                    </Stack>
                    <Typography variant="body2" color="#6B7280">
                      {role.description}
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                      <Users size={14} color="#6B7280" />
                      <Typography variant="caption" color="#6B7280">
                        {role.userCount} users
                      </Typography>
                    </Stack>
                  </Box>
                  <IconButton size="small">
                    <Copy size={16} />
                  </IconButton>
                </Stack>
              </Link>
            ))}
        </Stack>

        <Typography variant="caption" color="#6B7280" sx={{ textTransform: "uppercase", letterSpacing: 1, mb: 2, display: "block" }}>
          Custom Role
        </Typography>
        <Stack spacing={2}>
          {filteredRoles
            .filter((role) => role.type === "Custom")
            .map((role) => (
              <Link
                key={role.id}
                component={RouterLink}
                to={`/karnovate/roles/${role.id}`}
                underline="none"
                sx={{ display: "block", bgcolor: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: 2, p: 2 }}
              >
                <Stack direction="row" spacing={2} alignItems="flex-start" justifyContent="space-between">
                  <Box sx={{ flex: 1 }}>
                    <Typography fontWeight={700} color="#111827" sx={{ mb: 1 }}>
                      {role.name}
                    </Typography>
                    <Typography variant="body2" color="#6B7280">
                      {role.description}
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                      <Users size={14} color="#6B7280" />
                      <Typography variant="caption" color="#6B7280">
                        {role.userCount} users
                      </Typography>
                    </Stack>
                  </Box>
                  <IconButton size="small">
                    <Copy size={16} />
                  </IconButton>
                </Stack>
              </Link>
            ))}
        </Stack>
      </Box>
    </Box>
  );
}
