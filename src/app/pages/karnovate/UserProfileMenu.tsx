import { Box, Stack, Typography, Card, Button, Chip, Divider } from "@mui/material";
import { Settings, RefreshCw, FileText, Bell, LogOut, ChevronRight } from "lucide-react";

export function UserProfileMenu() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f3f4f6", display: "flex", alignItems: "center", justifyContent: "center", p: 3 }}>
      <Card sx={{ width: "100%", maxWidth: 380, overflow: "hidden" }}>
        <Box sx={{ bgcolor: "#1f2937", color: "common.white", p: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
            <Box sx={{ position: "relative" }}>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop"
                alt="Michael Chen"
                sx={{ width: 64, height: 64, borderRadius: "50%", border: "2px solid white" }}
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: 2,
                  right: 2,
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  bgcolor: "success.main",
                  border: "2px solid #1f2937",
                }}
              />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" fontWeight={700}>
                Michael Chen
              </Typography>
              <Typography variant="body2" color="grey.300">
                michael.chen@karnovate.com
              </Typography>
              <Chip label="Super Admin" size="small" color="warning" sx={{ mt: 1 }} />
            </Box>
          </Stack>

          <Stack direction="row" spacing={2} justifyContent="space-between" sx={{ pt: 2, borderTop: "1px solid", borderColor: "rgba(255,255,255,0.15)" }}>
            {[
              { label: "Tenants", value: "24" },
              { label: "Actions", value: "156" },
              { label: "Uptime", value: "99%" },
            ].map((stat) => (
              <Box key={stat.label} sx={{ textAlign: "center", flex: 1 }}>
                <Typography variant="h6" fontWeight={700}>
                  {stat.value}
                </Typography>
                <Typography variant="caption" color="grey.400">
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        <Box sx={{ p: 2 }}>
          {[
            {
              label: "Account Settings",
              description: "Profile, security & preferences",
              icon: Settings,
              color: "primary.main",
            },
            {
              label: "Switch Tenant",
              description: "Change your active workspace",
              icon: RefreshCw,
              color: "success.main",
              badge: "Acme Corp",
            },
            {
              label: "Activity Log",
              description: "View your recent actions",
              icon: FileText,
              color: "secondary.main",
            },
            {
              label: "Notifications",
              description: "Manage your alerts",
              icon: Bell,
              color: "warning.main",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.label}
                fullWidth
                variant="text"
                sx={{ justifyContent: "space-between", textTransform: "none", py: 1.5 }}
              >
                <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: "grey.100",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: item.color,
                    }}
                  >
                    <Icon size={18} />
                  </Box>
                  <Box sx={{ textAlign: "left" }}>
                    <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                      {item.label}
                    </Typography>
                    {item.badge ? (
                      <Typography variant="caption" color="success.main">
                        {item.badge}
                      </Typography>
                    ) : (
                      <Typography variant="caption" color="text.secondary">
                        {item.description}
                      </Typography>
                    )}
                  </Box>
                </Stack>
                <ChevronRight size={18} color="#9ca3af" />
              </Button>
            );
          })}

          <Divider sx={{ my: 2 }} />

          <Button fullWidth variant="text" color="error" sx={{ justifyContent: "space-between", textTransform: "none", py: 1.5 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  bgcolor: "error.light",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "error.main",
                }}
              >
                <LogOut size={18} />
              </Box>
              <Box textAlign="left">
                <Typography variant="subtitle2" fontWeight={700} color="error.main">
                  Sign Out
                </Typography>
                <Typography variant="caption" color="error.main">
                  End your current session
                </Typography>
              </Box>
            </Stack>
            <ChevronRight size={18} />
          </Button>
        </Box>
      </Card>
    </Box>
  );
}
