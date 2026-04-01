import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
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
import {
  Check,
  FileText,
  Bell,
  Zap,
  MessageCircle,
  Mail,
  MessageSquare,
  Share2,
  ArrowRight,
  X,
  Save,
  Lightbulb,
  AlertTriangle,
} from "lucide-react";

export function AutomationBuilderCreate() {
  const quickTemplates = [
    {
      name: "Auto-Assign High Priority",
      description: "Automatically assign high priority tickets to senior agents",
      category: "Popular",
      categoryColor: "info" as const,
      icon: Zap,
    },
    {
      name: "SLA Reminder",
      description: "Send notifications before SLA deadlines",
      category: "Recommended",
      categoryColor: "success" as const,
      icon: Bell,
    },
    {
      name: "VIP Customer Priority",
      description: "Prioritize and fast track requests from VIP customers",
      category: "warning" as const,
      icon: Check,
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box mb={3}>
        <Typography variant="h4" fontWeight={700} color="text.primary">
          Automation Builder
        </Typography>
        <Breadcrumbs sx={{ mt: 1, color: "text.secondary" }}>
          <Typography variant="body2" color="primary">Home</Typography>
          <Typography variant="body2" color="primary">Automation</Typography>
          <Typography variant="body2" color="text.primary">Builder</Typography>
        </Breadcrumbs>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 3, mb: 4 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center" justifyContent="space-between">
          <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
            {[
              { step: 1, label: "Create Rule", active: true },
              { step: 2, label: "Select Trigger" },
              { step: 3, label: "Add Conditions" },
              { step: 4, label: "Define Actions" },
              { step: 5, label: "Preview Execute" },
            ].map((item, index) => (
              <Stack direction="row" spacing={1} alignItems="center" key={item.step}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: item.active ? "#3b82f6" : "#e5e7eb",
                    color: item.active ? "#fff" : "#6b7280",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 600,
                  }}
                >
                  {item.step}
                </Box>
                <Typography variant="body2" color={item.active ? "primary" : "text.secondary"} fontWeight={500}>
                  {item.label}
                </Typography>
                {index < 4 && <Box sx={{ width: 48, height: 1, backgroundColor: "#d1d5db" }} />}
              </Stack>
            ))}
          </Stack>
          <Button variant="contained">Save Rule</Button>
        </Stack>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      backgroundColor: "#ede9fe",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#7c3aed",
                    }}
                  >
                    <MessageCircle size={24} />
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>
                      Omnichannel Flow
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Unified inbox routing for email, chat, and social messages
                    </Typography>
                  </Box>
                </Stack>

                <Grid container spacing={2} mb={3}>
                  <Grid item xs={12} md={6}>
                    <Box sx={{ p: 2, borderRadius: 2, border: "1px solid #bfdbfe", backgroundColor: "#eff6ff" }}>
                      <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2,
                            backgroundColor: "#3b82f6",
                            color: "#fff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Mail size={20} />
                        </Box>
                        <Box>
                          <Typography fontWeight={700}>Unified Inbox</Typography>
                          <Typography variant="body2" color="text.secondary">
                            Central hub for all incoming messages
                          </Typography>
                        </Box>
                      </Stack>
                      <Stack alignItems="center">
                        <ArrowRight size={20} color="#94a3b8" />
                      </Stack>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Stack spacing={2}>
                      <Box sx={{ p: 2, borderRadius: 2, border: "1px solid #bbf7d0", backgroundColor: "#ecfdf3" }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: 2,
                              backgroundColor: "#22c55e",
                              color: "#fff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Mail size={16} />
                          </Box>
                          <Box>
                            <Typography fontWeight={600} fontSize={14}>
                              Receive Email
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              via SMTP
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>

                      <Box sx={{ p: 2, borderRadius: 2, border: "1px solid #bfdbfe", backgroundColor: "#eff6ff" }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: 2,
                              backgroundColor: "#3b82f6",
                              color: "#fff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <MessageSquare size={16} />
                          </Box>
                          <Box>
                            <Typography fontWeight={600} fontSize={14}>
                              Chat Message
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Instagram, Whatsapp, Facebook
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>

                      <Box sx={{ p: 2, borderRadius: 2, border: "1px solid #e9d5ff", backgroundColor: "#f5f3ff" }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box
                            sx={{
                              width: 32,
                              height: 32,
                              borderRadius: 2,
                              backgroundColor: "#8b5cf6",
                              color: "#fff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Share2 size={16} />
                          </Box>
                          <Box>
                            <Typography fontWeight={600} fontSize={14}>
                              Social Message
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Instagram, Twitter, Facebook
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                    </Stack>
                  </Grid>
                </Grid>

                <Box sx={{ backgroundColor: "#fffbeb", border: "1px solid #fde68a", borderRadius: 2, p: 2 }}>
                  <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                    <Zap size={18} color="#d97706" />
                    <Typography fontWeight={700}>Smart Routing Features</Typography>
                  </Stack>
                  <Stack spacing={1}>
                    {[
                      "Auto-detect message source and priority",
                      "Route based on customer tier and history",
                      "Maintain conversation context across channels",
                      "Unified response templates for all platforms",
                    ].map((item) => (
                      <Stack key={item} direction="row" spacing={1} alignItems="flex-start">
                        <Check size={14} color="#16a34a" />
                        <Typography variant="body2" color="text.secondary">
                          {item}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      backgroundColor: "#dbeafe",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#2563eb",
                      fontWeight: 700,
                    }}
                  >
                    +
                  </Box>
                  <Typography variant="h6" fontWeight={700}>
                    Create New Automation Rule
                  </Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary" mb={3}>
                  Set up basic information for your automation rule
                </Typography>

                <Stack spacing={3}>
                  <Box>
                    <FormLabel sx={{ fontWeight: 600, mb: 1, display: "block" }}>Rule Name *</FormLabel>
                    <TextField
                      fullWidth
                      placeholder="Enter a descriptive name for your rule"
                    />
                    <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                      Choose a clear name that describes what this rule does
                    </Typography>
                  </Box>

                  <Box>
                    <FormLabel sx={{ fontWeight: 600, mb: 1, display: "block" }}>Description</FormLabel>
                    <TextField
                      fullWidth
                      placeholder="Describe what this automation rule will do and when it should trigger"
                      multiline
                      rows={3}
                    />
                    <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                      Optional: Provide additional details about the rule's purpose
                    </Typography>
                  </Box>

                  <Box>
                    <FormLabel sx={{ fontWeight: 600, mb: 1, display: "block" }}>Rule Type *</FormLabel>
                    <Grid container spacing={2}>
                      {[
                        {
                          label: "Ticket Automation",
                          description: "Automate ticket assignment, priority changes, and status updates",
                          icon: FileText,
                          color: "#2563eb",
                          selected: true,
                        },
                        {
                          label: "Notification Automation",
                          description: "Send automated alerts, SMS, or in-app notifications",
                          icon: Bell,
                          color: "#7c3aed",
                        },
                        {
                          label: "Escalation Automation",
                          description: "Automatically escalate tickets based on time or conditions",
                          icon: AlertTriangle,
                          color: "#d97706",
                        },
                        {
                          label: "Workflow Automation",
                          description: "Create complex multi-step workflows and processes",
                          icon: Check,
                          color: "#16a34a",
                        },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <Grid item xs={12} md={6} key={item.label}>
                            <Box
                              sx={{
                                p: 2,
                                borderRadius: 2,
                                border: `2px solid ${item.selected ? "#3b82f6" : "#e5e7eb"}`,
                                backgroundColor: item.selected ? "#eff6ff" : "transparent",
                              }}
                            >
                              <FormControlLabel
                                control={<Radio defaultChecked={item.selected} />}
                                label={
                                  <Box>
                                    <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                                      <Icon size={18} color={item.color} />
                                      <Typography fontWeight={600}>{item.label}</Typography>
                                    </Stack>
                                    <Typography variant="body2" color="text.secondary">
                                      {item.description}
                                    </Typography>
                                  </Box>
                                }
                              />
                            </Box>
                          </Grid>
                        );
                      })}
                    </Grid>
                  </Box>

                  <Box>
                    <FormLabel sx={{ fontWeight: 600, mb: 1, display: "block" }}>Priority Level *</FormLabel>
                    <Select fullWidth defaultValue="Select priority level">
                      <MenuItem value="Select priority level">Select priority level</MenuItem>
                      <MenuItem value="High">High - Execute first when multiple rules are triggered</MenuItem>
                      <MenuItem value="Medium">Medium - Standard priority</MenuItem>
                      <MenuItem value="Low">Low - Execute last</MenuItem>
                    </Select>
                    <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                      Higher priority rules execute first when multiple rules are triggered
                    </Typography>
                  </Box>

                  <Box>
                    <FormLabel sx={{ fontWeight: 600, mb: 1, display: "block" }}>Initial Status</FormLabel>
                    <RadioGroup row defaultValue="active">
                      <FormControlLabel
                        value="draft"
                        control={<Radio />}
                        label={
                          <Stack direction="row" spacing={1} alignItems="center">
                            <FileText size={16} />
                            <Typography variant="body2">Draft</Typography>
                          </Stack>
                        }
                      />
                      <FormControlLabel
                        value="active"
                        control={<Radio />}
                        label={
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Check size={16} />
                            <Typography variant="body2">Active</Typography>
                          </Stack>
                        }
                      />
                    </RadioGroup>
                    <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                      You can activate the rule later after configuring all settings
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} mb={1}>
                  Quick Start Templates
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={2}>
                  Choose from pre-built templates to get started faster
                </Typography>

                <Stack spacing={2}>
                  {quickTemplates.map((template) => {
                    const Icon = template.icon;
                    return (
                      <Box
                        key={template.name}
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          border: "1px solid #e5e7eb",
                          backgroundColor: "#f8fafc",
                        }}
                      >
                        <Stack direction="row" spacing={2} alignItems="flex-start">
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: 2,
                              backgroundColor: "#fff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Icon size={20} />
                          </Box>
                          <Box flex={1}>
                            <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                              <Typography fontWeight={600} fontSize={14}>
                                {template.name}
                              </Typography>
                              <Chip label={template.category} color={template.categoryColor} size="small" />
                            </Stack>
                            <Typography variant="caption" color="text.secondary">
                              {template.description}
                            </Typography>
                          </Box>
                        </Stack>
                        <Button variant="contained" fullWidth size="small" sx={{ mt: 2 }}>
                          Use Template
                        </Button>
                      </Box>
                    );
                  })}
                </Stack>

                <Button variant="outlined" fullWidth sx={{ mt: 2 }}>
                  View All Templates
                </Button>
              </CardContent>
            </Card>

            <Box sx={{ p: 3, borderRadius: 2, border: "1px solid #bfdbfe", backgroundColor: "#eff6ff" }}>
              <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                <Lightbulb size={18} color="#2563eb" />
                <Typography fontWeight={700}>Pro Tip</Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" mb={1}>
                Start with a template and customize it to your needs. This is faster than building from scratch.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Test your automation with draft mode before activating to ensure it works as expected.
              </Typography>
            </Box>
          </Stack>
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between">
        <Button variant="text" startIcon={<X size={16} />}>
          Cancel
        </Button>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" startIcon={<Save size={16} />}>
            Save Draft
          </Button>
          <Button variant="contained" endIcon={<ArrowRight size={16} />}>
            Continue to Triggers
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
