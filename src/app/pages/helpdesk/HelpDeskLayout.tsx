import { Outlet, Link, useLocation } from "react-router";
import {
  Box,
  Button,
  Divider,
  Stack,
  Typography,
  Avatar,
} from "@mui/material";
import {
  LayoutDashboard,
  Ticket,
  Shield,
  Workflow,
  Bell,
  Home,
  ChevronDown,
} from "lucide-react";

export function HelpDeskLayout() {
  const location = useLocation();

  const navigation = [
    { name: "Dashboard", path: "/helpdesk", icon: LayoutDashboard, exact: true },
    {
      name: "Tickets",
      path: "",
      icon: Ticket,
      badge: 42,
      subItems: [
        { name: "Audit Trail", path: "/helpdesk/audit", badge: 42 },
        { name: "All Channels", path: "/helpdesk/channels", badge: 312 },
        { name: "Ticket Lifecycle", path: "/helpdesk/tickets", badge: 87 },
      ],
    },
    { name: "Audit Flow", path: "/helpdesk/audit-flow", icon: Shield },
    {
      name: "Automation",
      path: "",
      icon: Workflow,
      subItems: [
        { name: "Automation Builder", path: "/helpdesk/automation" },
        { name: "System Events", path: "/helpdesk/events" },
      ],
    },
  ];

  const isActive = (path: string, exact?: boolean) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <Box sx={{ display: "flex", height: "100vh", backgroundColor: "#f8fafc" }}>
      <Box sx={{ width: 260, backgroundColor: "#111827", color: "#fff", display: "flex", flexDirection: "column" }}>
        <Box sx={{ p: 2, borderBottom: "1px solid #1f2937" }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                backgroundColor: "#3b82f6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
              }}
            >
              <Home size={20} />
            </Box>
            <Box>
              <Typography fontWeight={700}>HelpDesk Pro</Typography>
              <Typography variant="caption" color="#9ca3af">
                Support Center
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ p: 2, borderBottom: "1px solid #1f2937" }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar src="https://i.pravatar.cc/150?img=3" />
            <Box flex={1}>
              <Typography variant="body2" fontWeight={600}>
                Alex Morgan
              </Typography>
              <Typography variant="caption" color="#9ca3af">
                Support Agent
              </Typography>
            </Box>
            <ChevronDown size={16} color="#9ca3af" />
          </Stack>
        </Box>

        <Box sx={{ flex: 1, p: 2, overflowY: "auto" }}>
          <Stack spacing={1}>
            {navigation.map((item) => (
              <Box key={item.name}>
                {item.path ? (
                  <Button
                    component={Link}
                    to={item.path}
                    startIcon={<item.icon size={18} />}
                    sx={{
                      justifyContent: "flex-start",
                      color: isActive(item.path, item.exact) ? "#fff" : "#d1d5db",
                      backgroundColor: isActive(item.path, item.exact) ? "#3b82f6" : "transparent",
                      textTransform: "none",
                      width: "100%",
                      borderRadius: 2,
                      px: 2,
                    }}
                  >
                    <Box sx={{ flex: 1, textAlign: "left" }}>{item.name}</Box>
                    {item.badge && (
                      <Box sx={{ backgroundColor: "#374151", px: 1, borderRadius: 999, fontSize: 12 }}>
                        {item.badge}
                      </Box>
                    )}
                  </Button>
                ) : (
                  <Box>
                    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ px: 2, py: 1, color: "#9ca3af" }}>
                      <item.icon size={18} />
                      <Typography variant="caption" fontWeight={600}>
                        {item.name}
                      </Typography>
                    </Stack>
                    {item.subItems && (
                      <Stack spacing={1} sx={{ ml: 4, mt: 1 }}>
                        {item.subItems.map((subItem) => (
                          <Button
                            key={subItem.path}
                            component={Link}
                            to={subItem.path}
                            sx={{
                              justifyContent: "flex-start",
                              color: isActive(subItem.path) ? "#fff" : "#d1d5db",
                              backgroundColor: isActive(subItem.path) ? "#3b82f6" : "transparent",
                              textTransform: "none",
                              borderRadius: 2,
                              px: 2,
                            }}
                          >
                            <Box sx={{ flex: 1, textAlign: "left", fontSize: 13 }}>{subItem.name}</Box>
                            {subItem.badge && (
                              <Box sx={{ backgroundColor: "#374151", px: 1, borderRadius: 999, fontSize: 11 }}>
                                {subItem.badge}
                              </Box>
                            )}
                          </Button>
                        ))}
                      </Stack>
                    )}
                  </Box>
                )}
              </Box>
            ))}
          </Stack>
        </Box>

        <Box sx={{ p: 2, borderTop: "1px solid #1f2937" }}>
          <Stack direction="row" spacing={1} alignItems="center" color="#9ca3af">
            <Box sx={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#22c55e" }} />
            <Typography variant="caption">Online</Typography>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <Box sx={{ backgroundColor: "#fff", borderBottom: "1px solid #e5e7eb", px: 3, py: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Link to="/" style={{ textDecoration: "none", color: "#6b7280", fontSize: 14 }}>
              ? Back to Home
            </Link>
            <Button variant="text" sx={{ minWidth: 40, position: "relative" }}>
              <Bell size={18} />
              <Box
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: "#ef4444",
                }}
              />
            </Button>
          </Stack>
        </Box>

        <Box sx={{ flex: 1, overflow: "auto" }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
