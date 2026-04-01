import { Download, CheckCircle, Users, Scale, TrendingUp } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

export function FinalPerformanceRating() {
  const competencies = [
    {
      name: "Technical Skills",
      rating: 4.5,
      description:
        "Exceptional expertise in React, TypeScript, and modern frontend architecture. Delivered complex features ahead of schedule.",
      color: "success.main",
    },
    {
      name: "Collaboration & Teamwork",
      rating: 4.0,
      description:
        "Strong team player who actively mentors junior developers and facilitates knowledge sharing sessions.",
      color: "success.main",
    },
    {
      name: "Problem Solving",
      rating: 4.0,
      description:
        "Consistently identifies root causes and implements effective solutions. Reduced critical bugs by 35%.",
      color: "success.main",
    },
    {
      name: "Communication",
      rating: 3.5,
      description:
        "Clear technical documentation and code reviews. Opportunity to improve stakeholder communication.",
      color: "primary.main",
    },
    {
      name: "Initiative & Innovation",
      rating: 4.0,
      description:
        "Proactively proposed and implemented performance optimization that improved page load times by 40%.",
      color: "success.main",
    },
  ];

  const achievements = [
    {
      icon: "🚀",
      title: "Product Launch Excellence",
      description:
        "Led frontend development for new customer dashboard, delivered 2 weeks ahead of schedule with zero critical bugs.",
      color: "success.light",
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description:
        "Implemented lazy loading and code splitting, reducing initial bundle size by 45% and improving Core Web Vitals.",
      color: "info.light",
    },
    {
      icon: "👥",
      title: "Mentorship Impact",
      description:
        "Mentored 3 junior developers, established code review guidelines that improved team code quality by 30%.",
      color: "secondary.light",
    },
    {
      icon: "💡",
      title: "Technical Innovation",
      description:
        "Introduced automated testing framework that increased test coverage from 45% to 85%.",
      color: "warning.light",
    },
  ];

  const developmentOpportunities = [
    {
      icon: "🎯",
      title: "Stakeholder Communication",
      description: "Focus on improving non-technical communication for better cross-functional collaboration.",
      color: "info.light",
    },
    {
      icon: "💡",
      title: "Project Management",
      description: "Develop skills in agile methodologies and sprint planning.",
      color: "warning.light",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Final Performance Rating
          </Typography>
          <Typography color="text.secondary">Q1 2024 Performance Summary</Typography>
        </Box>
        <Button variant="outlined" startIcon={<Download size={16} />}>
          Download Report
        </Button>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar sx={{ width: 72, height: 72 }} src="https://i.pravatar.cc/150?img=3" />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h5" fontWeight={700}>
                      John Smith
                    </Typography>
                    <Typography color="text.secondary">Senior Software Engineer</Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                      <Chip label="Overall Rating: 4.1" color="success" />
                      <Chip label="Top Performer" color="info" />
                    </Stack>
                  </Box>
                  <Button variant="contained" color="success" startIcon={<CheckCircle size={16} />}>
                    Finalized
                  </Button>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Competency Ratings
                </Typography>
                <Stack spacing={2}>
                  {competencies.map((competency) => (
                    <Card key={competency.name} variant="outlined" sx={{ borderRadius: 3 }}>
                      <CardContent>
                        <Stack spacing={1}>
                          <Stack direction="row" alignItems="center" justifyContent="space-between">
                            <Typography fontWeight={700}>{competency.name}</Typography>
                            <Typography fontWeight={700} sx={{ color: competency.color }}>
                              {competency.rating}/5
                            </Typography>
                          </Stack>
                          <Typography variant="body2" color="text.secondary">
                            {competency.description}
                          </Typography>
                          <LinearProgress
                            variant="determinate"
                            value={(competency.rating / 5) * 100}
                            sx={{ mt: 1, "& .MuiLinearProgress-bar": { bgcolor: competency.color } }}
                          />
                        </Stack>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Achievements
                </Typography>
                <Grid container spacing={2}>
                  {achievements.map((achievement) => (
                    <Grid item xs={12} md={6} key={achievement.title}>
                      <Card variant="outlined" sx={{ borderRadius: 3, bgcolor: achievement.color }}>
                        <CardContent>
                          <Typography variant="h5">{achievement.icon}</Typography>
                          <Typography fontWeight={700} sx={{ mt: 1 }}>
                            {achievement.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {achievement.description}
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Development Opportunities
                </Typography>
                <Stack spacing={2}>
                  {developmentOpportunities.map((item) => (
                    <Card key={item.title} variant="outlined" sx={{ borderRadius: 3, bgcolor: item.color }}>
                      <CardContent>
                        <Typography variant="h5">{item.icon}</Typography>
                        <Typography fontWeight={700} sx={{ mt: 1 }}>
                          {item.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {item.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Summary Metrics
                </Typography>
                <Stack spacing={2}>
                  {[
                    { label: "Team Rank", value: "Top 5%", icon: Users },
                    { label: "Peer Review Score", value: "4.3/5", icon: Scale },
                    { label: "Goals Achieved", value: "92%", icon: TrendingUp },
                  ].map((item) => (
                    <Stack key={item.label} direction="row" spacing={2} alignItems="center">
                      <item.icon size={18} />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          {item.label}
                        </Typography>
                        <Typography fontWeight={700}>{item.value}</Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
