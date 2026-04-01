import { Link } from "react-router";
import { Building2, Headset } from "lucide-react";
import { Box, Card, CardContent, Container, Grid, Stack, Typography } from "@mui/material";

export function Home() {
  const applications = [
    {
      name: "HelpDesk Pro",
      description: "Support Center - Manage tickets, channels, and automation",
      icon: Headset,
      path: "/helpdesk",
      color: "#3b82f6",
    },
    {
      name: "Karnovate",
      description: "Enterprise Suite - IAM, HRM, Employee Management",
      icon: Building2,
      path: "/karnovate",
      color: "#f97316",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)", py: 10 }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={8}>
          <Typography variant="h3" fontWeight={800} color="#0f172a" mb={1.5}>
            Enterprise Admin Platform
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Select an application to get started
          </Typography>
        </Box>

        <Grid container spacing={4} justifyContent="center">
          {applications.map((app) => {
            const Icon = app.icon;
            return (
              <Grid item xs={12} md={6} key={app.name}>
                <Card
                  component={Link}
                  to={app.path}
                  variant="outlined"
                  sx={{
                    borderRadius: 3,
                    textDecoration: "none",
                    color: "inherit",
                    boxShadow: "0 12px 32px rgba(15, 23, 42, 0.08)",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 18px 40px rgba(15, 23, 42, 0.12)",
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Stack spacing={2}>
                      <Box
                        sx={{
                          width: 64,
                          height: 64,
                          borderRadius: 2,
                          backgroundColor: app.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Icon size={28} color="#fff" />
                      </Box>
                      <Box>
                        <Typography variant="h5" fontWeight={700} mb={1}>
                          {app.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {app.description}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                  <Box sx={{ height: 4, background: "linear-gradient(90deg, transparent, #e2e8f0, transparent)" }} />
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
