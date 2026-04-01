import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { CheckCircle, Zap, Filter, Play, Save, ArrowLeft, Clock, TrendingUp, AlertTriangle } from "lucide-react";

type Step = 1 | 2 | 3 | 4 | 5 | 6;

export function AutomationBuilder() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [ruleName, setRuleName] = useState("VIP Customer Priority Handling");

  const steps = [
    { number: 1, title: "Create Rule", icon: CheckCircle, completed: true },
    { number: 2, title: "Select Trigger", icon: CheckCircle, completed: currentStep > 2 },
    { number: 3, title: "Add Conditions", icon: Filter, completed: currentStep > 3 },
    { number: 4, title: "Define Actions", icon: Play, completed: currentStep > 4 },
    { number: 5, title: "Preview Execution", icon: TrendingUp, completed: currentStep > 5 },
    { number: 6, title: "Activate", icon: Zap, completed: false },
  ];

  const triggers = [
    "Ticket Created",
    "Status Changed",
    "Assigned to Agent",
    "Customer Reply",
    "SLA Warning",
    "Ticket Resolved",
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box mb={3}>
        <Typography variant="h4" fontWeight={700} color="text.primary">
          Automation Builder
        </Typography>
        <Typography color="text.secondary">Create automated workflows for ticket management</Typography>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 3, mb: 4 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center" justifyContent="space-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = currentStep === step.number;
            return (
              <Stack direction="row" alignItems="center" key={step.number} sx={{ flex: 1 }}>
                <Stack alignItems="center">
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: step.completed ? "#22c55e" : isActive ? "#3b82f6" : "#e5e7eb",
                      color: step.completed || isActive ? "#fff" : "#9ca3af",
                    }}
                  >
                    <Icon size={20} />
                  </Box>
                  <Typography
                    variant="caption"
                    fontWeight={600}
                    sx={{ mt: 1, color: isActive ? "#2563eb" : step.completed ? "#16a34a" : "#9ca3af" }}
                  >
                    {step.title}
                  </Typography>
                </Stack>
                {index < steps.length - 1 && (
                  <Box
                    sx={{
                      flex: 1,
                      height: 4,
                      mx: 2,
                      borderRadius: 999,
                      backgroundColor: step.completed ? "#22c55e" : "#e5e7eb",
                    }}
                  />
                )}
              </Stack>
            );
          })}
        </Stack>
      </Card>

      {currentStep === 1 && (
        <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
          <Box sx={{ backgroundColor: "#ecfdf3", border: "1px solid #bbf7d0", borderRadius: 2, p: 2.5, mb: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <CheckCircle size={24} color="#22c55e" />
              <Box>
                <Typography fontWeight={700} color="text.primary">
                  Rule Ready for Activation
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Your automation rule has been configured and tested successfully
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Grid container spacing={3} mb={3}>
            {[
              { label: "Trigger", value: "Ticket Created" },
              { label: "Conditions", value: "2 conditions" },
              { label: "Actions", value: "3 actions" },
            ].map((item) => (
              <Grid item xs={12} md={4} key={item.label}>
                <Typography variant="body2" color="text.secondary" mb={0.5}>
                  {item.label}
                </Typography>
                <Typography fontWeight={600}>{item.value}</Typography>
              </Grid>
            ))}
          </Grid>

          <Stack spacing={3}>
            <Box>
              <FormLabel sx={{ fontWeight: 600, mb: 1, display: "block" }}>Rule Name</FormLabel>
              <TextField
                fullWidth
                value={ruleName}
                onChange={(e) => setRuleName(e.target.value)}
                size="small"
              />
              <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                Give your rule a descriptive name for easy identification
              </Typography>
            </Box>

            <Box>
              <FormLabel sx={{ fontWeight: 600, mb: 1, display: "block" }}>Activation Mode</FormLabel>
              <Stack spacing={2}>
                <Box sx={{ p: 2, border: "1px solid #d1d5db", borderRadius: 2 }}>
                  <FormControlLabel
                    control={<Radio defaultChecked />}
                    label={
                      <Box>
                        <Typography fontWeight={600}>Activate Immediately</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Rule will start working right after activation
                        </Typography>
                      </Box>
                    }
                  />
                </Box>
                <Box sx={{ p: 2, border: "1px solid #d1d5db", borderRadius: 2 }}>
                  <FormControlLabel
                    control={<Radio />}
                    label={
                      <Box>
                        <Typography fontWeight={600}>Schedule Activation</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Set a specific date and time to activate
                        </Typography>
                      </Box>
                    }
                  />
                </Box>
              </Stack>
            </Box>

            <Box>
              <FormLabel sx={{ fontWeight: 600, mb: 1, display: "block" }}>Notifications</FormLabel>
              <Stack spacing={1}>
                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  label="Email notifications when rule is triggered"
                />
                <FormControlLabel control={<Checkbox />} label="Slack notifications for rule execution" />
                <FormControlLabel control={<Checkbox defaultChecked />} label="Daily summary reports" />
              </Stack>
            </Box>

            <Box>
              <FormLabel sx={{ fontWeight: 600, mb: 1, display: "block" }}>Rule Priority</FormLabel>
              <Select fullWidth size="small" defaultValue="High Priority">
                <MenuItem value="High Priority">High Priority</MenuItem>
                <MenuItem value="Medium Priority">Medium Priority</MenuItem>
                <MenuItem value="Low Priority">Low Priority</MenuItem>
              </Select>
              <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                High priority rules are executed first when multiple rules match
              </Typography>
            </Box>
          </Stack>
        </Card>
      )}

      {currentStep === 2 && (
        <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
          <Box sx={{ backgroundColor: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 2, p: 2.5, mb: 3 }}>
            <Typography fontWeight={700} color="text.primary" mb={0.5}>
              Selected Trigger: Ticket Created
            </Typography>
            <Typography variant="body2" color="text.secondary">
              This rule will run when a new ticket is submitted
            </Typography>
          </Box>

          <Typography variant="h6" fontWeight={700} mb={2}>
            Available Triggers
          </Typography>
          <Grid container spacing={2}>
            {triggers.map((trigger) => (
              <Grid item xs={12} md={6} key={trigger}>
                <Button
                  variant="outlined"
                  fullWidth
                  sx={{
                    textAlign: "left",
                    justifyContent: "flex-start",
                    borderColor: "#3b82f6",
                    backgroundColor: "#eff6ff",
                    color: "text.primary",
                  }}
                >
                  <Box>
                    <Typography fontWeight={600}>{trigger}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Trigger when {trigger.toLowerCase()}
                    </Typography>
                  </Box>
                </Button>
              </Grid>
            ))}
          </Grid>
        </Card>
      )}

      {currentStep === 3 && (
        <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
          <Typography variant="h6" fontWeight={700} mb={1}>
            Add Conditions
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Define when this automation rule should run
          </Typography>

          <Box mb={3}>
            <FormControl component="fieldset">
              <FormLabel sx={{ fontWeight: 600, mb: 1 }}>Condition Logic</FormLabel>
              <RadioGroup row defaultValue="all">
                <FormControlLabel value="all" control={<Radio />} label="ALL conditions must be met" />
                <FormControlLabel value="any" control={<Radio />} label="ANY condition can be met" />
              </RadioGroup>
            </FormControl>
          </Box>

          <Stack spacing={2} mb={3}>
            <Box sx={{ p: 2, border: "1px solid #d1d5db", borderRadius: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <Select fullWidth size="small" defaultValue="Customer Type">
                    <MenuItem value="Customer Type">Customer Type</MenuItem>
                  </Select>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Select fullWidth size="small" defaultValue="is">
                    <MenuItem value="is">is</MenuItem>
                  </Select>
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField fullWidth size="small" value="VIP" />
                </Grid>
              </Grid>
            </Box>

            <Box sx={{ p: 2, border: "1px solid #d1d5db", borderRadius: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <Select fullWidth size="small" defaultValue="Priority">
                    <MenuItem value="Priority">Priority</MenuItem>
                  </Select>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Select fullWidth size="small" defaultValue="is">
                    <MenuItem value="is">is</MenuItem>
                  </Select>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Select fullWidth size="small" defaultValue="High">
                    <MenuItem value="High">High</MenuItem>
                  </Select>
                </Grid>
              </Grid>
            </Box>
          </Stack>

          <Button variant="text">+ Add Another Condition</Button>
        </Card>
      )}

      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" mt={4}>
        <Button
          variant="outlined"
          startIcon={<ArrowLeft size={16} />}
          onClick={() => currentStep > 1 && setCurrentStep((currentStep - 1) as Step)}
          disabled={currentStep === 1}
        >
          Back to Preview
        </Button>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" startIcon={<Save size={16} />}
          >
            Save as Draft
          </Button>
          <Button
            variant="contained"
            color="success"
            startIcon={currentStep === 1 ? <Zap size={16} /> : undefined}
            onClick={() => currentStep < 6 && setCurrentStep((currentStep + 1) as Step)}
          >
            {currentStep === 1 ? "Activate Rule" : "Continue"}
          </Button>
        </Stack>
      </Stack>

      {currentStep === 1 && (
        <Card variant="outlined" sx={{ borderRadius: 2, p: 3, mt: 4 }}>
          <Typography fontWeight={700} mb={2}>
            Performance Estimates
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Stack alignItems="center" textAlign="center">
                <Clock size={28} color="#3b82f6" />
                <Typography variant="h5" fontWeight={700} color="#2563eb" mt={1}>
                  &lt; 2 seconds
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Execution Speed
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Average processing time
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack alignItems="center" textAlign="center">
                <TrendingUp size={28} color="#22c55e" />
                <Typography variant="h5" fontWeight={700} color="#16a34a" mt={1}>
                  15-20
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Expected Matches
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Tickets per day estimated
                </Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Stack alignItems="center" textAlign="center">
                <Zap size={28} color="#8b5cf6" />
                <Typography variant="h5" fontWeight={700} color="#7c3aed" mt={1}>
                  2.5 hours
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Time Saved
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Per day automated
                </Typography>
              </Stack>
            </Grid>
          </Grid>

          <Box sx={{ mt: 3, backgroundColor: "#fffbeb", border: "1px solid #fef3c7", borderRadius: 2, p: 2 }}>
            <Stack direction="row" spacing={2}>
              <AlertTriangle size={18} color="#d97706" />
              <Box>
                <Typography fontWeight={600} fontSize={14}>
                  Important Notice
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  This rule will automatically process matching tickets. Make sure to monitor its performance and adjust as needed.
                  You can pause or modify the rule at any time from the Automation Builder.
                </Typography>
              </Box>
            </Stack>
          </Box>
        </Card>
      )}
    </Box>
  );
}
