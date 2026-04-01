import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import CloseIcon from "@mui/icons-material/Close";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import SecurityIcon from "@mui/icons-material/Security";
import StorageIcon from "@mui/icons-material/Storage";
import DescriptionIcon from "@mui/icons-material/Description";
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

export function NotificationsMobile() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "Critical",
      title: "Critical: Multiple Failed Login Attempts",
      description:
        "Detected 5 failed login attempts from IP 192.168.45.120 for user sarah.j@acmecorp.com. Account temporarily locked for security.",
      time: "2 min ago",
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
      time: "2 days ago",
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
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc", display: "flex", flexDirection: "column" }}>
      <Box sx={{ bgcolor: "#1e293b", color: "#fff" }}>
        <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 2 }}>
          <IconButton sx={{ color: "#fff" }}>
            <MenuIcon />
          </IconButton>
          <Typography fontWeight={700}>Notifications</Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <IconButton sx={{ color: "#fff" }}>
              <NotificationsIcon />
            </IconButton>
            <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" sx={{ width: 28, height: 28 }} />
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", p: 2 }}>
        <Button variant="contained" fullWidth startIcon={<CheckCircleIcon />} onClick={markAllAsRead}>
          Mark All Read
        </Button>
      </Box>

      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 2, py: 1, overflowX: "auto" }}>
        <Stack direction="row" spacing={1} sx={{ minWidth: "max-content" }}>
          {filterTabs.map((tab) => (
            <Chip
              key={tab.label}
              label={`${tab.label} (${tab.count})`}
              color={selectedFilter === tab.label ? "primary" : "default"}
              onClick={() => setSelectedFilter(tab.label)}
            />
          ))}
          <Chip label="Clear All" color="error" variant="outlined" />
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 2, py: 1 }}>
        <Breadcrumbs sx={{ fontSize: 12 }}>
          <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
            Home
          </MuiLink>
          <MuiLink component={RouterLink} to="/karnovate/iam" underline="hover" color="text.secondary">
            IAM
          </MuiLink>
          <Typography color="text.primary">Notifications</Typography>
        </Breadcrumbs>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        {notifications.length === 0 ? (
          <Stack spacing={2} alignItems="center" sx={{ p: 6 }}>
            <NotificationsIcon sx={{ fontSize: 48, color: "#94a3b8" }} />
            <Typography color="text.secondary">No notifications</Typography>
          </Stack>
        ) : (
          <Stack divider={<Box sx={{ height: 1, bgcolor: "divider" }} />}> 
            {notifications.map((notification) => {
              const colors = getNotificationColor(notification.type);
              return (
                <Box key={notification.id} sx={{ p: 2, bgcolor: notification.read ? "#fff" : "#eff6ff" }}>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box sx={{ width: 40, height: 40, bgcolor: colors.bg, color: colors.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {getNotificationIcon(notification.type)}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                        <Typography fontWeight={600} color="text.primary" sx={{ fontSize: 14 }}>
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
            })}
          </Stack>
        )}
      </Box>
    </Box>
  );
}
