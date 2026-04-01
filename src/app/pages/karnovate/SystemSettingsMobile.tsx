import { useState } from "react";
import {
  Box,
  Stack,
  Typography,
  Tabs,
  Tab,
  Card,
  TextField,
  MenuItem,
  Button,
} from "@mui/material";
import { Menu, Settings, Mail, Webhook, RotateCw } from "lucide-react";

const tabItems = [
  { value: "general", label: "General", icon: Settings },
  { value: "email", label: "Email", icon: Mail },
  { value: "webhooks", label: "Webhooks", icon: Webhook },
];

export function SystemSettingsMobile() {
  const [activeTab, setActiveTab] = useState("general");
  const [systemName, setSystemName] = useState("Karnovate IAM Enterprise");
  const [systemUrl, setSystemUrl] = useState("https://iam.karnovate.com");
  const [timezone, setTimezone] = useState("UTC (Coordinated Universal Time)");
  const [dateFormat, setDateFormat] = useState("MM/DD/YYYY");
  const [sessionTimeout, setSessionTimeout] = useState("30");

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb", display: "flex", flexDirection: "column" }}>
      <Box sx={{ bgcolor: "#1f2937", color: "common.white" }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 1.5 }}>
          <Button variant="text" sx={{ color: "common.white", minWidth: 0, p: 1 }}>
            <Menu size={22} />
          </Button>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Box
              sx={{
                width: 32,
                height: 32,
                bgcolor: "#f97316",
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              MC
            </Box>
          </Stack>
          <Typography variant="subtitle1" fontWeight={600}>
            System Settings
          </Typography>
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider", px: 2, py: 1 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ color: "text.secondary" }}>
          <Typography variant="caption">Home</Typography>
          <Typography variant="caption">/</Typography>
          <Typography variant="caption">IAM</Typography>
          <Typography variant="caption">/</Typography>
          <Typography variant="caption" color="text.primary">
            System Settings
          </Typography>
        </Stack>
      </Box>

      <Tabs
        value={activeTab}
        onChange={(_, value) => setActiveTab(value)}
        variant="scrollable"
        scrollButtons={false}
        sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}
      >
        {tabItems.map((tab) => {
          const Icon = tab.icon;
          return (
            <Tab
              key={tab.value}
              value={tab.value}
              label={tab.label}
              icon={<Icon size={16} />}
              iconPosition="start"
              sx={{ textTransform: "none", fontWeight: 600 }}
            />
          );
        })}
      </Tabs>

      {activeTab === "general" && (
        <Box sx={{ flex: 1, overflowY: "auto" }}>
          <Box sx={{ p: 2 }}>
            <Card sx={{ p: 2.5, mb: 2 }}>
              <Typography variant="subtitle1" fontWeight={700} color="text.primary">
                General System Settings
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                Configure basic system parameters and behaviors
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                Last updated: Dec 28, 2024 at 3:42 PM
              </Typography>
            </Card>

            <Stack spacing={2}>
              <Card sx={{ p: 2.5 }}>
                <TextField
                  label="System Name"
                  value={systemName}
                  onChange={(e) => setSystemName(e.target.value)}
                  fullWidth
                />
              </Card>

              <Card sx={{ p: 2.5 }}>
                <TextField
                  label="System URL"
                  value={systemUrl}
                  onChange={(e) => setSystemUrl(e.target.value)}
                  fullWidth
                />
              </Card>

              <Card sx={{ p: 2.5 }}>
                <TextField
                  label="Default Timezone"
                  select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  fullWidth
                >
                  {[
                    "UTC (Coordinated Universal Time)",
                    "EST (Eastern Standard Time)",
                    "PST (Pacific Standard Time)",
                    "GMT (Greenwich Mean Time)",
                  ].map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </TextField>
              </Card>

              <Card sx={{ p: 2.5 }}>
                <TextField
                  label="Date Format"
                  select
                  value={dateFormat}
                  onChange={(e) => setDateFormat(e.target.value)}
                  fullWidth
                >
                  {["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD"].map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </TextField>
              </Card>

              <Card sx={{ p: 2.5 }}>
                <TextField
                  label="Session Timeout (minutes)"
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(e.target.value)}
                  fullWidth
                />
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                  Idle sessions will automatically logout after this duration
                </Typography>
              </Card>
            </Stack>
          </Box>

          <Box sx={{ position: "sticky", bottom: 0, bgcolor: "common.white", borderTop: "1px solid", borderColor: "divider", p: 2 }}>
            <Stack spacing={1.5}>
              <Button variant="contained" fullWidth>
                Save All Changes
              </Button>
              <Button variant="outlined" fullWidth startIcon={<RotateCw size={16} />}>
                Change History
              </Button>
            </Stack>
          </Box>
        </Box>
      )}
    </Box>
  );
}
