import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import {
  Play,
  Clock,
  CheckCircle,
  TrendingUp,
  Save,
  Zap,
  Settings,
  ArrowRight,
  ArrowLeft,
  Pencil,
} from "lucide-react";

export function AutomationBuilderPreview() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Automation Builder
          </Typography>
          <Breadcrumbs sx={{ mt: 1 }}>
            <Typography variant="body2" color="primary">Home</Typography>
            <Typography variant="body2" color="primary">Automation</Typography>
            <Typography variant="body2" color="text.primary">Builder</Typography>
          </Breadcrumbs>
        </Box>
        <Button variant="contained" startIcon={<Save size={16} />}>
          Save Rule
        </Button>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 3, mb: 3 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={2} alignItems="center" justifyContent="space-between">
          {[
            { label: "Create Rule", status: "done" },
            { label: "Select Trigger", status: "done" },
            { label: "Add Conditions", status: "done" },
            { label: "Define Actions", status: "done" },
            { label: "Preview Execution", status: "active" },
            { label: "Activate Rule", status: "pending" },
          ].map((step, index) => (
            <Stack direction="row" spacing={1} alignItems="center" key={step.label} sx={{ flex: 1 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  backgroundColor: step.status === "done" ? "#22c55e" : step.status === "active" ? "#3b82f6" : "#e5e7eb",
                  color: step.status === "pending" ? "#6b7280" : "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                }}
              >
                {step.status === "done" ? <CheckCircle size={18} /> : index + 1}
              </Box>
              <Typography
                variant="body2"
                fontWeight={600}
                color={step.status === "active" ? "primary" : step.status === "done" ? "text.primary" : "text.secondary"}
              >
                {step.label}
              </Typography>
              {index < 5 && (
                <Box
                  sx={{
                    flex: 1,
                    height: 2,
                    mx: 2,
                    backgroundColor: step.status === "done" ? "#22c55e" : step.status === "active" ? "#3b82f6" : "#e5e7eb",
                  }}
                />
              )}
            </Stack>
          ))}
        </Stack>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 3, mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center" mb={3}>
          <Play size={24} color="#2563eb" />
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Preview Rule Execution
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Review how your automation rule will work
            </Typography>
          </Box>
        </Stack>

        <Box sx={{ backgroundColor: "#f8fafc", borderRadius: 2, p: 2, mb: 3 }}>
          <Typography fontWeight={700} mb={2}>
            Rule Summary
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary" mb={0.5}>
                Rule Name
              </Typography>
              <Typography fontWeight={600}>Auto-assign High Priority Tickets</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary" mb={0.5}>
                Status
              </Typography>
              <Chip label="Draft" color="warning" size="small" />
            </Grid>
          </Grid>
        </Box>

        <Box mb={3}>
          <Typography fontWeight={700} mb={2}>
            Execution Flow
          </Typography>
          <Stack spacing={2}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  backgroundColor: "#dbeafe",
                  color: "#2563eb",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Zap size={20} />
              </Box>
              <Box sx={{ flex: 1, backgroundColor: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 2, p: 2 }}>
                <Typography fontWeight={700} mb={0.5}>
                  Trigger
                </Typography>
                <Typography variant="body2">When a new ticket is created</Typography>
              </Box>
            </Stack>

            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Box sx={{ width: 2, height: 24, backgroundColor: "#d1d5db" }} />
            </Box>

            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  backgroundColor: "#ffedd5",
                  color: "#f97316",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Settings size={20} />
              </Box>
              <Box sx={{ flex: 1, backgroundColor: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 2, p: 2 }}>
                <Typography fontWeight={700} mb={1}>
                  Conditions
                </Typography>
                <Stack spacing={0.5}>
                  {[
                    "Priority equals \"High\"",
                    "Category equals \"Technical Issue\"",
                    "Customer tier equals \"Premium\"",
                  ].map((item) => (
                    <Typography key={item} variant="body2" color="text.secondary">
                      • {item}
                    </Typography>
                  ))}
                </Stack>
              </Box>
            </Stack>

            <Box sx={{ display: "flex", justifyContent: "center" }}>
              <Box sx={{ width: 2, height: 24, backgroundColor: "#d1d5db" }} />
            </Box>

            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  backgroundColor: "#dcfce7",
                  color: "#16a34a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <CheckCircle size={20} />
              </Box>
              <Box sx={{ flex: 1, backgroundColor: "#ecfdf3", border: "1px solid #bbf7d0", borderRadius: 2, p: 2 }}>
                <Typography fontWeight={700} mb={1}>
                  Actions
                </Typography>
                <Stack spacing={0.5}>
                  {[
                    "Assign to Alex Morgan",
                    "Set priority to \"Urgent\"",
                    "Send notification to customer",
                    "Add tag \"auto-assigned\"",
                  ].map((item) => (
                    <Typography key={item} variant="body2" color="text.secondary">
                      • {item}
                    </Typography>
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Stack>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" mb={2}>
          <Typography fontWeight={700}>Test Simulation</Typography>
          <Button variant="contained" startIcon={<Play size={16} />}>
            Run Test
          </Button>
        </Stack>
        <Typography variant="body2" color="text.secondary" mb={3}>
          See how your rule would handle sample tickets
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Box sx={{ backgroundColor: "#f8fafc", borderRadius: 2, p: 2, border: "1px solid #e5e7eb" }}>
              <Typography fontWeight={700} mb={2}>
                Sample Ticket
              </Typography>
              <Stack spacing={1}>
                {[
                  { label: "ID", value: "#TKT-7246" },
                  { label: "Subject", value: "Database Connection Error" },
                  { label: "Priority", value: "High", chip: true },
                  { label: "Category", value: "Technical Issue" },
                  { label: "Customer", value: "Premium Tier" },
                ].map((item) => (
                  <Stack direction="row" justifyContent="space-between" key={item.label}>
                    <Typography variant="body2" color="text.secondary">
                      {item.label}:
                    </Typography>
                    {item.chip ? (
                      <Chip label={item.value} color="error" size="small" />
                    ) : (
                      <Typography variant="body2" fontWeight={600}>
                        {item.value}
                      </Typography>
                    )}
                  </Stack>
                ))}
              </Stack>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box sx={{ backgroundColor: "#ecfdf3", borderRadius: 2, p: 2, border: "1px solid #bbf7d0" }}>
              <Typography fontWeight={700} mb={2}>
                Expected Result
              </Typography>
              <Stack spacing={1.5}>
                {[
                  "Rule will be triggered",
                  "Conditions match",
                  "Actions will execute",
                ].map((item) => (
                  <Stack direction="row" spacing={1} alignItems="center" key={item}>
                    <CheckCircle size={16} color="#16a34a" />
                    <Typography variant="body2" color="#15803d">
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
              <Divider sx={{ my: 2, borderColor: "#bbf7d0" }} />
              <Typography variant="body2" color="text.secondary">
                Ticket will be auto-assigned to Alex Morgan with urgent priority
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
        <Typography fontWeight={700} mb={3}>
          Performance Metrics
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} md={3}>
            <Stack alignItems="center" textAlign="center">
              <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                <Clock size={18} color="#2563eb" />
                <Typography variant="body2" color="text.secondary">Execution Time</Typography>
              </Stack>
              <Typography variant="h5" fontWeight={700} color="#2563eb">~2.3s</Typography>
              <Typography variant="caption" color="text.secondary">Average processing</Typography>
            </Stack>
          </Grid>
          <Grid item xs={12} md={3}>
            <Stack alignItems="center" textAlign="center">
              <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                <TrendingUp size={18} color="#16a34a" />
                <Typography variant="body2" color="text.secondary">Success Rate</Typography>
              </Stack>
              <Typography variant="h5" fontWeight={700} color="#16a34a">98.5%</Typography>
              <Typography variant="caption" color="text.secondary">Estimated accuracy</Typography>
            </Stack>
          </Grid>
          <Grid item xs={12} md={3}>
            <Stack alignItems="center" textAlign="center">
              <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                <Zap size={18} color="#f97316" />
                <Typography variant="body2" color="text.secondary">Triggers/Day</Typography>
              </Stack>
              <Typography variant="h5" fontWeight={700} color="#f97316">~15</Typography>
              <Typography variant="caption" color="text.secondary">Expected volume</Typography>
            </Stack>
          </Grid>
          <Grid item xs={12} md={3}>
            <Stack alignItems="center" textAlign="center">
              <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                <Clock size={18} color="#7c3aed" />
                <Typography variant="body2" color="text.secondary">Time Saved</Typography>
              </Stack>
              <Typography variant="h5" fontWeight={700} color="#7c3aed">2.5h</Typography>
              <Typography variant="caption" color="text.secondary">Daily estimate</Typography>
            </Stack>
          </Grid>
        </Grid>
      </Card>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mt={3}>
        <Button variant="outlined" startIcon={<ArrowLeft size={16} />}>
          Back to Actions
        </Button>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" startIcon={<Pencil size={16} />}>
            Edit Rule
          </Button>
          <Button variant="contained" endIcon={<ArrowRight size={16} />}>
            Continue to Activation
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
