import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  Link as MuiLink,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import PeopleIcon from "@mui/icons-material/People";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import PaymentsIcon from "@mui/icons-material/Payments";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import BoltIcon from "@mui/icons-material/Bolt";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

export function EnableProduct() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            Enable Product
          </Typography>
          <Breadcrumbs sx={{ mt: 0.5 }}>
            <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="primary">
              Home
            </MuiLink>
            <MuiLink component={RouterLink} to="/karnovate/apps" underline="hover" color="primary">
              Products & Apps
            </MuiLink>
            <Typography color="text.primary">Enable Product</Typography>
          </Breadcrumbs>
        </Box>
        <Stack direction="row" spacing={1} alignItems="center">
          <Box sx={{ width: 8, height: 8, bgcolor: "#ef4444", borderRadius: "50%" }} />
          <Typography variant="body2" color="text.secondary">
            5 notifications
          </Typography>
        </Stack>
      </Stack>

      <Box sx={{ maxWidth: 900, mx: "auto" }}>
        <Paper variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }} sx={{ mb: 4 }}>
            <Box sx={{ width: 80, height: 80, bgcolor: "#ede9fe", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <PeopleIcon sx={{ fontSize: 36, color: "#7c3aed" }} />
            </Box>
            <Box>
              <Typography variant="h5" fontWeight={700} color="text.primary">
                Human Resource Management
              </Typography>
              <Typography color="text.secondary">Employee management and HR workflows</Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                <Chip label="Business" sx={{ bgcolor: "#ede9fe", color: "#6d28d9", fontWeight: 600 }} />
                <Chip label="HR" sx={{ bgcolor: "#e3f2fd", color: "#1d4ed8", fontWeight: 600 }} />
                <Chip label="Management" sx={{ bgcolor: "#dcfce7", color: "#15803d", fontWeight: 600 }} />
              </Stack>
            </Box>
          </Stack>

          <Box sx={{ mb: 4 }}>
            <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              Product Overview
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              The Human Resource Management system provides comprehensive tools for managing your organization's workforce. It includes employee onboarding, attendance tracking, leave management, performance reviews, and payroll integration capabilities.
            </Typography>

            <Grid container spacing={2}>
              {[
                { icon: <PersonAddIcon />, title: "Employee Onboarding", desc: "Streamlined hiring process" },
                { icon: <AccessTimeIcon />, title: "Attendance Tracking", desc: "Real-time monitoring" },
                { icon: <ShowChartIcon />, title: "Performance Reviews", desc: "360-degree feedback" },
                { icon: <PaymentsIcon />, title: "Payroll Integration", desc: "Automated processing" },
              ].map((feature) => (
                <Grid item xs={12} md={6} key={feature.title}>
                  <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#f8fafc" }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ width: 40, height: 40, bgcolor: "#fff", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}>
                        {feature.icon}
                      </Box>
                      <Box>
                        <Typography fontWeight={700} color="text.primary">
                          {feature.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {feature.desc}
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box sx={{ mb: 4 }}>
            <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              Configuration Requirements
            </Typography>
            <Stack spacing={1.5}>
              {[
                {
                  title: "Database Schema",
                  desc: "Required tables will be created automatically",
                  color: "#16a34a",
                  icon: <CheckCircleIcon sx={{ color: "#16a34a" }} />,
                },
                {
                  title: "Default Permissions",
                  desc: "HR Manager, HR Staff, and Employee roles will be configured",
                  color: "#16a34a",
                  icon: <CheckCircleIcon sx={{ color: "#16a34a" }} />,
                },
                {
                  title: "Integration Points",
                  desc: "IAM integration for user authentication",
                  color: "#16a34a",
                  icon: <CheckCircleIcon sx={{ color: "#16a34a" }} />,
                },
                {
                  title: "Email Configuration",
                  desc: "SMTP settings required for notifications",
                  color: "#ca8a04",
                  icon: <WarningAmberIcon sx={{ color: "#ca8a04" }} />,
                },
              ].map((req) => (
                <Paper key={req.title} variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#f8fafc" }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    {req.icon}
                    <Box>
                      <Typography fontWeight={700} color="text.primary">
                        {req.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {req.desc}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </Box>

          <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#fef9c3", borderColor: "#fde68a", mb: 4 }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <WarningAmberIcon sx={{ color: "#a16207" }} />
              <Box>
                <Typography fontWeight={700} sx={{ color: "#78350f", mb: 1 }}>
                  Important Notice
                </Typography>
                <Typography variant="body2" sx={{ color: "#78350f", mb: 1 }}>
                  Enabling this product will:
                </Typography>
                <List dense>
                  {[
                    "Create necessary database tables and schema",
                    "Configure default roles and permissions",
                    "Enable product-specific features for all tenants",
                    "Send activation notifications to administrators",
                  ].map((item) => (
                    <ListItem key={item} sx={{ py: 0 }}>
                      <ListItemIcon sx={{ minWidth: 24 }}>
                        <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "#a16207" }} />
                      </ListItemIcon>
                      <ListItemText primaryTypographyProps={{ variant: "body2", sx: { color: "#78350f" } }} primary={item} />
                    </ListItem>
                  ))}
                </List>
              </Box>
            </Stack>
          </Paper>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }}>
            <Button component={RouterLink} to="/karnovate/apps" variant="outlined" color="inherit" fullWidth>
              Cancel
            </Button>
            <Button component={RouterLink} to="/karnovate/product-enabled-success" variant="contained" color="warning" fullWidth startIcon={<BoltIcon />}>
              Enable Product
            </Button>
          </Stack>

          <Grid container spacing={2} sx={{ pt: 2, borderTop: "1px solid", borderColor: "divider" }}>
            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#eff6ff" }}>
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                  <MenuBookIcon sx={{ color: "#1d4ed8" }} />
                  <Typography fontWeight={700} color="text.primary">
                    Documentation
                  </Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  Learn about HRM features and setup
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#ecfdf3" }}>
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                  <SupportAgentIcon sx={{ color: "#15803d" }} />
                  <Typography fontWeight={700} color="text.primary">
                    Support
                  </Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  Get help with product enablement
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </Box>
  );
}
