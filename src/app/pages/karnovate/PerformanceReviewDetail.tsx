import {
  Star,
  TrendingUp,
  Target,
  Award,
  MessageSquare,
  Calendar,
  User,
  CheckCircle,
} from "lucide-react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function PerformanceReviewDetail() {
  const review = {
    employee: {
      name: "Sarah Johnson",
      position: "Senior Developer",
      department: "Engineering",
      avatar: "https://i.pravatar.cc/150?img=1",
      employeeId: "EMP-001",
      manager: "Michael Chen",
    },
    period: "Q4 2025 (Oct - Dec)",
    reviewDate: "January 15, 2026",
    status: "completed",
    overallRating: 4.5,
    reviewCycle: "Quarterly Review",
  };

  const competencyRatings = [
    {
      category: "Technical Skills",
      rating: 4.5,
      weight: 30,
      description: "Strong proficiency in React, TypeScript, and modern web technologies",
      color: "#3B82F6",
    },
    {
      category: "Communication",
      rating: 4.0,
      weight: 20,
      description: "Excellent written and verbal communication with team members",
      color: "#22C55E",
    },
    {
      category: "Problem Solving",
      rating: 5.0,
      weight: 25,
      description: "Outstanding ability to tackle complex technical challenges",
      color: "#8B5CF6",
    },
    {
      category: "Teamwork",
      rating: 4.5,
      weight: 15,
      description: "Great collaboration and mentorship of junior developers",
      color: "#FACC15",
    },
    {
      category: "Leadership",
      rating: 4.0,
      weight: 10,
      description: "Shows initiative in leading small projects and initiatives",
      color: "#EC4899",
    },
  ];

  const goals = [
    {
      title: "Complete E-commerce Platform Redesign",
      status: "completed",
      progress: 100,
      dueDate: "Dec 15, 2025",
      achievement: "Delivered 2 weeks ahead of schedule with excellent code quality",
    },
    {
      title: "Mentor 2 Junior Developers",
      status: "completed",
      progress: 100,
      dueDate: "Dec 31, 2025",
      achievement: "Successfully mentored Emily and John, both showing significant improvement",
    },
    {
      title: "Improve Code Review Process",
      status: "in-progress",
      progress: 80,
      dueDate: "Dec 31, 2025",
      achievement: "Implemented new PR templates and guidelines, adoption ongoing",
    },
  ];

  const achievements = [
    "Led the successful migration to TypeScript, improving code quality by 40%",
    "Reduced build time by 60% through webpack optimization",
    "Created comprehensive documentation for the frontend architecture",
    "Mentored 3 junior developers who received positive feedback",
    "Presented at monthly tech talks on React best practices",
  ];

  const areasForImprovement = [
    "Time management for parallel projects",
    "More proactive communication in cross-functional meetings",
    "Delegation of tasks to team members",
  ];

  const futureGoals = [
    {
      title: "Lead Frontend Architecture Initiative",
      description: "Design and implement scalable frontend architecture for new product line",
      targetDate: "Q2 2026",
    },
    {
      title: "Obtain AWS Certification",
      description: "Complete AWS Solutions Architect certification",
      targetDate: "Q1 2026",
    },
    {
      title: "Expand Leadership Skills",
      description: "Take on team lead responsibilities for mobile app project",
      targetDate: "Q3 2026",
    },
  ];

  const managerComments = {
    strengths:
      "Sarah consistently delivers high-quality work and shows exceptional problem-solving skills. Her technical expertise is invaluable to the team, and she has become a go-to person for complex frontend challenges. Her mentorship of junior developers has been outstanding.",
    improvements:
      "While Sarah excels technically, she could benefit from improving her project management skills when handling multiple initiatives. I would also like to see her take more initiative in cross-team collaborations and strategic planning discussions.",
    overall:
      "Sarah is a top performer and a key contributor to our team's success. Her technical skills and dedication are exemplary. I am excited to see her continue to grow into more leadership responsibilities.",
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4.5) return "#16A34A";
    if (rating >= 3.5) return "#2563EB";
    if (rating >= 2.5) return "#F59E0B";
    return "#DC2626";
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
              <Typography variant="h4" fontWeight={700} color="#111827">
                Performance Review
              </Typography>
              <Chip label="Completed" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
            </Stack>
            <Breadcrumbs sx={{ color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/hrm/performance" underline="hover" color="inherit">
                Performance
              </Link>
              <Typography color="#111827">Review Details</Typography>
            </Breadcrumbs>
          </Box>
          <Button variant="outlined" startIcon={<MessageSquare size={16} />}>
            Export Report
          </Button>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", px: 4, py: 4 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          <Card sx={{ flex: 2, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" spacing={3} alignItems="center">
                <Avatar src={review.employee.avatar} sx={{ width: 80, height: 80 }} />
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h5" fontWeight={700} color="#111827">
                    {review.employee.name}
                  </Typography>
                  <Typography variant="body2" color="#6B7280">
                    {review.employee.position}
                  </Typography>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mt: 2 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <User size={16} color="#6B7280" />
                      <Typography variant="body2" color="#6B7280">
                        {review.employee.department}
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Calendar size={16} color="#6B7280" />
                      <Typography variant="body2" color="#6B7280">
                        {review.period}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" color="#6B7280">
                      Manager: {review.employee.manager}
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, borderRadius: 3, bgcolor: "#F97316", color: "#FFFFFF" }}>
            <CardContent>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                <Award size={24} />
                <Typography fontWeight={600}>Overall Rating</Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="baseline">
                <Typography variant="h3" fontWeight={700}>
                  {review.overallRating}
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.8 }}>
                  / 5.0
                </Typography>
              </Stack>
              <Stack direction="row" spacing={0.5} sx={{ mt: 2 }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    color="#FFFFFF"
                    style={{ fill: star <= Math.floor(review.overallRating) ? "#FFFFFF" : "rgba(255,255,255,0.3)" }}
                  />
                ))}
              </Stack>
              <Typography variant="body2" sx={{ opacity: 0.8, mt: 2 }}>
                Excellent Performance
              </Typography>
            </CardContent>
          </Card>
        </Stack>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 2 }}>
              Competency Ratings
            </Typography>
            <Stack spacing={2}>
              {competencyRatings.map((comp) => (
                <Card key={comp.category} variant="outlined" sx={{ borderRadius: 2, borderColor: "#E5E7EB" }}>
                  <CardContent>
                    <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 2 }}>
                      <Box sx={{ flex: 1 }}>
                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 0.5 }}>
                          <Typography fontWeight={600} color="#111827">
                            {comp.category}
                          </Typography>
                          <Chip label={`${comp.weight}% weight`} size="small" sx={{ bgcolor: "#F3F4F6", color: "#374151" }} />
                        </Stack>
                        <Typography variant="body2" color="#6B7280">
                          {comp.description}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: "right" }}>
                        <Typography variant="h4" fontWeight={700} sx={{ color: getRatingColor(comp.rating) }}>
                          {comp.rating}
                        </Typography>
                        <Stack direction="row" spacing={0.5} sx={{ mt: 0.5 }}>
                          {[1, 2, 3, 4, 5].map((star) => {
                            const fillColor = star <= Math.floor(comp.rating) ? "#F97316" : star - comp.rating < 1 ? "#FDBA74" : "#E5E7EB";
                            return <Star key={star} size={16} color={fillColor} style={{ fill: fillColor }} />;
                          })}
                        </Stack>
                      </Box>
                    </Stack>
                    <LinearProgress variant="determinate" value={comp.rating * 20} sx={{ height: 8, borderRadius: 4 }} />
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                <Target size={20} color="#EA580C" />
                <Typography variant="h6" fontWeight={600} color="#111827">
                  Goals Progress
                </Typography>
              </Stack>
              <Stack spacing={2}>
                {goals.map((goal) => (
                  <Card key={goal.title} variant="outlined" sx={{ borderRadius: 2, borderColor: "#E5E7EB" }}>
                    <CardContent>
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 1 }}>
                        <Typography fontWeight={600} color="#111827">
                          {goal.title}
                        </Typography>
                        <Chip
                          label={goal.status === "completed" ? "Completed" : "In Progress"}
                          sx={{ bgcolor: goal.status === "completed" ? "#DCFCE7" : "#DBEAFE", color: goal.status === "completed" ? "#166534" : "#1D4ED8", fontWeight: 600 }}
                        />
                      </Stack>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                        <Calendar size={16} color="#6B7280" />
                        <Typography variant="body2" color="#6B7280">
                          Due: {goal.dueDate}
                        </Typography>
                      </Stack>
                      <LinearProgress variant="determinate" value={goal.progress} sx={{ height: 8, borderRadius: 4, mb: 1 }} />
                      <Typography variant="body2" color="#6B7280">
                        {goal.achievement}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
                <TrendingUp size={20} color="#16A34A" />
                <Typography variant="h6" fontWeight={600} color="#111827">
                  Key Achievements
                </Typography>
              </Stack>
              <Stack spacing={1.5}>
                {achievements.map((achievement) => (
                  <Stack key={achievement} direction="row" spacing={1} alignItems="flex-start">
                    <CheckCircle size={16} color="#16A34A" />
                    <Typography variant="body2" color="#374151">
                      {achievement}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
              <Box sx={{ mt: 3, pt: 3, borderTop: "1px solid #E5E7EB" }}>
                <Typography fontWeight={600} color="#111827" sx={{ mb: 1 }}>
                  Areas for Improvement
                </Typography>
                <Stack spacing={1}>
                  {areasForImprovement.map((area) => (
                    <Stack key={area} direction="row" spacing={1} alignItems="flex-start">
                      <Box sx={{ width: 6, height: 6, bgcolor: "#F97316", borderRadius: "999px", mt: 1 }} />
                      <Typography variant="body2" color="#374151">
                        {area}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Stack>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 2 }}>
              Manager's Assessment
            </Typography>
            <Stack spacing={2}>
              <Box>
                <Typography fontWeight={600} color="#111827" sx={{ mb: 0.5 }}>
                  Strengths
                </Typography>
                <Typography variant="body2" color="#374151">
                  {managerComments.strengths}
                </Typography>
              </Box>
              <Box>
                <Typography fontWeight={600} color="#111827" sx={{ mb: 0.5 }}>
                  Areas for Development
                </Typography>
                <Typography variant="body2" color="#374151">
                  {managerComments.improvements}
                </Typography>
              </Box>
              <Box>
                <Typography fontWeight={600} color="#111827" sx={{ mb: 0.5 }}>
                  Overall Comments
                </Typography>
                <Typography variant="body2" color="#374151">
                  {managerComments.overall}
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 2 }}>
              Goals for Next Period
            </Typography>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
              {futureGoals.map((goal) => (
                <Card key={goal.title} variant="outlined" sx={{ flex: 1, borderRadius: 2, borderColor: "#E5E7EB" }}>
                  <CardContent>
                    <Typography fontWeight={600} color="#111827" sx={{ mb: 1 }}>
                      {goal.title}
                    </Typography>
                    <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>
                      {goal.description}
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Calendar size={16} color="#6B7280" />
                      <Typography variant="body2" color="#6B7280">
                        Target: {goal.targetDate}
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 2 }}>
              Employee Feedback
            </Typography>
            <TextField
              placeholder="Add your comments and feedback on this review..."
              multiline
              rows={4}
              fullWidth
              sx={{ mb: 2 }}
            />
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
              <Typography variant="body2" color="#6B7280">
                This review has been acknowledged by the employee
              </Typography>
              <Stack direction="row" spacing={2}>
                <Button variant="outlined">Save Draft</Button>
                <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
                  Submit Feedback
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
