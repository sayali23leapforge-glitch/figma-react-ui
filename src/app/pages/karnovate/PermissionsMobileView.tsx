import { useState } from "react";
import { Menu, Plus, ChevronDown, RotateCw } from "lucide-react";
import {
  AppBar,
  Box,
  Button,
  IconButton,
  Stack,
  Switch,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

interface PermissionGroup {
  id: string;
  name: string;
  featureCount: number;
  features: string[];
}

export function PermissionsMobileView() {
  const [activeTab, setActiveTab] = useState("Permissions");
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);

  const permissionGroups: PermissionGroup[] = [
    {
      id: "user-management",
      name: "User Management",
      featureCount: 3,
      features: ["View Users", "Create Users", "Delete Users"],
    },
    {
      id: "system-setting",
      name: "System Setting",
      featureCount: 3,
      features: ["View Settings", "Modify Settings", "Delete Settings"],
    },
    {
      id: "content-management",
      name: "Content Management",
      featureCount: 3,
      features: ["View Content", "Create Content", "Edit Content"],
    },
  ];

  const toggleGroup = (groupId: string) => {
    setExpandedGroup(expandedGroup === groupId ? null : groupId);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB", display: "flex", flexDirection: "column" }}>
      <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: "1px solid #E5E7EB" }}>
        <Box sx={{ px: 2, py: 1.5, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <IconButton>
            <Menu size={24} />
          </IconButton>
          <Typography variant="subtitle1" fontWeight={600} color="#111827">
            Roles & Permissions
          </Typography>
          <IconButton sx={{ color: "#F97316" }}>
            <Plus size={24} />
          </IconButton>
        </Box>
        <Tabs
          value={activeTab}
          onChange={(_, value) => setActiveTab(value)}
          variant="fullWidth"
          textColor="primary"
          indicatorColor="primary"
        >
          <Tab label="Roles" value="Roles" />
          <Tab label="Permissions" value="Permissions" />
        </Tabs>
      </AppBar>

      <Box sx={{ flex: 1, p: 2 }}>
        <Box sx={{ bgcolor: "#FFFFFF", borderRadius: 2, p: 2, mb: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Box>
            <Typography fontWeight={600} color="#111827">
              Permission
            </Typography>
            <Typography variant="body2" color="#6B7280">
              Configure for <Box component="span" sx={{ color: "#2563EB" }}>Super Admin</Box>
            </Typography>
          </Box>
          <IconButton>
            <RotateCw size={18} />
          </IconButton>
        </Box>

        <Stack spacing={2}>
          {permissionGroups.map((group) => (
            <Box key={group.id} sx={{ bgcolor: "#FFFFFF", borderRadius: 2, border: "1px solid #E5E7EB", overflow: "hidden" }}>
              <Box
                component="button"
                onClick={() => toggleGroup(group.id)}
                sx={{
                  width: "100%",
                  px: 2,
                  py: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                }}
              >
                <Box sx={{ textAlign: "left" }}>
                  <Typography fontWeight={600} color="#111827">
                    {group.name}
                  </Typography>
                  <Typography variant="body2" color="#6B7280">
                    {group.featureCount} feature
                  </Typography>
                </Box>
                <Box sx={{ transform: expandedGroup === group.id ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
                  <ChevronDown size={18} color="#9CA3AF" />
                </Box>
              </Box>

              {expandedGroup === group.id && (
                <Box sx={{ px: 2, pb: 2, borderTop: "1px solid #F3F4F6" }}>
                  <Stack spacing={1.5} sx={{ mt: 2 }}>
                    {group.features.map((feature) => (
                      <Stack key={feature} direction="row" alignItems="center" justifyContent="space-between">
                        <Typography variant="body2" color="#374151">
                          {feature}
                        </Typography>
                        <Switch defaultChecked />
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              )}
            </Box>
          ))}
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "#FFFFFF", borderTop: "1px solid #E5E7EB", p: 2 }}>
        <Stack spacing={1.5}>
          <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
            Save Changes
          </Button>
          <Button variant="outlined">Reset</Button>
        </Stack>
      </Box>
    </Box>
  );
}
