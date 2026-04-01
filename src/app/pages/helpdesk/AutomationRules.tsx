import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import {
  Zap,
  Mail,
  Clock,
  AlertTriangle,
  Tag,
  Archive,
  TrendingUp,
  Plus,
  Download,
  FileText,
  CheckCircle,
  MoreHorizontal,
  Users,
  Star,
  BarChart3,
} from "lucide-react";

export function AutomationRules() {
  const stats = [
    { label: "Active Rules", value: "24", icon: Users, color: "#3b82f6" },
    { label: "Triggered Today", value: "156", icon: Zap, color: "#22c55e" },
    { label: "Time Saved", value: "8.2h", icon: Clock, color: "#8b5cf6" },
    { label: "Success Rate", value: "98%", icon: BarChart3, color: "#f97316" },
  ];

  const rules = [
    {
      id: 1,
      name: "Auto-assign High Priority Tickets",
      description: 'Automatically assigns tickets marked as "High Priority" to senior agents',
      icon: CheckCircle,
      iconColor: "#dcfce7",
      triggered: 23,
      lastRun: "5 min ago",
      status: "active",
    },
    {
      id: 2,
      name: "Send Follow-up Emails",
      description: "Sends automated follow-up emails 24 hours after ticket resolution",
      icon: Mail,
      iconColor: "#dbeafe",
      triggered: 16,
      lastRun: "12 min ago",
      status: "active",
    },
    {
      id: 3,
      name: "SLA Breach Alert",
      description: "Notifies team leads when tickets are approaching SLA deadlines",
      icon: AlertTriangle,
      iconColor: "#fef3c7",
      triggered: 7,
      lastRun: "1 hour ago",
      status: "active",
    },
    {
      id: 4,
      name: "Auto-categorize Tickets",
      description: "Automatically categorizes tickets based on keywords in subject and description",
      icon: Tag,
      iconColor: "#ede9fe",
      triggered: 42,
      lastRun: "2 min ago",
      status: "active",
    },
    {
      id: 5,
      name: "Archive Old Tickets",
      description: "Archives closed tickets that have been inactive for more than 30 days",
      icon: Archive,
      iconColor: "#f3f4f6",
      triggered: 3,
      lastRun: "3 hours ago",
      status: "inactive",
    },
  ];

  const templates = [
    {
      name: "Auto Assignment",
      description: "Automatically assign tickets based on category, priority, or keywords",
      icon: Users,
      color: { bg: "#eff6ff", border: "#dbeafe" },
    },
    {
      name: "SLA Management",
      description: "Set up alerts and escalations for SLA compliance",
      icon: Star,
      color: { bg: "#ecfdf3", border: "#bbf7d0" },
    },
    {
      name: "Email Automation",
      description: "Send automated responses and follow-ups",
      icon: Mail,
      color: { bg: "#f5f3ff", border: "#ddd6fe" },
    },
    {
      name: "Smart Tagging",
      description: "Automatically categorize and tag tickets",
      icon: Tag,
      color: { bg: "#fff7ed", border: "#fed7aa" },
    },
  ];

  const recentActivity = [
    {
      type: "success",
      text: "Auto-assign rule triggered",
      details: "Ticket #1234 assigned to John Doe",
      time: "3 minutes ago",
      color: { bg: "#ecfdf3", text: "#15803d" },
    },
    {
      type: "success",
      text: "Follow-up email sent",
      details: "Ticket #1232 customer feedback",
      time: "15 minutes ago",
      color: { bg: "#ecfdf3", text: "#15803d" },
    },
    {
      type: "warning",
      text: "SLA alert triggered",
      details: "Ticket #1225 approaching deadline",
      time: "1 hour ago",
      color: { bg: "#fffbeb", text: "#b45309" },
    },
    {
      type: "success",
      text: "Ticket auto-categorized",
      details: "Ticket #1225 tagged as 'Technical'",
      time: "2 hours ago",
      color: { bg: "#ecfdf3", text: "#15803d" },
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Automation
          </Typography>
          <Breadcrumbs sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">HelpDesk</Typography>
            <Typography variant="body2" color="text.primary">
              Automation
            </Typography>
          </Breadcrumbs>
        </Box>
        <Button variant="contained" startIcon={<Plus size={16} />}>
          New Rule
        </Button>
      </Stack>

      <Grid container spacing={3} mb={4}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} md={6} lg={3} key={stat.label}>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      backgroundColor: stat.color,
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 2,
                    }}
                  >
                    <Icon size={22} />
                  </Box>
                  <Typography variant="h4" fontWeight={700}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {stat.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" p={3}>
              <Typography variant="h6" fontWeight={700}>
                Automation Rules
              </Typography>
              <Select size="small" defaultValue="All Rules">
                <MenuItem value="All Rules">All Rules</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </Select>
            </Stack>
            <Divider />
            <Stack divider={<Divider />}
            >
              {rules.map((rule) => {
                const Icon = rule.icon;
                return (
                  <Box key={rule.id} sx={{ p: 3 }}>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2,
                          backgroundColor: rule.iconColor,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Icon size={22} />
                      </Box>
                      <Box flex={1}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
                          <Box>
                            <Typography fontWeight={700}>{rule.name}</Typography>
                            <Typography variant="body2" color="text.secondary">
                              {rule.description}
                            </Typography>
                          </Box>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Chip
                              label={rule.status === "active" ? "Active" : "Inactive"}
                              color={rule.status === "active" ? "success" : "default"}
                              size="small"
                            />
                            <Button size="small" variant="text">
                              <MoreHorizontal size={16} />
                            </Button>
                          </Stack>
                        </Stack>
                        <Stack direction={{ xs: "column", md: "row" }} spacing={2} color="text.secondary" mt={2}>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Zap size={14} />
                            <Typography variant="body2">
                              Triggered {rule.triggered} times today
                            </Typography>
                          </Stack>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Clock size={14} />
                            <Typography variant="body2">Last run: {rule.lastRun}</Typography>
                          </Stack>
                        </Stack>
                      </Box>
                    </Stack>
                  </Box>
                );
              })}
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>
                  Quick Actions
                </Typography>
                <Stack spacing={1.5}>
                  <Button variant="outlined" startIcon={<Plus size={16} />}>
                    Create New Rule
                  </Button>
                  <Button variant="outlined" startIcon={<Download size={16} />}>
                    Import Rules
                  </Button>
                  <Button variant="outlined" startIcon={<FileText size={16} />}>
                    Export Rules
                  </Button>
                  <Button variant="outlined" startIcon={<TrendingUp size={16} />}>
                    View Analytics
                  </Button>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>
                  Rule Templates
                </Typography>
                <Stack spacing={2}>
                  {templates.map((template) => {
                    const Icon = template.icon;
                    return (
                      <Box
                        key={template.name}
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          border: `1px solid ${template.color.border}`,
                          backgroundColor: template.color.bg,
                        }}
                      >
                        <Stack direction="row" spacing={2} alignItems="flex-start">
                          <Icon size={20} />
                          <Box>
                            <Typography variant="body2" fontWeight={600}>
                              {template.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {template.description}
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>
                  Recent Activity
                </Typography>
                <Stack spacing={2}>
                  {recentActivity.map((activity, i) => (
                    <Box
                      key={`${activity.text}-${i}`}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        backgroundColor: activity.color.bg,
                        color: activity.color.text,
                      }}
                    >
                      <Typography variant="body2" fontWeight={600}>
                        {activity.text}
                      </Typography>
                      <Typography variant="caption" display="block">
                        {activity.details}
                      </Typography>
                      <Typography variant="caption" display="block" mt={1}>
                        {activity.time}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
