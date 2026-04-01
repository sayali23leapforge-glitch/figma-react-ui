import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Chip,
  Button,
  Divider,
} from "@mui/material";
import {
  Shield,
  Users,
  Building2,
  ArrowRight,
  CheckCircle,
  Settings,
  XCircle,
} from "lucide-react";

export function TenantManagementFlow() {
  const flowSteps = [
    {
      number: "1",
      title: "Create Tenant",
      description: "Initialize new tenant with basic information",
      status: "complete",
      icon: Building2,
    },
    {
      number: "2",
      title: "Configure Settings",
      description: "Set up tenant preferences and configurations",
      status: "complete",
      icon: Settings,
    },
    {
      number: "3",
      title: "Assign Users",
      description: "Add users and assign roles",
      status: "current",
      icon: Users,
    },
    {
      number: "4",
      title: "Activate Tenant",
      description: "Enable tenant and grant access",
      status: "pending",
      icon: CheckCircle,
    },
  ];

  const suspensionFlow = [
    {
      step: "Pre-Suspension",
      actions: ["Review tenant activity", "Notify stakeholders", "Document reason"],
      tone: "info",
    },
    {
      step: "Suspension",
      actions: ["Terminate active sessions", "Revoke API access", "Block user logins"],
      tone: "warning",
    },
    {
      step: "Post-Suspension",
      actions: ["Create audit log", "Monitor suspension", "Plan reactivation"],
      tone: "error",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}>
        <Box sx={{ px: { xs: 3, md: 8 }, py: 3 }}>
          <Typography variant="h5" fontWeight={800} color="text.primary">
            Tenant Management Flow (Super Admin)
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Complete workflow for tenant lifecycle management
          </Typography>
        </Box>
      </Box>

      <Box sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Card sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
          <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
            Tenant Creation Workflow
          </Typography>

          <Box sx={{ position: "relative" }}>
            <Box
              sx={{
                position: "absolute",
                top: 32,
                left: 32,
                right: 32,
                height: 2,
                bgcolor: "grey.300",
              }}
            />
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ position: "relative" }}>
              {flowSteps.map((step) => {
                const Icon = step.icon;
                const isComplete = step.status === "complete";
                const isCurrent = step.status === "current";

                return (
                  <Box key={step.number} sx={{ textAlign: "center", flex: 1 }}>
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: "50%",
                        bgcolor: isComplete ? "success.main" : isCurrent ? "primary.main" : "grey.300",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mx: "auto",
                        mb: 2,
                        position: "relative",
                        zIndex: 1,
                      }}
                    >
                      {isComplete ? <CheckCircle size={28} color="white" /> : <Icon size={28} color="white" />}
                    </Box>
                    <Typography variant="subtitle1" fontWeight={700} color="text.primary">
                      {step.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                      {step.description}
                    </Typography>
                    <Chip
                      label={isComplete ? "Complete" : isCurrent ? "In Progress" : "Pending"}
                      size="small"
                      color={isComplete ? "success" : isCurrent ? "primary" : "default"}
                      sx={{ mt: 1.5 }}
                    />
                  </Box>
                );
              })}
            </Stack>
          </Box>
        </Card>

        <Card sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
          <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
            Tenant Suspension Workflow
          </Typography>

          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="stretch">
            {suspensionFlow.map((phase, index) => (
              <Box key={phase.step} sx={{ flex: 1 }}>
                <Card variant="outlined" sx={{ p: 3, bgcolor: "grey.50", height: "100%" }}>
                  <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                    {phase.step}
                  </Typography>
                  <Stack spacing={1}>
                    {phase.actions.map((action) => (
                      <Stack key={action} direction="row" spacing={1} alignItems="flex-start">
                        <CheckCircle size={16} />
                        <Typography variant="body2" color="text.secondary">
                          {action}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Card>
                {index < suspensionFlow.length - 1 && (
                  <Stack alignItems="center" sx={{ my: 2 }}>
                    <ArrowRight size={20} color="#9ca3af" />
                  </Stack>
                )}
              </Box>
            ))}
          </Stack>
        </Card>

        <Card sx={{ p: { xs: 3, md: 4 } }}>
          <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
            Tenant Management Actions
          </Typography>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            {[
              {
                title: "Create New Tenant",
                description: "Add a new organization to the platform",
                icon: Building2,
                color: "primary.main",
                to: "/karnovate/tenants/create",
              },
              {
                title: "View All Tenants",
                description: "Browse and manage existing tenants",
                icon: Users,
                color: "secondary.main",
                to: "/karnovate/tenants/list",
              },
              {
                title: "Suspended Tenants",
                description: "Review and manage suspended accounts",
                icon: XCircle,
                color: "error.main",
                to: "/karnovate/tenants/suspended",
              },
            ].map((action) => {
              const Icon = action.icon;
              return (
                <Card
                  key={action.title}
                  component={RouterLink}
                  to={action.to}
                  variant="outlined"
                  sx={{
                    flex: 1,
                    p: 3,
                    textDecoration: "none",
                    color: "inherit",
                    borderColor: "divider",
                    "&:hover": { borderColor: "primary.main", boxShadow: 2 },
                  }}
                >
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      bgcolor: "grey.100",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: action.color,
                      mb: 2,
                    }}
                  >
                    <Icon size={22} />
                  </Box>
                  <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                    {action.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {action.description}
                  </Typography>
                </Card>
              );
            })}
          </Stack>
        </Card>
      </Box>
    </Box>
  );
}
