import { Star, CheckCircle, Clock, Award, Filter, Download } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function PerformanceManagementPage() {
  const performanceTrends = [
    { month: "Jan", overall: 3.9, topPerformers: 4.0 },
    { month: "Feb", overall: 4.0, topPerformers: 4.2 },
    { month: "Mar", overall: 4.2, topPerformers: 4.3 },
    { month: "Apr", overall: 4.3, topPerformers: 4.5 },
    { month: "May", overall: 4.2, topPerformers: 4.4 },
    { month: "Jun", overall: 4.3, topPerformers: 4.5 },
  ];

  const ratingDistribution = [
    { stars: 5, percentage: 42 },
    { stars: 4, percentage: 35 },
    { stars: 3, percentage: 18 },
    { stars: 2, percentage: 4 },
    { stars: 1, percentage: 1 },
  ];

  const topPerformers = [
    { name: "Sarah Mitchell", role: "Design Lead", rating: "4.9", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "David Park", role: "Senior Developer", rating: "4.8", avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "Anna Thompson", role: "Marketing Manager", rating: "4.7", avatar: "https://i.pravatar.cc/150?img=9" },
  ];

  const performanceReviews = [
    {
      name: "Sarah Mitchell",
      role: "Design Lead",
      avatar: "https://i.pravatar.cc/150?img=5",
      department: "Design",
      reviewer: "Michael Chen",
      period: "Q2 2024",
      rating: "4.9",
      status: "Completed",
    },
    {
      name: "David Park",
      role: "Senior Developer",
      avatar: "https://i.pravatar.cc/150?img=11",
      department: "Engineering",
      reviewer: "Sarah Johnson",
      period: "Q2 2024",
      rating: "4.8",
      status: "In Review",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Performance Management
          </Typography>
          <Typography color="text.secondary">Manage reviews and ratings</Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<Filter size={16} />}>
            Filters
          </Button>
          <Button variant="outlined" startIcon={<Download size={16} />}>
            Export
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Performance Trends
              </Typography>
              <Box sx={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="overall" stroke="#3b82f6" strokeWidth={2} />
                    <Line type="monotone" dataKey="topPerformers" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Performance Reviews
              </Typography>
              <Stack spacing={2}>
                {performanceReviews.map((review) => (
                  <Card key={review.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={review.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{review.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {review.role} · {review.department}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Reviewer: {review.reviewer} · {review.period}
                          </Typography>
                        </Box>
                        <Chip label={review.status} color={review.status === "Completed" ? "success" : "warning"} />
                        <Chip label={`Rating ${review.rating}`} color="info" />
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Rating Distribution
                </Typography>
                <Stack spacing={1}>
                  {ratingDistribution.map((rating) => (
                    <Stack key={rating.stars} direction="row" alignItems="center" justifyContent="space-between">
                      <Typography variant="body2">{rating.stars} Stars</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {rating.percentage}%
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Top Performers
                </Typography>
                <Stack spacing={2}>
                  {topPerformers.map((performer) => (
                    <Stack key={performer.name} direction="row" spacing={2} alignItems="center">
                      <Avatar src={performer.avatar} />
                      <Box>
                        <Typography fontWeight={600}>{performer.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {performer.role} · {performer.rating}
                        </Typography>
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
