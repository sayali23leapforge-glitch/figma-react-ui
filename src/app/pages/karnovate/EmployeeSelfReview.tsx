import { CheckCircle, AlertTriangle, TrendingUp } from "lucide-react";
import {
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

export function EmployeeSelfReview() {
  const reviewSections = [
    {
      icon: "🎯",
      title: "Goals & Achievements",
      subtitle: "Reflect on your goals and what you've achieved",
      progress: 100,
      status: "Complete",
      statusColor: "success",
      color: "success.light",
    },
    {
      icon: "📊",
      title: "Core Competencies",
      subtitle: "Assess your skills and performance across key areas",
      progress: 32,
      status: "In Progress",
      statusColor: "info",
      color: "info.light",
    },
    {
      icon: "🎨",
      title: "Complexity and Modularity Project",
      subtitle: "Target: 70% Completion / Status: Architecture design",
      progress: 85,
      status: "Nearly Complete",
      statusColor: "warning",
      color: "secondary.light",
    },
    {
      icon: "👔",
      title: "Master-Junior Developers",
      subtitle: "Target: 2 developers",
      progress: 0,
      status: "Not Started",
      statusColor: "default",
      color: "warning.light",
    },
    {
      icon: "✅",
      title: "Code Completeness",
      subtitle: "Target: 0% of code to fix",
      progress: 100,
      status: "Complete",
      statusColor: "success",
      color: "success.light",
    },
    {
      icon: "📈",
      title: "Development Areas",
      subtitle: "Identify areas for growth and development",
      progress: 0,
      status: "Enabled",
      statusColor: "info",
      color: "grey.100",
    },
  ];

  const competencyRatings = [
    { skill: "Technical Skills", rating: 4, outOf: 5 },
    { skill: "Communication", rating: 4, outOf: 5 },
    { skill: "Collaboration", rating: 5, outOf: 5 },
    { skill: "Innovation", rating: 4, outOf: 5 },
    { skill: "Recognition", rating: 3, outOf: 5 },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Employee Self Review
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">Self Reviews</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Q1 2024
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning">
          Submit Review
        </Button>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Stack spacing={2}>
            {reviewSections.map((section) => (
              <Card key={section.title} variant="outlined" sx={{ borderRadius: 3, bgcolor: section.color }}>
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ fontSize: 24 }}>{section.icon}</Box>
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                        <Typography fontWeight={700}>{section.title}</Typography>
                        <Chip label={section.status} color={section.statusColor as any} size="small" />
                      </Stack>
                      <Typography variant="body2" color="text.secondary">
                        {section.subtitle}
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={section.progress}
                        sx={{ mt: 1 }}
                      />
                    </Box>
                    <Button variant="outlined">Open</Button>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Competency Ratings
              </Typography>
              <Stack spacing={2}>
                {competencyRatings.map((rating) => (
                  <Box key={rating.skill}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Typography variant="body2">{rating.skill}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {rating.rating}/{rating.outOf}
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={(rating.rating / rating.outOf) * 100}
                      sx={{ mt: 0.5 }}
                    />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3, mt: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Summary
              </Typography>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <CheckCircle size={16} />
                  <Typography variant="body2">2 sections completed</Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <AlertTriangle size={16} />
                  <Typography variant="body2">2 sections pending</Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <TrendingUp size={16} />
                  <Typography variant="body2">Overall progress: 52%</Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
