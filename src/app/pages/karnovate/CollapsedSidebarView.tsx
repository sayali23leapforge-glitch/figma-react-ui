import { Link } from "react-router";
import { Box, Paper, Stack, Tooltip, Typography, Avatar } from "@mui/material";
import {
  Activity,
  Server,
  User,
  Shield,
  FileText,
  Bell,
  Settings,
  HelpCircle,
  Headphones,
  Menu,
} from "lucide-react";

const navItems = [
  { to: "/karnovate", icon: Activity, label: "Dashboard", badge: "12", active: true },
  { to: "/karnovate/tenants", icon: Server, label: "Tenants", badge: "8" },
  { to: "/karnovate/users", icon: User, label: "Users (247)" },
  { to: "/karnovate/security", icon: Shield, label: "Security Policies", alert: true },
  { to: "/karnovate/audit", icon: FileText, label: "Audit Logs", dot: true },
  { to: "/karnovate/alerts", icon: Bell, label: "Alerts", badge: "3" },
  { to: "/karnovate/settings", icon: Settings, label: "Advanced Settings" },
];

export function CollapsedSidebarView() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "grey.50" }}>
      <Box sx={{ width: 80, bgcolor: "grey.900", color: "common.white", display: "flex", flexDirection: "column", alignItems: "center", py: 2 }}>
        <Box sx={{ width: 48, height: 48, bgcolor: "warning.main", borderRadius: 3, display: "grid", placeItems: "center", mb: 3 }}>
          <Typography fontWeight={700}>K</Typography>
        </Box>

        <Box sx={{ width: 40, height: 1, bgcolor: "grey.800", mb: 2 }} />

        <Tooltip title="Menu" placement="right" arrow>
          <Box sx={{ width: 48, height: 48, display: "grid", placeItems: "center", borderRadius: 2, "&:hover": { bgcolor: "grey.800" }, mb: 1 }}>
            <Menu size={20} />
          </Box>
        </Tooltip>

        <Stack spacing={1.5} sx={{ mt: 2, alignItems: "center", width: "100%" }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Tooltip key={item.label} title={item.label} placement="right" arrow>
                <Box
                  component={Link}
                  to={item.to}
                  sx={{
                    width: 48,
                    height: 48,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 2,
                    bgcolor: item.active ? "warning.main" : "transparent",
                    color: "common.white",
                    position: "relative",
                    "&:hover": { bgcolor: "grey.800" },
                  }}
                >
                  <Icon size={20} />
                  {item.badge && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: 6,
                        right: 6,
                        width: 20,
                        height: 20,
                        bgcolor: item.active ? "primary.main" : "grey.800",
                        color: "common.white",
                        borderRadius: "50%",
                        fontSize: 10,
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      {item.badge}
                    </Box>
                  )}
                  {item.dot && (
                    <Box sx={{ position: "absolute", top: 8, right: 8, width: 8, height: 8, bgcolor: "error.main", borderRadius: "50%" }} />
                  )}
                  {item.alert && (
                    <Box sx={{ position: "absolute", top: 6, right: 6, color: "warning.main", fontSize: 14 }}>!</Box>
                  )}
                </Box>
              </Tooltip>
            );
          })}
        </Stack>

        <Box sx={{ width: "100%", mt: "auto", display: "flex", flexDirection: "column", alignItems: "center", py: 2, gap: 1.5 }}>
          <Box sx={{ width: 40, height: 1, bgcolor: "grey.800" }} />
          <Tooltip title="Help Center" placement="right" arrow>
            <Box sx={{ width: 48, height: 48, display: "grid", placeItems: "center", borderRadius: 2, "&:hover": { bgcolor: "grey.800" } }}>
              <HelpCircle size={20} />
            </Box>
          </Tooltip>
          <Tooltip title="Support" placement="right" arrow>
            <Box sx={{ width: 48, height: 48, display: "grid", placeItems: "center", borderRadius: 2, "&:hover": { bgcolor: "grey.800" } }}>
              <Headphones size={20} />
            </Box>
          </Tooltip>
          <Box sx={{ width: 40, height: 1, bgcolor: "grey.800" }} />
          <Avatar
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=48&h=48&fit=crop"
            sx={{ width: 40, height: 40, border: "2px solid", borderColor: "warning.main" }}
          />
        </Box>
      </Box>

      <Box sx={{ flex: 1, p: 4 }}>
        <Box sx={{ maxWidth: 900, mx: "auto" }}>
          <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
            Collapsed Sidebar View
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            This demonstrates the icon-only collapsed sidebar with tooltips on hover.
          </Typography>

          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Features:
            </Typography>
            <Stack spacing={1.5}>
              {[
                "Icon-only navigation for compact view",
                "Tooltips appear on hover",
                "Badge notifications remain visible",
                "Active state highlighting",
                "User profile at bottom",
              ].map((item) => (
                <Stack key={item} direction="row" spacing={1} alignItems="center">
                  <Box sx={{ width: 8, height: 8, bgcolor: "success.main", borderRadius: "50%" }} />
                  <Typography variant="body2">{item}</Typography>
                </Stack>
              ))}
            </Stack>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
