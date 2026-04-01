import { Box, Button, Grid, Paper, Stack, Typography } from "@mui/material";
import { Link } from "react-router";
import { Check } from "lucide-react";

const showcaseCards = [
  { title: "Client App Flow", subtitle: "Main navigation", items: ["Dashboard", "Users", "Settings"], gradient: "linear-gradient(135deg, #3b82f6, #2563eb)" },
  { title: "IAM Admin Console", subtitle: "Identity & Access", items: ["Main Navigation", "User Management", "Role Management", "Security Policies"], gradient: "linear-gradient(135deg, #8b5cf6, #7c3aed)" },
  { title: "HRM Module", subtitle: "Human Resources", items: ["Employee Management", "Onboarding", "Time & Attendance", "Leave Management", "Payroll", "Performance", "Recruitment"], gradient: "linear-gradient(135deg, #10b981, #059669)" },
  { title: "Ticketing System", subtitle: "HelpDesk Support", items: ["Ticket Management", "Automation Workflows"], gradient: "linear-gradient(135deg, #ec4899, #db2777)" },
  { title: "Automated Email", subtitle: "Email Campaigns", items: ["Campaign Builder", "Scheduled Batch"], gradient: "linear-gradient(135deg, #f97316, #ea580c)" },
  { title: "Direct Mobile Flows", subtitle: "Mobile interfaces", items: ["Authentication Flow", "Notification Guide", "Settings"], gradient: "linear-gradient(135deg, #14b8a6, #0d9488)" },
];

export function ComponentShowcase() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.50", p: 4 }}>
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        <Typography variant="h3" fontWeight={700} sx={{ mb: 3 }}>
          Component Showcase
        </Typography>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          {showcaseCards.map((card) => (
            <Grid item xs={12} md={4} key={card.title}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  color: "common.white",
                  background: card.gradient,
                }}
              >
                <Typography variant="h6" fontWeight={700} sx={{ mb: 0.5 }}>
                  {card.title}
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.85, mb: 2 }}>
                  {card.subtitle}
                </Typography>
                <Stack spacing={1}>
                  {card.items.map((item) => (
                    <Box key={item} sx={{ bgcolor: "rgba(255,255,255,0.2)", borderRadius: 1, px: 2, py: 1 }}>
                      <Typography variant="body2">{item}</Typography>
                    </Box>
                  ))}
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
          <Typography variant="h5" fontWeight={700} sx={{ mb: 2 }}>
            System Overview
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography fontWeight={700} sx={{ mb: 2 }}>
                Frontend Technology
              </Typography>
              <Stack spacing={1}>
                {[
                  "React + TypeScript",
                  "Tailwind CSS v4",
                  "React Router v7",
                  "Recharts for data visualization",
                  "Lucide React icons",
                ].map((item) => (
                  <Stack key={item} direction="row" spacing={1} alignItems="center">
                    <Check size={14} />
                    <Typography variant="body2" color="text.secondary">
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography fontWeight={700} sx={{ mb: 2 }}>
                Features Implemented
              </Typography>
              <Stack spacing={1}>
                {[
                  "286+ fully functional screens",
                  "Comprehensive mock data layer",
                  "Enterprise-grade UI/UX",
                  "Responsive design (Desktop & Mobile)",
                  "API-ready architecture",
                ].map((item) => (
                  <Stack key={item} direction="row" spacing={1} alignItems="center">
                    <Check size={14} />
                    <Typography variant="body2" color="text.secondary">
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Paper>

        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button component={Link} to="/karnovate" variant="contained" color="warning">
            Back to Dashboard
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
