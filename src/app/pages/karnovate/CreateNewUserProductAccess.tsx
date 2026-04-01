import { Box, Button, Grid, Paper, Radio, RadioGroup, FormControlLabel, Stack, Step, StepLabel, Stepper, Typography, Chip } from "@mui/material";
import { Link } from "react-router";
import { Check, Target } from "lucide-react";

export function CreateNewUserProductAccess() {
  const products = [
    { name: "Analytics Pro", subtitle: "Business Intelligence", icon: "📊", color: "primary.light", selected: true, features: ["Full Dashboard Access", "Custom Reports", "Data Export"] },
    { name: "CRM Suite", subtitle: "Customer Management", icon: "💼", color: "secondary.light", selected: true, features: ["Contact Management", "Sales Pipeline", "Email Integration"] },
    { name: "E-Commerce", subtitle: "Online Store", icon: "🛒", color: "success.light", selected: false, features: ["Product Catalog", "Order Management", "Payment Gateway"] },
    { name: "Project Hub", subtitle: "Task Management", icon: "📋", color: "warning.light", selected: false, features: ["Task Tracking", "Team Collaboration", "Time Tracking"] },
    { name: "Finance Pro", subtitle: "Accounting", icon: "💰", color: "error.light", selected: false, features: ["Invoicing", "Expense Tracking", "Financial Reports"] },
    { name: "Learning Hub", subtitle: "Training Platform", icon: "🎓", color: "info.light", selected: false, features: ["Course Management", "Progress Tracking", "Certifications"] },
  ];

  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Create New User
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 0.5 }} alignItems="center">
            <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#1976d2" }}>
              Home
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#1976d2" }}>
              IAM
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography component={Link} to="/karnovate/users" style={{ textDecoration: "none", color: "#1976d2" }}>
              Users
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography color="text.primary">Create</Typography>
          </Stack>
        </Box>
        <Button component={Link} to="/karnovate/users" variant="text">
          ← Back to Users
        </Button>
      </Stack>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
        <Stepper activeStep={2} alternativeLabel>
          {["Basic Info", "Assign Role", "Product Access", "Review"].map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
          <Box sx={{ width: 40, height: 40, bgcolor: "primary.light", borderRadius: 2, display: "grid", placeItems: "center" }}>
            <Target size={18} />
          </Box>
          <Box>
            <Typography fontWeight={700}>Product Access</Typography>
            <Typography variant="body2" color="text.secondary">
              Configure access to specific products and applications
            </Typography>
          </Box>
        </Stack>

        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} md={4} key={product.name}>
              <Paper
                variant="outlined"
                sx={{
                  p: 3,
                  borderRadius: 3,
                  borderColor: product.selected ? "primary.main" : "grey.300",
                  position: "relative",
                  cursor: "pointer",
                }}
              >
                {product.selected && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: -10,
                      right: -10,
                      width: 28,
                      height: 28,
                      bgcolor: "success.main",
                      borderRadius: "50%",
                      display: "grid",
                      placeItems: "center",
                      color: "common.white",
                    }}
                  >
                    <Check size={14} />
                  </Box>
                )}
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 3,
                    bgcolor: product.color,
                    display: "grid",
                    placeItems: "center",
                    fontSize: 24,
                    mb: 2,
                  }}
                >
                  {product.icon}
                </Box>
                <Typography fontWeight={700}>{product.name}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {product.subtitle}
                </Typography>
                <Stack spacing={1}>
                  {product.features.map((feature) => (
                    <Stack key={feature} direction="row" spacing={1} alignItems="center">
                      <Check size={14} color="#16a34a" />
                      <Typography variant="body2">{feature}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Paper>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
        <Typography fontWeight={700} sx={{ mb: 2 }}>
          Access Level Configuration
        </Typography>
        <Grid container spacing={3}>
          {["Analytics Pro Access", "CRM Suite Access"].map((section, index) => (
            <Grid item xs={12} md={6} key={section}>
              <Typography fontWeight={600} sx={{ mb: 1 }}>
                {section}
              </Typography>
              <RadioGroup defaultValue="full">
                {[
                  { value: "full", label: "Full Access", desc: "Complete dashboard and reporting access" },
                  { value: "view", label: "View Only", desc: "Read-only access to dashboards" },
                ].map((opt) => (
                  <Paper key={opt.value} variant="outlined" sx={{ p: 2, borderRadius: 2, mb: 1, bgcolor: opt.value === "full" && index === 0 ? "primary.light" : "transparent" }}>
                    <FormControlLabel
                      value={opt.value}
                      control={<Radio />}
                      label={
                        <Box>
                          <Typography fontWeight={600}>{opt.label}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {opt.desc}
                          </Typography>
                        </Box>
                      }
                    />
                  </Paper>
                ))}
              </RadioGroup>
            </Grid>
          ))}
        </Grid>
      </Paper>

      <Stack direction="row" justifyContent="space-between">
        <Button component={Link} to="/karnovate/create-new-user-basic-info" variant="outlined">
          ← Back
        </Button>
        <Button component={Link} to="/karnovate/users" variant="contained">
          Create User
        </Button>
      </Stack>
    </Box>
  );
}
