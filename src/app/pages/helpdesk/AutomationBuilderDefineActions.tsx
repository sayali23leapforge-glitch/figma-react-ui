import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Divider,
  Grid,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  Plus,
  ArrowLeft,
  Save,
  Trash2,
  Zap,
  Crown,
  Mail,
  Users,
  Tag,
  Moon,
  Play,
  ArrowRight,
  Check,
} from "lucide-react";

export function AutomationBuilderDefineActions() {
  const quickTemplates = [
    {
      icon: Zap,
      title: "Escalate High Priority",
      description: "Set priority to urgent, assign to team lead, notify manager",
      color: { bg: "#fef2f2", border: "#fecaca" },
    },
    {
      icon: Crown,
      title: "VIP Treatment",
      description: "Assign to senior agent, add VIP tag, send priority email",
      color: { bg: "#f5f3ff", border: "#ddd6fe" },
    },
    {
      icon: Mail,
      title: "Auto Acknowledge",
      description: "Send confirmation email, set status to in progress",
      color: { bg: "#eff6ff", border: "#bfdbfe" },
    },
    {
      icon: Users,
      title: "Round Robin Assign",
      description: "Assign to next available agent using round robin",
      color: { bg: "#ecfdf3", border: "#bbf7d0" },
    },
    {
      icon: Tag,
      title: "Categorize & Tag",
      description: "Set department, add relevant tags, assign category",
      color: { bg: "#fff7ed", border: "#fed7aa" },
    },
    {
      icon: Moon,
      title: "After Hours",
      description: "Set low priority, send auto-response, queue for morning",
      color: { bg: "#fefce8", border: "#fde68a" },
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        {[
          { label: "Create Rule", active: false },
          { label: "Select Trigger", active: false },
          { label: "Add Conditions", active: false },
          { label: "Define Actions", active: true },
          { label: "Preview Execution", active: false },
          { label: "Activate", active: false },
        ].map((step, index) => (
          <Stack direction="row" spacing={1} alignItems="center" key={step.label}>
            <Box
              sx={{
                px: 2,
                py: 1,
                borderRadius: 999,
                display: "flex",
                alignItems: "center",
                gap: 1,
                backgroundColor: step.active ? "#3b82f6" : "#e5e7eb",
                color: step.active ? "#fff" : "#6b7280",
              }}
            >
              <Box
                sx={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  backgroundColor: step.active ? "#fff" : "#9ca3af",
                  color: step.active ? "#3b82f6" : "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                {step.active ? index + 1 : <Check size={12} />}
              </Box>
              <Typography variant="body2" fontWeight={600}>
                {step.label}
              </Typography>
            </Box>
          </Stack>
        ))}
      </Stack>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Automation Builder
          </Typography>
          <Breadcrumbs sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">Automation</Typography>
            <Typography variant="body2" color="text.primary">
              Builder
            </Typography>
          </Breadcrumbs>
        </Box>
        <Button variant="contained">Save Rule</Button>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 2, mb: 4 }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                backgroundColor: "#3b82f6",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Zap size={24} />
            </Box>
            <Box flex={1}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="h6" fontWeight={700}>
                  Rule Summary
                </Typography>
                <Button variant="text" size="small">
                  Review
                </Button>
              </Stack>
              <Typography color="text.secondary" mb={2}>
                Trigger: <Box component="span" sx={{ px: 1, py: 0.5, borderRadius: 1, backgroundColor: "#dbeafe", color: "#1d4ed8", fontSize: 12, fontWeight: 600 }}>Ticket Created</Box> | Conditions: 2 added
              </Typography>
              <Box sx={{ backgroundColor: "#fff", borderRadius: 1.5, p: 2, border: "1px solid #bfdbfe" }}>
                <Typography variant="body2">
                  <strong>IF</strong> <Box component="span" sx={{ px: 1, py: 0.5, borderRadius: 1, backgroundColor: "#f3f4f6", fontSize: 12 }}>Ticket Created</Box> <strong>AND</strong> Customer Type is VIP <strong>AND</strong> Priority is High
                </Typography>
              </Box>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    backgroundColor: "#22c55e",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Play size={18} />
                </Box>
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    Define Actions
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Set what happens when the conditions are met
                  </Typography>
                </Box>
              </Stack>

              <Stack spacing={3}>
                <Box>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                    <Typography fontWeight={600}>Action 1</Typography>
                    <Button size="small" color="error" variant="text" startIcon={<Trash2 size={16} />}>
                      Remove
                    </Button>
                  </Stack>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Typography variant="caption" color="text.secondary">Action Type</Typography>
                      <Select fullWidth size="small" defaultValue="Select action...">
                        <MenuItem value="Select action...">Select action...</MenuItem>
                        <MenuItem value="Assign Agent">Assign Agent</MenuItem>
                        <MenuItem value="Send Email">Send Email</MenuItem>
                        <MenuItem value="Update Status">Update Status</MenuItem>
                      </Select>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="caption" color="text.secondary">Value</Typography>
                      <TextField fullWidth size="small" placeholder="Enter value..." />
                    </Grid>
                  </Grid>
                </Box>

                {[
                  { label: "Action 2", type: "Assign Agent", value: "Senior Support Agent" },
                  { label: "Action 3", type: "Send Email", value: "VIP Customer Notification" },
                ].map((action) => (
                  <Box key={action.label}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                      <Typography fontWeight={600}>{action.label}</Typography>
                      <Button size="small" color="error" variant="text" startIcon={<Trash2 size={16} />}>
                        Remove
                      </Button>
                    </Stack>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <TextField fullWidth size="small" value={action.type} InputProps={{ readOnly: true }} />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField fullWidth size="small" value={action.value} InputProps={{ readOnly: true }} />
                      </Grid>
                    </Grid>
                  </Box>
                ))}

                <Button variant="outlined" startIcon={<Plus size={16} />} sx={{ borderStyle: "dashed" }}>
                  Add Another Action
                </Button>
              </Stack>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 2, mt: 3 }}>
            <CardContent>
              <Typography fontWeight={700} mb={2}>
                Action Preview
              </Typography>
              <Box sx={{ backgroundColor: "#f8fafc", borderRadius: 2, p: 2, border: "1px solid #e5e7eb" }}>
                <Typography variant="body2" fontWeight={600} color="text.secondary" mb={2}>
                  THEN perform these actions:
                </Typography>
                <Stack spacing={1.5}>
                  <Stack direction="row" spacing={1} alignItems="flex-start">
                    <ArrowRight size={16} color="#2563eb" />
                    <Typography variant="body2">
                      <strong>Assign Agent</strong> to Senior Support Agent
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="flex-start">
                    <ArrowRight size={16} color="#2563eb" />
                    <Typography variant="body2">
                      <strong>Send Email</strong> to VIP Customer Notification
                    </Typography>
                  </Stack>
                </Stack>
                <Typography variant="caption" color="text.secondary" mt={2} display="block" fontStyle="italic">
                  Add actions above to see what will happen when the rule triggers
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Quick Action Templates
              </Typography>
              <Stack spacing={2}>
                {quickTemplates.map((template) => {
                  const Icon = template.icon;
                  return (
                    <Box
                      key={template.title}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        border: `1px solid ${template.color.border}`,
                        backgroundColor: template.color.bg,
                        cursor: "pointer",
                      }}
                    >
                      <Stack direction="row" spacing={2} alignItems="flex-start">
                        <Icon size={20} />
                        <Box>
                          <Typography variant="body2" fontWeight={600} mb={0.5}>
                            {template.title}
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
        </Grid>
      </Grid>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mt={4}>
        <Button variant="outlined" startIcon={<ArrowLeft size={16} />}>
          Back to Conditions
        </Button>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" startIcon={<Save size={16} />}>
            Save Draft
          </Button>
          <Button variant="contained" endIcon={<ArrowRight size={16} />}>
            Continue to Preview
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
