import { Users, CheckCircle, AlertTriangle, Clock, Settings, TrendingUp, Download, ChevronRight } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";

export function PerformanceCalibration() {
  const stats = [
    { label: "Total Reviews", value: "24", subtext: "Ready for calibration", icon: "👥", color: "info.light" },
    { label: "Calibrated", value: "8", subtext: "Consensus reached", icon: "✅", color: "success.light" },
    { label: "Flagged", value: "3", subtext: "Rating discrepancies", icon: "⚠️", color: "warning.light" },
    { label: "Pending", value: "13", subtext: "Awaiting discussion", icon: "⏳", color: "grey.200" },
  ];

  const calibrationQueue = [
    {
      name: "John Smith",
      role: "Senior Software Engineer",
      team: "Frontend Team",
      avatar: "https://i.pravatar.cc/150?img=3",
      selfRating: "4/5",
      selfBadge: "Exceeds",
      managerRating: "3/5",
      managerBadge: "Meets",
      variance: -1,
      priority: "high",
      status: "review",
    },
    {
      name: "Emily Chen",
      role: "Backend Engineer",
      team: "API Team",
      avatar: "https://i.pravatar.cc/150?img=5",
      selfRating: "3/5",
      selfBadge: "Meets",
      managerRating: "4/5",
      managerBadge: "Exceeds",
      variance: 1,
      priority: "medium",
      status: "review",
    },
    {
      name: "Michael Rodriguez",
      role: "DevOps Engineer",
      team: "Infrastructure Team",
      avatar: "https://i.pravatar.cc/150?img=7",
      selfRating: "4/5",
      selfBadge: "Exceeds",
      managerRating: "4/5",
      managerBadge: "Exceeds",
      variance: 0,
      priority: null,
      status: "aligned",
    },
    {
      name: "Sarah Williams",
      role: "Frontend Engineer",
      team: "UI/UX Team",
      avatar: "https://i.pravatar.cc/150?img=9",
      selfRating: "3/5",
      selfBadge: "Meets",
      managerRating: "3/5",
      managerBadge: "Meets",
      variance: 0,
      priority: null,
      status: "aligned",
    },
  ];

  const ratingDistribution = [
    { rating: "5 - Outstanding", count: 2, percentage: 8, color: "secondary.main" },
    { rating: "4 - Exceeds", count: 8, percentage: 33, color: "primary.main" },
    { rating: "3 - Meets", count: 12, percentage: 50, color: "success.main" },
    { rating: "2 - Below", count: 2, percentage: 8, color: "warning.main" },
  ];

  const insights = [
    { text: "20% ratings need self and manager ratings", icon: "📊", color: "info.main" },
    { text: "3 cases show significant variance (>1 point)", icon: "📈", color: "warning.main" },
    { text: "Average rating: 3.4/5 (Meets Expectations+)", icon: "✅", color: "success.main" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Performance Calibration
          </Typography>
          <Typography color="text.secondary">Q1 2024 Calibration Cycle</Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<Settings size={16} />}>
            Configure
          </Button>
          <Button variant="outlined" startIcon={<Download size={16} />}>
            Export
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {stats.map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3, bgcolor: stat.color }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ fontSize: 24 }}>{stat.icon}</Box>
                  <Box>
                    <Typography variant="h5" fontWeight={700}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {stat.subtext}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Calibration Queue
              </Typography>
              <Stack spacing={2}>
                {calibrationQueue.map((employee) => (
                  <Card key={employee.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
                        <Avatar src={employee.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{employee.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {employee.role} · {employee.team}
                          </Typography>
                          <Stack direction="row" spacing={1} sx={{ mt: 1 }} flexWrap="wrap">
                            <Chip label={`Self: ${employee.selfRating}`} size="small" />
                            <Chip label={`Manager: ${employee.managerRating}`} size="small" />
                            {employee.priority && <Chip label={`${employee.priority} priority`} color="warning" size="small" />}
                          </Stack>
                        </Box>
                        <Button variant="outlined" endIcon={<ChevronRight size={16} />}>
                          Review
                        </Button>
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
                Rating Distribution
              </Typography>
              <Stack spacing={2}>
                {ratingDistribution.map((rating) => (
                  <Stack key={rating.rating} spacing={1}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Typography variant="body2">{rating.rating}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {rating.count} · {rating.percentage}%
                      </Typography>
                    </Stack>
                    <LinearProgress
                      variant="determinate"
                      value={rating.percentage}
                      sx={{ bgcolor: "grey.200", "& .MuiLinearProgress-bar": { bgcolor: rating.color } }}
                    />
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Insights
              </Typography>
              <Stack spacing={2}>
                {insights.map((insight) => (
                  <Stack key={insight.text} direction="row" spacing={2} alignItems="center">
                    <Box sx={{ fontSize: 20, color: insight.color }}>{insight.icon}</Box>
                    <Typography variant="body2" color="text.secondary">
                      {insight.text}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
