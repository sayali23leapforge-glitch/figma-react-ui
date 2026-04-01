import { Box, Stack, Typography, Card } from "@mui/material";
import { ArrowRight, UserPlus, Mail, ShieldCheck, CheckCircle } from "lucide-react";

export function UserManagementFlowDiagram() {
  const steps = [
    { icon: UserPlus, label: "Create User", description: "Admin initiates user creation", color: "primary.main" },
    { icon: Mail, label: "Send Invitation", description: "Email sent to user", color: "secondary.main" },
    { icon: ShieldCheck, label: "Set Permissions", description: "Assign roles & access", color: "warning.main" },
    { icon: CheckCircle, label: "Activation", description: "User account activated", color: "success.main" },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb", display: "flex", alignItems: "center", justifyContent: "center", p: { xs: 3, md: 6 } }}>
      <Box sx={{ maxWidth: 1200, width: "100%" }}>
        <Box sx={{ textAlign: "center", mb: 6 }}>
          <Typography variant="h2" fontWeight={800} color="text.primary">
            User Management Flow
          </Typography>
        </Box>

        <Card sx={{ p: { xs: 3, md: 5 } }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center" justifyContent="space-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Stack key={step.label} direction="row" spacing={3} alignItems="center" sx={{ flex: 1 }}>
                  <Stack alignItems="center" spacing={1} sx={{ minWidth: 160 }}>
                    <Box
                      sx={{
                        width: 72,
                        height: 72,
                        borderRadius: 3,
                        bgcolor: step.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "common.white",
                      }}
                    >
                      <Icon size={28} />
                    </Box>
                    <Typography variant="subtitle1" fontWeight={700} color="text.primary">
                      {step.label}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" align="center">
                      {step.description}
                    </Typography>
                  </Stack>
                  {index < steps.length - 1 && <ArrowRight size={28} color="#9ca3af" />}
                </Stack>
              );
            })}
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mt: 5, pt: 3, borderTop: "1px solid", borderColor: "divider" }}>
            {[
              {
                title: "User Creation",
                text: "Admin creates new user account with basic information and initial role assignment.",
              },
              {
                title: "Permission Setup",
                text: "Configure access levels, product permissions, and security policies for the user.",
              },
              {
                title: "Activation & Access",
                text: "User receives credentials and gains access to assigned products and features.",
              },
            ].map((item) => (
              <Box key={item.title} sx={{ flex: 1 }}>
                <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.text}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Card>
      </Box>
    </Box>
  );
}
