import { Outlet, Link as RouterLink, useLocation } from "react-router";
import { useState } from "react";
import { Headset, Shield } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Collapse,
  Divider,
  IconButton,
  Link as MuiLink,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import SecurityIcon from "@mui/icons-material/Security";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PaymentsIcon from "@mui/icons-material/Payments";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import DescriptionIcon from "@mui/icons-material/Description";
import NotificationsIcon from "@mui/icons-material/Notifications";
import HomeIcon from "@mui/icons-material/Home";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import VpnKeyIcon from "@mui/icons-material/VpnKey";

export function KarnovateLayout() {
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState<string[]>(["roles"]);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((item) => item !== section) : [...prev, section]
    );
  };

  const navSections = [
    {
      title: "Overview",
      items: [
        { label: "Dashboard", icon: DashboardIcon, to: "/karnovate" },
        { label: "IAM", icon: VpnKeyIcon, to: "/karnovate/iam" },
        { label: "HRM", icon: PeopleIcon, to: "/karnovate/hrm" },
        { label: "Helpdesk", icon: Headset, to: "/karnovate/helpdesk" },
      ],
    },
    {
      title: "Administration",
      items: [
        { label: "Users", icon: PersonAddIcon, to: "/karnovate/users" },
        { label: "Roles", icon: SecurityIcon, to: "/karnovate/roles" },
        { label: "Applications", icon: BusinessCenterIcon, to: "/karnovate/apps" },
        { label: "Settings", icon: SettingsIcon, to: "/karnovate/settings" },
      ],
    },
    {
      title: "Operations",
      items: [
        { label: "Attendance", icon: AccessTimeIcon, to: "/karnovate/attendance" },
        { label: "Payroll", icon: PaymentsIcon, to: "/karnovate/payroll" },
        { label: "Analytics", icon: BarChartIcon, to: "/karnovate/analytics" },
        { label: "Reports", icon: DescriptionIcon, to: "/karnovate/reports" },
      ],
    },
  ];

  const quickLinks = [
    { label: "Home", icon: HomeIcon, to: "/" },
    { label: "Notifications", icon: NotificationsIcon, to: "/karnovate/notifications" },
    { label: "Support", icon: HelpOutlineIcon, to: "/karnovate/support" },
    { label: "Calendar", icon: CalendarMonthIcon, to: "/karnovate/calendar" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f8fafc" }}>
      <Box
        component="aside"
        sx={{
          width: 280,
          backgroundColor: "#0f172a",
          color: "#e2e8f0",
          display: { xs: "none", lg: "flex" },
          flexDirection: "column",
          px: 2.5,
          py: 3,
        }}
      >
        <Box mb={3}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={{ width: 36, height: 36, borderRadius: 2, backgroundColor: "#1e293b", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Shield size={18} color="#e2e8f0" />
            </Box>
            <Box>
              <Typography variant="subtitle1" fontWeight={700}>Karnovate</Typography>
              <Typography variant="caption" color="#94a3b8">Enterprise Console</Typography>
            </Box>
          </Stack>
        </Box>

        <Stack spacing={2} flex={1}>
          {navSections.map((section) => (
            <Box key={section.title}>
              <Typography variant="caption" color="#94a3b8" sx={{ px: 1, letterSpacing: 1 }}>
                {section.title}
              </Typography>
              <Stack spacing={0.5} mt={1}>
                {section.items.map((item) => (
                  <Button
                    key={item.label}
                    component={RouterLink}
                    to={item.to}
                    startIcon={<item.icon style={{ fontSize: 18 }} />}
                    sx={{
                      justifyContent: "flex-start",
                      textTransform: "none",
                      color: isActive(item.to) ? "#0ea5e9" : "#e2e8f0",
                      backgroundColor: isActive(item.to) ? "rgba(14,165,233,0.12)" : "transparent",
                      "&:hover": { backgroundColor: "rgba(148,163,184,0.12)" },
                    }}
                  >
                    {item.label}
                  </Button>
                ))}
              </Stack>
            </Box>
          ))}
        </Stack>

        <Divider sx={{ borderColor: "#1f2937", my: 2 }} />

        <Stack spacing={1}>
          {quickLinks.map((link) => (
            <Button
              key={link.label}
              component={RouterLink}
              to={link.to}
              startIcon={<link.icon style={{ fontSize: 18 }} />}
              sx={{
                justifyContent: "flex-start",
                textTransform: "none",
                color: "#94a3b8",
                "&:hover": { color: "#e2e8f0", backgroundColor: "rgba(148,163,184,0.12)" },
              }}
            >
              {link.label}
            </Button>
          ))}
        </Stack>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Box
          component="header"
          sx={{
            px: 3,
            py: 2,
            borderBottom: "1px solid",
            borderColor: "divider",
            backgroundColor: "#ffffff",
          }}
        >
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }}>
            <Box>
              <Typography variant="h6" fontWeight={700}>Karnovate</Typography>
              <Stack direction="row" spacing={1} alignItems="center">
                <MuiLink component={RouterLink} to="/" underline="hover" color="text.secondary">
                  Home
                </MuiLink>
                <Typography variant="body2" color="text.secondary">/</Typography>
                <Typography variant="body2" color="text.primary">Karnovate</Typography>
              </Stack>
            </Box>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Chip label="Enterprise" color="info" size="small" variant="outlined" />
              <Button variant="outlined" size="small">Switch App</Button>
              <Avatar src="https://i.pravatar.cc/80?img=12" alt="User" />
            </Stack>
          </Stack>
        </Box>

        <Box component="main" sx={{ flex: 1, p: 3 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
