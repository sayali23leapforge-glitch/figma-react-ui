import { Box, Button, Grid, IconButton, Paper, Stack, Typography } from "@mui/material";
import { ArrowDown, Eye, HelpCircle, Mail, MoreVertical, Plus, Users, Zap } from "lucide-react";

const flowSteps = [
  { type: "Trigger", icon: Zap, title: "Trigger", desc: "User Registration", color: "primary.main" },
  { type: "Condition", icon: HelpCircle, title: "Condition", desc: "Department = Engineering", color: "secondary.main" },
  { type: "Action", icon: Mail, title: "Action", desc: "Send Welcome Email", color: "success.main" },
  { type: "Action", icon: Users, title: "Action", desc: "Assign to Team", color: "success.main" },
];

const tools = [
  { icon: Zap, label: "Trigger", color: "primary.light" },
  { icon: HelpCircle, label: "Condition", color: "secondary.light" },
  { icon: Mail, label: "Send Email", color: "success.light" },
  { icon: Users, label: "Assign Role", color: "warning.light" },
];

export function AutomationFlowBuilder() {
  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Automation Flow Builder
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Home / Automation / Flow Builder
          </Typography>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Button variant="outlined">Cancel</Button>
          <Button variant="contained">Save Flow</Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} md={9}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
              <Typography fontWeight={700}>Automation Flow</Typography>
              <Stack direction="row" spacing={1}>
                <Button variant="outlined" size="small">
                  Reset
                </Button>
                <Button variant="outlined" size="small" startIcon={<Eye size={14} />}>
                  Preview
                </Button>
              </Stack>
            </Stack>

            <Stack spacing={2}>
              {flowSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Box key={`${step.title}-${index}`}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Paper
                        sx={{
                          bgcolor: step.color,
                          color: "common.white",
                          flex: 1,
                          p: 2.5,
                          borderRadius: 3,
                        }}
                      >
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            sx={{
                              width: 48,
                              height: 48,
                              bgcolor: "rgba(255,255,255,0.15)",
                              borderRadius: 2,
                              display: "grid",
                              placeItems: "center",
                            }}
                          >
                            <Icon size={22} />
                          </Box>
                          <Box>
                            <Typography variant="caption" sx={{ opacity: 0.9 }}>
                              {step.type.toUpperCase()}
                            </Typography>
                            <Typography variant="h6" fontWeight={700}>
                              {step.title}
                            </Typography>
                            <Typography variant="body2" sx={{ opacity: 0.9 }}>
                              {step.desc}
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                      <IconButton>
                        <MoreVertical size={18} />
                      </IconButton>
                    </Stack>
                    {index < flowSteps.length - 1 && (
                      <Box sx={{ display: "flex", justifyContent: "center", my: 2 }}>
                        <ArrowDown size={18} />
                      </Box>
                    )}
                  </Box>
                );
              })}
            </Stack>

            <Button variant="outlined" fullWidth sx={{ mt: 3, borderStyle: "dashed" }} startIcon={<Plus size={16} />}>
              Add Step
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={3}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Typography fontWeight={700} sx={{ mb: 2 }}>
              Toolbox
            </Typography>
            <Stack spacing={1.5}>
              {tools.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Button
                    key={tool.label}
                    variant="outlined"
                    sx={{ justifyContent: "flex-start", bgcolor: tool.color }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Icon size={18} />
                      <Typography variant="body2" fontWeight={600}>
                        {tool.label}
                      </Typography>
                    </Stack>
                  </Button>
                );
              })}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
