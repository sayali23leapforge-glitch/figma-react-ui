import { Box, Button, Chip, Grid, IconButton, Paper, Stack, Typography, Avatar } from "@mui/material";
import {
  Menu,
  Bell,
  Users,
  Activity,
  FileText,
  CheckCircle,
  UserPlus,
  Shield,
  Calendar,
  Search,
  Zap,
  Settings as SettingsIcon,
  AlertTriangle,
} from "lucide-react";

export function DashboardMobileView() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.50" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200" }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ px: 2, py: 1.5 }}>
          <IconButton size="small">
            <Menu size={20} />
          </IconButton>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <IconButton size="small" sx={{ position: "relative" }}>
              <Bell size={18} />
              <Box sx={{ position: "absolute", top: 6, right: 6, width: 8, height: 8, bgcolor: "error.main", borderRadius: "50%" }} />
            </IconButton>
            <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop" sx={{ width: 32, height: 32 }} />
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ px: 2, py: 3, bgcolor: "common.white" }}>
        <Typography variant="h6" fontWeight={700}>
          Welcome back, Michael!
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Here's what's happening with your enterprise today.
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ mx: 2, my: 2, p: 2, borderLeft: "4px solid", borderColor: "warning.main", bgcolor: "warning.light" }}>
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <AlertTriangle size={18} />
          <Box>
            <Typography fontWeight={700}>System Maintenance Scheduled</Typography>
            <Typography variant="body2" color="text.secondary">
              Scheduled maintenance on Sunday, January 28, 2024 from 2:00 AM EST to 8:00 AM EST...
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
              <Button size="small" variant="outlined">
                View Details
              </Button>
              <Button size="small" variant="text">
                Dismiss
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Paper>

      <Stack spacing={2} sx={{ mx: 2, mb: 2 }}>
        {[
          { title: "New Feature Available", desc: "Analytics Hub now includes predictive services!", color: "info.light" },
          { title: "Access Request Approved", desc: "Your request for CRM Platform admin access has been approved", color: "success.light" },
        ].map((alert) => (
          <Paper key={alert.title} variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: alert.color }}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <CheckCircle size={16} />
              <Box>
                <Typography fontWeight={600}>{alert.title}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {alert.desc}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        ))}
      </Stack>

      <Box sx={{ px: 2, mb: 2 }}>
        <Grid container spacing={2}>
          {[
            { label: "Active Users", value: "2,847", icon: Users, chip: "+12%", color: "success" },
            { label: "Active Products", value: "6", icon: Activity, chip: "-8%", color: "error" },
            { label: "Open Tickets", value: "142", icon: FileText, chip: "+24%", color: "success" },
            { label: "System Uptime", value: "98.7%", icon: CheckCircle, chip: "+5%", color: "success" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Grid item xs={6} key={stat.label}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <Icon size={16} />
                    <Chip label={stat.chip} size="small" color={stat.color as any} />
                  </Stack>
                  <Typography variant="h6" fontWeight={700}>
                    {stat.value}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      <Box sx={{ px: 2, mb: 2 }}>
        <Typography fontWeight={700} sx={{ mb: 1 }}>
          Quick Actions
        </Typography>
        <Grid container spacing={2}>
          {[
            { label: "Add User", icon: UserPlus },
            { label: "Generate Report", icon: FileText },
            { label: "Manage Access", icon: Shield },
            { label: "Create Ticket", icon: FileText },
            { label: "Schedule Event", icon: Calendar },
            { label: "System Config", icon: SettingsIcon },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <Grid item xs={4} key={action.label}>
                <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2, textAlign: "center" }}>
                  <Icon size={18} />
                  <Typography variant="caption" sx={{ mt: 0.5, display: "block" }}>
                    {action.label}
                  </Typography>
                </Paper>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      <Box sx={{ px: 2, pb: 10 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
          <Typography fontWeight={700}>Recent Activity</Typography>
          <Button size="small">View All</Button>
        </Stack>
        <Paper variant="outlined" sx={{ borderRadius: 2 }}>
          {[
            { title: "New user registered", desc: "Sarah Johnson joined Tenant: Acme Corp", time: "2 minutes ago", icon: Users },
            { title: "Access request approved", desc: "Jane Doe got HRM admin access to Karnovate Hub", time: "15 minutes ago", icon: Shield },
          ].map((activity) => {
            const Icon = activity.icon;
            return (
              <Box key={activity.title} sx={{ p: 2, borderBottom: "1px solid", borderColor: "grey.200" }}>
                <Stack direction="row" spacing={1.5}>
                  <Box sx={{ width: 32, height: 32, bgcolor: "primary.light", borderRadius: 2, display: "grid", placeItems: "center" }}>
                    <Icon size={16} />
                  </Box>
                  <Box>
                    <Typography variant="body2" fontWeight={600}>
                      {activity.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {activity.desc}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                      {activity.time}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            );
          })}
        </Paper>
      </Box>

      <Paper sx={{ position: "fixed", bottom: 0, left: 0, right: 0, borderTop: "1px solid", borderColor: "grey.200" }}>
        <Grid container>
          {[
            { label: "Dashboard", icon: Activity, active: true },
            { label: "Search", icon: Search },
            { label: "Quick Access", icon: Zap },
            { label: "Settings", icon: SettingsIcon },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Grid item xs={3} key={item.label}>
                <Stack alignItems="center" spacing={0.5} sx={{ py: 1.5, color: item.active ? "primary.main" : "text.secondary" }}>
                  <Icon size={18} />
                  <Typography variant="caption">{item.label}</Typography>
                </Stack>
              </Grid>
            );
          })}
        </Grid>
      </Paper>
    </Box>
  );
}
