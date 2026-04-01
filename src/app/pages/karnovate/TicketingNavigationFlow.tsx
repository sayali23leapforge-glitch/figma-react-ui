import { Box, Stack, Typography, Card, Chip } from "@mui/material";
import { Inbox, List, BarChart3, Settings, MessageSquare } from "lucide-react";

export function TicketingNavigationFlow() {
  const navigationItems = [
    {
      icon: Inbox,
      label: "Inbox",
      description: "All incoming tickets",
      count: 42,
      color: "primary.main",
    },
    {
      icon: List,
      label: "My Tickets",
      description: "Assigned to you",
      count: 12,
      color: "secondary.main",
    },
    {
      icon: MessageSquare,
      label: "Channels",
      description: "Communication channels",
      count: 5,
      color: "success.main",
    },
    {
      icon: BarChart3,
      label: "Analytics",
      description: "Performance reports",
      count: null,
      color: "warning.main",
    },
    {
      icon: Settings,
      label: "Settings",
      description: "Configure system",
      count: null,
      color: "grey.600",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}>
        <Box sx={{ px: { xs: 3, md: 8 }, py: 3 }}>
          <Typography variant="h5" fontWeight={800} color="text.primary">
            Ticketing Main Navigation Flow
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Primary navigation structure for ticket management
          </Typography>
        </Box>
      </Box>

      <Box sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} flexWrap="wrap">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.label} sx={{ p: 3, width: { xs: "100%", md: "30%" } }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    bgcolor: item.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "common.white",
                    mb: 2,
                  }}
                >
                  <Icon size={22} />
                </Box>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <Typography variant="subtitle1" fontWeight={700} color="text.primary">
                    {item.label}
                  </Typography>
                  {item.count !== null && <Chip label={item.count} size="small" color="warning" />}
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  {item.description}
                </Typography>
              </Card>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}
