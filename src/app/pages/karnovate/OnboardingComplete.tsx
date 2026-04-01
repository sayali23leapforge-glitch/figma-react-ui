import { CheckCircle, Laptop, Keyboard, Monitor, Mouse, ArrowLeft, Download, User } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function OnboardingComplete() {
  const checklistItems = [
    {
      title: "Manager Approval",
      description: "Approved by David Martinez on Dec 10, 2024",
      completed: true,
    },
    {
      title: "IT Provisioning",
      description: "Equipment delivered and configured on Dec 14, 2024",
      completed: true,
    },
    {
      title: "Document Verification",
      description: "All documents verified and archived",
      completed: true,
    },
    {
      title: "Training & Orientation",
      description: "Completed orientation sessions and training modules",
      completed: true,
    },
    {
      title: "Access & Permissions",
      description: "All system access and permissions configured",
      completed: true,
    },
  ];

  const equipment = [
    { name: 'MacBook Pro 16" M3', serial: "MBP-3534-987", icon: Laptop },
    { name: 'Dell 27" 4K Monitor', serial: "DELL-9043-562", icon: Monitor },
    { name: "Mechanical Keyboard", serial: "Model: Keychron K8", icon: Keyboard },
    { name: "Wireless Mouse", serial: "Model: Logitech MX Master 3", icon: Mouse },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Onboarding Complete
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">HRM</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Onboarding Complete
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning">
          + New Employee
        </Button>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 4, bgcolor: "#f0fdf4" }}>
        <CardContent sx={{ textAlign: "center" }}>
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              bgcolor: "success.main",
              mx: "auto",
              mb: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CheckCircle size={28} color="#fff" />
          </Box>
          <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
            Onboarding Completed Successfully!
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Sarah Johnson is now fully onboarded and ready to start
          </Typography>
          <Stack direction="row" spacing={4} justifyContent="center">
            {[
              { label: "Start Date", value: "Dec 15, 2024" },
              { label: "Department", value: "Engineering" },
              { label: "Role", value: "Senior Developer" },
            ].map((item, index) => (
              <Box key={item.label} sx={{ px: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  {item.label}
                </Typography>
                <Typography fontWeight={700}>{item.value}</Typography>
                {index < 2 && <Divider sx={{ mt: 2 }} />}
              </Box>
            ))}
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Onboarding Checklist
              </Typography>
              <Stack spacing={2}>
                {checklistItems.map((item) => (
                  <Card key={item.title} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <CheckCircle size={18} color="#16a34a" />
                        <Box>
                          <Typography fontWeight={600}>{item.title}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {item.description}
                          </Typography>
                        </Box>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Equipment Assigned
              </Typography>
              <Grid container spacing={2}>
                {equipment.map((item) => (
                  <Grid item xs={12} md={6} key={item.name}>
                    <Card variant="outlined" sx={{ borderRadius: 3 }}>
                      <CardContent>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            sx={{
                              width: 48,
                              height: 48,
                              borderRadius: 2,
                              bgcolor: "grey.100",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <item.icon size={20} />
                          </Box>
                          <Box>
                            <Typography fontWeight={600}>{item.name}</Typography>
                            <Typography variant="body2" color="text.secondary">
                              {item.serial}
                            </Typography>
                          </Box>
                        </Stack>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Employee Summary
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 56, height: 56 }} />
                  <Box>
                    <Typography fontWeight={700}>Sarah Johnson</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Senior Developer
                    </Typography>
                  </Box>
                </Stack>
                <Stack spacing={1} sx={{ mt: 2 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <User size={16} />
                    <Typography variant="body2">EMP-2024-009</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <ArrowLeft size={16} />
                    <Typography variant="body2">Manager: David Martinez</Typography>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Next Steps
                </Typography>
                <Stack spacing={1}>
                  <Chip label="Send Welcome Email" color="info" />
                  <Chip label="Schedule Team Intro" color="warning" />
                  <Chip label="Assign First Project" color="success" />
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Actions
                </Typography>
                <Stack spacing={1}>
                  <Button variant="outlined" startIcon={<Download size={16} />}>
                    Download Report
                  </Button>
                  <Button variant="contained" color="warning">
                    Create Another Onboarding
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
