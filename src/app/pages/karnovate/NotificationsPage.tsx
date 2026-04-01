import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  IconButton,
  Link as MuiLink,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import CloseIcon from "@mui/icons-material/Close";
import SettingsIcon from "@mui/icons-material/Settings";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SecurityIcon from "@mui/icons-material/Security";
import StorageIcon from "@mui/icons-material/Storage";
import DescriptionIcon from "@mui/icons-material/Description";
import KeyIcon from "@mui/icons-material/VpnKey";
import PeopleIcon from "@mui/icons-material/People";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

interface Notification {
  id: string;
  type: "Critical" | "Warning" | "Info" | "System" | "Security" | "Policy";
  title: string;
  description: string;
  time: string;
  read: boolean;
  tags: string[];
}

export function NotificationsPage() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "Critical",
      title: "Critical: Multiple Failed Login Attempts",
      description:
        "Detected 5 failed login attempts from IP 192.168.45.120 for user sarah.j@acmecorp.com. Account temporarily locked for security.",
      time: "2 minutes ago",
      read: false,
      tags: ["Critical", "Security"],
    },
    {
      id: "2",
      type: "Warning",
      title: "Security Policy Update Required",
      description:
        "Your organization's password policy needs to be updated to meet new compliance requirements. Action required by Jan 15, 2025.",
      time: "1 hour ago",
      read: false,
      tags: ["Warning", "Policy"],
    },
    {
      id: "3",
      type: "Info",
      title: "New User Added to Your Team",
      description:
        "Alex Rivera has been added to the Engineering team with Developer role permissions by Michael Chen.",
      time: "3 hours ago",
      read: false,
      tags: ["Info", "System"],
    },
    {
      id: "4",
      type: "System",
      title: "System Maintenance Scheduled",
      description:
        "Planned maintenance window on Jan 12, 2025 from 2:00 AM to 4:00 AM EST. Services may be temporarily unavailable.",
      time: "Yesterday",
      read: true,
      tags: ["Info", "System"],
    },
    {
      id: "5",
      type: "Security",
      title: "API Token Expiring Soon",
      description:
        "Your API access token for Analytics Platform will expire in 7 days. Please generate a new token to maintain access.",
      time: "3 days ago",
      read: true,
      tags: ["Info", "Security"],
    },
    {
      id: "6",
      type: "Info",
      title: "Compliance Report Generated",
      description:
        "Monthly security compliance report for December 2024 is now available for download and review.",
      time: "3 days ago",
      read: true,
      tags: ["Info", "System"],
    },
  ]);

  const filterTabs = [
    { label: "All", count: 24 },
    { label: "Security", count: 8 },
    { label: "System", count: 12 },
    { label: "Policy", count: 4 },
  ];

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const dismissNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "Critical":
      case "Warning":
        return <WarningAmberIcon />;
      case "Security":
        return <SecurityIcon />;
      case "Info":
        return <PersonAddIcon />;
      case "System":
        return <StorageIcon />;
      case "Policy":
        return <DescriptionIcon />;
      default:
        return <NotificationsIcon />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "Critical":
        return { bg: "#fee2e2", color: "#b91c1c" };
      case "Warning":
        return { bg: "#fef3c7", color: "#b45309" };
      case "Security":
        return { bg: "#f3e8ff", color: "#6b21a8" };
      case "Info":
        return { bg: "#e3f2fd", color: "#1d4ed8" };
      case "System":
        return { bg: "#f1f5f9", color: "#475569" };
      case "Policy":
        return { bg: "#f3e8ff", color: "#6b21a8" };
      default:
        return { bg: "#f1f5f9", color: "#475569" };
    }
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ width: 260, bgcolor: "#1e293b", color: "#fff", display: "flex", flexDirection: "column" }}>
        <Box sx={{ p: 2, borderBottom: "1px solid #334155" }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ width: 40, height: 40, bgcolor: "#f97316", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography fontWeight={700}>K</Typography>
            </Box>
            <Box>
              <Typography fontWeight={600}>Karnovate</Typography>
              <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                Enterprise Suite
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ px: 1.5, py: 1, bgcolor: "rgba(34,197,94,0.2)", borderRadius: 1 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "#22c55e", borderRadius: "50%" }} />
            <Typography variant="body2" sx={{ color: "#86efac" }}>
              Production
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 2, borderBottom: "1px solid #334155" }}>
          <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Avatar sx={{ bgcolor: "#f97316", width: 32, height: 32 }}>IA</Avatar>
              <Box>
                <Typography variant="body2" fontWeight={600}>
                  IAM Admin
                </Typography>
                <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                  Identity & Access
                </Typography>
              </Box>
            </Stack>
            <ExpandMoreIcon sx={{ color: "#94a3b8", fontSize: 18 }} />
          </Stack>
        </Box>

        <Box sx={{ flex: 1, py: 2 }}>
          <Stack spacing={0.5}>
            <Button component={RouterLink} to="/karnovate" startIcon={<SettingsIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Dashboard</span>
              <Chip label="12" size="small" sx={{ bgcolor: "#2563eb", color: "#fff" }} />
            </Button>

            <Typography variant="caption" sx={{ color: "#94a3b8", px: 2, pt: 2 }}>
              CORE MANAGEMENT
            </Typography>

            <Button component={RouterLink} to="/karnovate/tenants" startIcon={<StorageIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Tenants</span>
              <Chip label="8" size="small" sx={{ bgcolor: "#334155", color: "#e2e8f0" }} />
            </Button>

            <Button component={RouterLink} to="/karnovate/users" startIcon={<PeopleIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Users</span>
              <Chip label="247" size="small" sx={{ bgcolor: "#334155", color: "#e2e8f0" }} />
            </Button>

            <Typography variant="caption" sx={{ color: "#94a3b8", px: 2, pt: 2 }}>
              SECURITY
            </Typography>

            <Button component={RouterLink} to="/karnovate/security" startIcon={<SecurityIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
              Security Policies
            </Button>

            <Button component={RouterLink} to="/karnovate/audit" startIcon={<NotificationsIcon />} sx={{ justifyContent: "space-between", color: "#fff", px: 2, bgcolor: "#334155", borderLeft: "4px solid #f97316" }}>
              <span>Audit Logs</span>
              <Box sx={{ width: 8, height: 8, bgcolor: "#ef4444", borderRadius: "50%" }} />
            </Button>

            <Typography variant="caption" sx={{ color: "#94a3b8", px: 2, pt: 2 }}>
              ANALYTICS
            </Typography>

            <Button component={RouterLink} to="/karnovate/alerts" startIcon={<NotificationsIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Alerts</span>
              <Chip label="3" size="small" sx={{ bgcolor: "#dc2626", color: "#fff" }} />
            </Button>
          </Stack>
        </Box>

        <Box sx={{ p: 2, borderTop: "1px solid #334155" }}>
          <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" />
              <Box>
                <Typography variant="body2" fontWeight={600}>
                  Michael Chen
                </Typography>
                <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                  Super Admin
                </Typography>
              </Box>
            </Stack>
            <SettingsIcon sx={{ color: "#94a3b8", fontSize: 18 }} />
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Box>
              <Typography variant="h5" fontWeight={600} color="text.primary">
                Notifications
              </Typography>
              <Breadcrumbs sx={{ mt: 0.5 }}>
                <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
                  Home
                </MuiLink>
                <MuiLink component={RouterLink} to="/karnovate/iam" underline="hover" color="text.secondary">
                  IAM
                </MuiLink>
                <Typography color="text.primary">Notifications</Typography>
              </Breadcrumbs>
            </Box>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <IconButton>
                <NotificationsIcon />
              </IconButton>
              <IconButton>
                <PeopleIcon />
              </IconButton>
              <Button variant="contained" onClick={markAllAsRead}>
                Mark All Read
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ p: 4 }}>
          <Paper variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ px: 3, py: 2, borderBottom: "1px solid", borderColor: "divider" }}>
              {filterTabs.map((tab) => (
                <Button
                  key={tab.label}
                  onClick={() => setSelectedFilter(tab.label)}
                  variant={selectedFilter === tab.label ? "contained" : "text"}
                >
                  {tab.label} ({tab.count})
                </Button>
              ))}
              <Button color="error" startIcon={<CloseIcon />} sx={{ ml: "auto" }} onClick={clearAll}>
                Clear All
              </Button>
            </Stack>

            <Stack divider={<Box sx={{ height: 1, bgcolor: "divider" }} />}>
              {notifications.length === 0 ? (
                <Stack spacing={2} alignItems="center" sx={{ p: 6 }}>
                  <NotificationsIcon sx={{ fontSize: 48, color: "#94a3b8" }} />
                  <Typography color="text.secondary">No notifications</Typography>
                </Stack>
              ) : (
                notifications.map((notification) => {
                  const colors = getNotificationColor(notification.type);
                  return (
                    <Box key={notification.id} sx={{ p: 3, bgcolor: notification.read ? "#fff" : "#eff6ff" }}>
                      <Stack direction="row" spacing={2} alignItems="flex-start">
                        <Box sx={{ width: 48, height: 48, bgcolor: colors.bg, color: colors.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          {getNotificationIcon(notification.type)}
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                            <Typography fontWeight={700} color="text.primary">
                              {notification.title}
                              {!notification.read && <Box component="span" sx={{ width: 8, height: 8, bgcolor: "#2563eb", borderRadius: "50%", display: "inline-block", ml: 1 }} />}
                            </Typography>
                            <IconButton size="small" onClick={() => dismissNotification(notification.id)}>
                              <CloseIcon fontSize="small" />
                            </IconButton>
                          </Stack>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                            {notification.description}
                          </Typography>
                          <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap">
                            <Typography variant="caption" color="text.secondary">
                              {notification.time}
                            </Typography>
                            {notification.tags.map((tag) => (
                              <Chip key={tag} label={tag} size="small" />
                            ))}
                          </Stack>
                        </Box>
                      </Stack>
                    </Box>
                  );
                })
              )}
            </Stack>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
