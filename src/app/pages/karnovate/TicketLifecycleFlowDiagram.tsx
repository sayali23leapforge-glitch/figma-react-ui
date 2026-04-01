import { Link as RouterLink } from "react-router";
import { Box, Stack, Typography, Card, Link } from "@mui/material";
import { Ticket, ArrowRight, CheckCircle, MessageSquare, Users } from "lucide-react";

export function TicketLifecycleFlowDiagram() {
  const lifecycleSteps = [
    { name: "Created", color: "primary.main", icon: Ticket },
    { name: "Assigned", color: "secondary.main", icon: Users },
    { name: "In Progress", color: "warning.main", icon: MessageSquare },
    { name: "Resolved", color: "success.main", icon: CheckCircle },
    { name: "Closed", color: "grey.600", icon: CheckCircle },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}>
        <Box sx={{ px: { xs: 3, md: 8 }, py: 3 }}>
          <Typography variant="h5" fontWeight={800} color="text.primary">
            Ticket Lifecycle Flow
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Complete workflow from ticket creation to resolution
          </Typography>
        </Box>
      </Box>

      <Box sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Card sx={{ p: { xs: 3, md: 4 } }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center" justifyContent="space-between">
            {lifecycleSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Stack key={step.name} direction="row" spacing={3} alignItems="center" sx={{ flex: 1 }}>
                  <Stack alignItems="center" spacing={1} sx={{ minWidth: 120 }}>
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: "50%",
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
                      {step.name}
                    </Typography>
                  </Stack>
                  {index < lifecycleSteps.length - 1 && <ArrowRight size={28} color="#9ca3af" />}
                </Stack>
              );
            })}
          </Stack>
        </Card>
      </Box>
    </Box>
  );
}
