import { Star, CheckCircle, TrendingUp, Award } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function ManagerReview() {
  const performanceRatings = [
    { category: "Communication", rating: 4, color: "primary.main" },
    { category: "Problem Solving", rating: 5, color: "success.main" },
    { category: "Efficiency", rating: 4, color: "warning.main" },
    { category: "Teamwork", rating: 5, color: "secondary.main" },
    { category: "Outstanding", rating: 5, color: "warning.main" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2,
              bgcolor: "secondary.main",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
            }}
          >
            📋
          </Box>
          <Box>
            <Typography variant="h4" fontWeight={700}>
              Q1 2024 Manager Review
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Review for: Sarah Johnson - Senior Developer | Marketing · Mar 01, 2024
            </Typography>
          </Box>
        </Stack>
        <Button variant="contained" color="warning">
          Edit Review
        </Button>
      </Stack>

      <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
        <Chip icon={<CheckCircle size={14} />} label="Self-rated (5/5)" color="success" />
        <Chip label="Manager Rated (5/5)" color="secondary" />
        <Chip label="Manager Review In-Progress" color="warning" />
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Employee Self-Review Summary
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Review the employee's self-assessment and provide your rating
                </Typography>

                <Grid container spacing={2}>
                  {performanceRatings.map((rating) => (
                    <Grid item xs={12} md={6} key={rating.category}>
                      <Card variant="outlined" sx={{ borderRadius: 3, bgcolor: "grey.50" }}>
                        <CardContent>
                          <Typography fontWeight={700}>{rating.category}</Typography>
                          <Stack direction="row" spacing={0.5} sx={{ mt: 1 }}>
                            {[1, 2, 3, 4, 5].map((index) => (
                              <Star
                                key={index}
                                size={18}
                                fill={index <= rating.rating ? "#facc15" : "none"}
                                color="#facc15"
                              />
                            ))}
                          </Stack>
                          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                            Rating: {rating.rating}/5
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
                  Summary
                </Typography>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Award size={18} />
                    <Typography variant="body2">Top Performer</Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <TrendingUp size={18} />
                    <Typography variant="body2">Overall Rating: 4.6/5</Typography>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
