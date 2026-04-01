import { CheckCircle, Clock, TrendingUp, Download, Eye, Mail } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

export function OfferAcceptance() {
  const stats = [
    { label: "Accepted", value: "6", sublabel: "This month", icon: CheckCircle, color: "success.main" },
    { label: "Onboarding", value: "8", sublabel: "In progress", icon: Clock, color: "info.main" },
    { label: "Started", value: "3", sublabel: "First week", icon: TrendingUp, color: "secondary.main" },
    { label: "Acceptance Rate", value: "85%", sublabel: "This quarter", icon: TrendingUp, color: "warning.main" },
  ];

  const acceptedOffers = [
    {
      name: "Sarah Wilson",
      avatar: "https://i.pravatar.cc/150?img=5",
      role: "Senior Frontend Developer",
      department: "Engineering",
      salary: "$125,000",
      status: "onboarding",
      startDate: "Jan 15, 2024",
      offerDate: "Feb 1, 2024",
      progress: 75,
    },
    {
      name: "David Park",
      avatar: "https://i.pravatar.cc/150?img=8",
      role: "Backend Engineer",
      department: "Engineering",
      salary: "$118,000",
      status: "started",
      startDate: "Jan 18, 2024",
      offerDate: "Feb 5, 2024",
      progress: 100,
    },
    {
      name: "Marcus Johnson",
      avatar: "https://i.pravatar.cc/150?img=12",
      role: "Full Stack Developer",
      department: "Engineering",
      salary: "$110,000",
      status: "onboarding",
      startDate: "Jan 28, 2024",
      offerDate: "Feb 12, 2024",
      progress: 45,
    },
  ];

  const onboardingProgress = [
    { name: "Sarah Wilson", step: "IT Setup Complete", progress: 75, avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Marcus Johnson", step: "IT Setup", progress: 45, avatar: "https://i.pravatar.cc/150?img=12" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Offer Acceptance
        </Typography>
        <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
          <Typography variant="body2">Home</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2">Recruitment</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2" color="text.primary">
            Acceptance
          </Typography>
        </Stack>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
            <Typography variant="h6" fontWeight={700}>
              Acceptance Overview
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="contained" color="success" startIcon={<TrendingUp size={16} />}>
                Track Acceptance
              </Button>
              <Button variant="outlined" startIcon={<Download size={16} />}>
                Export Report
              </Button>
            </Stack>
          </Stack>
          <Grid container spacing={2}>
            {stats.map((stat) => (
              <Grid item xs={12} md={6} lg={3} key={stat.label}>
                <Card variant="outlined" sx={{ borderRadius: 3 }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2,
                          bgcolor: stat.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <stat.icon size={22} color="#fff" />
                      </Box>
                      <Box>
                        <Typography variant="h5" fontWeight={700}>
                          {stat.value}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {stat.label}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {stat.sublabel}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Accepted Offers
              </Typography>
              <Stack spacing={2}>
                {acceptedOffers.map((offer) => (
                  <Card key={offer.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                        <Avatar src={offer.avatar} sx={{ width: 56, height: 56 }} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{offer.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {offer.role} · {offer.department}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Salary: {offer.salary}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Offer Date: {offer.offerDate} · Start Date: {offer.startDate}
                          </Typography>
                          <Box sx={{ mt: 1 }}>
                            <LinearProgress variant="determinate" value={offer.progress} />
                          </Box>
                        </Box>
                        <Stack direction="row" spacing={1}>
                          <Button variant="outlined" startIcon={<Eye size={16} />}>
                            View
                          </Button>
                          <Button variant="outlined" startIcon={<Mail size={16} />}>
                            Message
                          </Button>
                        </Stack>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Onboarding Progress
              </Typography>
              <Stack spacing={2}>
                {onboardingProgress.map((item) => (
                  <Card key={item.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={item.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={600}>{item.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {item.step}
                          </Typography>
                          <LinearProgress variant="determinate" value={item.progress} sx={{ mt: 1 }} />
                        </Box>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
