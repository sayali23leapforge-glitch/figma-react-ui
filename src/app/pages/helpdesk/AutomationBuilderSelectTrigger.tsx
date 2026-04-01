import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Grid,
  Radio,
  Stack,
  Typography,
} from "@mui/material";
import { Zap, FileText, Clock, Users, Briefcase, ArrowLeft, ArrowRight } from "lucide-react";

export function AutomationBuilderSelectTrigger() {
  const triggerCategories = [
    { icon: FileText, title: "Ticket Events", triggers: ["Ticket Created", "Ticket Updated", "Status Changed", "Priority Changed"] },
    { icon: Clock, title: "Time-Based Events", triggers: ["SLA Approaching", "SLA Breached", "No Response Time", "Scheduled Time"] },
    { icon: Users, title: "Customer Events", triggers: ["Customer Reply", "VIP Customer Ticket", "Customer Satisfaction", "Customer Escalation"] },
    { icon: Briefcase, title: "Agent Events", triggers: ["Agent Assigned", "Agent Reply", "Agent Workload", "Agent Goes Offline"] },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} mb={1}>
        Automation Builder
      </Typography>
      <Breadcrumbs sx={{ mb: 3 }}>
        <Typography variant="body2" color="primary">Home</Typography>
        <Typography variant="body2" color="primary">Automation</Typography>
        <Typography variant="body2" color="text.primary">Builder</Typography>
      </Breadcrumbs>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 3, mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center" mb={3}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              backgroundColor: "#dbeafe",
              color: "#2563eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Zap size={22} />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Select Trigger Event
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Choose what event will start this automation rule
            </Typography>
          </Box>
        </Stack>

        <Grid container spacing={3}>
          {triggerCategories.map((category) => {
            const Icon = category.icon;
            return (
              <Grid item xs={12} md={6} key={category.title}>
                <Card variant="outlined" sx={{ borderRadius: 2, height: "100%" }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                      <Icon size={24} />
                      <Typography fontWeight={700}>{category.title}</Typography>
                    </Stack>
                    <Stack spacing={1.5}>
                      {category.triggers.map((trigger) => (
                        <Box
                          key={trigger}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            p: 1.5,
                            border: "1px solid #e5e7eb",
                            borderRadius: 2,
                          }}
                        >
                          <Radio name="trigger" size="small" />
                          <Box>
                            <Typography variant="body2" fontWeight={600}>
                              {trigger}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              When {trigger.toLowerCase()}
                            </Typography>
                          </Box>
                        </Box>
                      ))}
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Card>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }}>
        <Button variant="outlined" startIcon={<ArrowLeft size={16} />}>
          Back to Rule Details
        </Button>
        <Button variant="contained" endIcon={<ArrowRight size={16} />}>
          Continue to Conditions
        </Button>
      </Stack>
    </Box>
  );
}
