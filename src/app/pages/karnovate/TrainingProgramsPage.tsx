import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  Chip,
  Avatar,
  LinearProgress,
  Tabs,
  Tab,
  Link,
} from "@mui/material";
import {
  BookOpen,
  Clock,
  Users,
  Award,
  TrendingUp,
  Calendar,
  Play,
  CheckCircle,
  Star,
} from "lucide-react";

export function TrainingProgramsPage() {
  const [activeTab, setActiveTab] = useState(0);

  const stats = [
    { label: "Active Programs", value: "24", icon: BookOpen, color: "primary.main" },
    { label: "Total Enrollments", value: "387", icon: Users, color: "success.main" },
    { label: "Completion Rate", value: "87%", icon: TrendingUp, color: "secondary.main" },
    { label: "Certifications", value: "142", icon: Award, color: "warning.main" },
  ];

  const featuredPrograms = [
    {
      id: 1,
      title: "Advanced React Development",
      description: "Master modern React patterns, hooks, and performance optimization techniques",
      category: "Technical",
      duration: "8 weeks",
      level: "Advanced",
      enrolled: 45,
      capacity: 50,
      progress: 90,
      instructor: "Sarah Johnson",
      instructorAvatar: "https://i.pravatar.cc/150?img=1",
      rating: 4.8,
      reviews: 28,
      startDate: "April 1, 2026",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
    },
    {
      id: 2,
      title: "Leadership Fundamentals",
      description: "Essential leadership skills for emerging managers and team leads",
      category: "Leadership",
      duration: "6 weeks",
      level: "Intermediate",
      enrolled: 32,
      capacity: 40,
      progress: 80,
      instructor: "Michael Chen",
      instructorAvatar: "https://i.pravatar.cc/150?img=8",
      rating: 4.9,
      reviews: 35,
      startDate: "April 8, 2026",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
    },
    {
      id: 3,
      title: "Data Analytics with Python",
      description: "Learn data analysis, visualization, and machine learning basics with Python",
      category: "Technical",
      duration: "10 weeks",
      level: "Intermediate",
      enrolled: 38,
      capacity: 45,
      progress: 84,
      instructor: "Emily Davis",
      instructorAvatar: "https://i.pravatar.cc/150?img=3",
      rating: 4.7,
      reviews: 22,
      startDate: "April 15, 2026",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
    },
  ];

  const ongoingPrograms = [
    {
      title: "Agile Project Management",
      participants: 28,
      completion: 65,
      nextSession: "Mar 25, 2026",
      instructor: "David Rodriguez",
    },
    {
      title: "UI/UX Design Principles",
      participants: 22,
      completion: 45,
      nextSession: "Mar 26, 2026",
      instructor: "Lisa Chen",
    },
    {
      title: "Cloud Architecture (AWS)",
      participants: 18,
      completion: 80,
      nextSession: "Mar 24, 2026",
      instructor: "James Wilson",
    },
  ];

  const categories = [
    { name: "Technical Skills", count: 12, color: "primary.main" },
    { name: "Leadership", count: 6, color: "secondary.main" },
    { name: "Soft Skills", count: 4, color: "success.main" },
    { name: "Compliance", count: 2, color: "error.main" },
  ];

  const upcomingCourses = [
    {
      title: "Cybersecurity Essentials",
      startDate: "April 22, 2026",
      duration: "4 weeks",
      seats: 30,
    },
    {
      title: "Effective Communication",
      startDate: "May 1, 2026",
      duration: "3 weeks",
      seats: 25,
    },
    {
      title: "DevOps Best Practices",
      startDate: "May 10, 2026",
      duration: "6 weeks",
      seats: 20,
    },
  ];

  const recentCompletions = [
    {
      name: "Alex Morgan",
      course: "Advanced React Development",
      completedDate: "Mar 20, 2026",
      score: 95,
      avatar: "https://i.pravatar.cc/150?img=11",
    },
    {
      name: "Jordan Lee",
      course: "Leadership Fundamentals",
      completedDate: "Mar 18, 2026",
      score: 88,
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Taylor Smith",
      course: "Data Analytics with Python",
      completedDate: "Mar 15, 2026",
      score: 92,
      avatar: "https://i.pravatar.cc/150?img=13",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
          sx={{ px: { xs: 3, md: 8 }, py: 3 }}
        >
          <Box>
            <Typography variant="h4" fontWeight={800} color="text.primary">
              Training & Development
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2">HRM</Typography>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2" color="text.primary">
                Training Programs
              </Typography>
            </Stack>
          </Box>
          <Button variant="contained" color="warning" startIcon={<BookOpen size={16} />}>
            Create Program
          </Button>
        </Stack>
      </Box>

      <Box sx={{ p: { xs: 3, md: 6 } }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} sx={{ p: 3, flex: 1 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                    <Typography variant="h4" fontWeight={700} color="text.primary">
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      bgcolor: "grey.100",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: stat.color,
                    }}
                  >
                    <Icon size={22} />
                  </Box>
                </Stack>
              </Card>
            );
          })}
        </Stack>

        <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)} sx={{ mb: 3 }}>
          {[
            "Featured Programs",
            "Ongoing",
            "Upcoming",
            "Recent Completions",
          ].map((label) => (
            <Tab key={label} label={label} sx={{ textTransform: "none", fontWeight: 600 }} />
          ))}
        </Tabs>

        {activeTab === 0 && (
          <Stack direction={{ xs: "column", lg: "row" }} spacing={3} flexWrap="wrap">
            {featuredPrograms.map((program) => (
              <Card key={program.id} sx={{ width: { xs: "100%", lg: "32%" }, overflow: "hidden" }}>
                <Box
                  sx={{
                    height: 160,
                    bgcolor: "warning.main",
                    display: "flex",
                    alignItems: "flex-end",
                    p: 2,
                    color: "common.white",
                  }}
                >
                  <Box>
                    <Chip label={program.level} size="small" sx={{ mb: 1, bgcolor: "common.white" }} />
                    <Typography variant="h6" fontWeight={700}>
                      {program.title}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ p: 3 }}>
                  <Chip label={program.category} size="small" color="primary" variant="outlined" sx={{ mb: 2 }} />
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {program.description}
                  </Typography>

                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Avatar src={program.instructorAvatar} />
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                        {program.instructor}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Instructor
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack spacing={1} sx={{ mb: 2 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Clock size={16} />
                      <Typography variant="body2" color="text.secondary">
                        {program.duration}
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Users size={16} />
                      <Typography variant="body2" color="text.secondary">
                        {program.enrolled}/{program.capacity}
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Calendar size={16} />
                      <Typography variant="body2" color="text.secondary">
                        {program.startDate}
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Star size={16} />
                      <Typography variant="body2" color="text.secondary">
                        {program.rating} ({program.reviews})
                      </Typography>
                    </Stack>
                  </Stack>

                  <Box sx={{ mb: 2 }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        Enrollment
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {program.progress}%
                      </Typography>
                    </Stack>
                    <LinearProgress variant="determinate" value={program.progress} />
                  </Box>

                  <Button variant="contained" color="warning" fullWidth startIcon={<Play size={16} />}>
                    Enroll Now
                  </Button>
                </Box>
              </Card>
            ))}
          </Stack>
        )}

        {activeTab === 1 && (
          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <Card sx={{ p: 3, flex: 1 }}>
              <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Active Training Sessions
              </Typography>
              <Stack spacing={2}>
                {ongoingPrograms.map((program) => (
                  <Card key={program.title} variant="outlined" sx={{ p: 2 }}>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                          {program.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Instructor: {program.instructor}
                        </Typography>
                      </Box>
                      <Chip label="Active" size="small" color="primary" variant="outlined" />
                    </Stack>
                    <Stack direction="row" spacing={2} sx={{ mb: 1 }}>
                      <Typography variant="caption" color="text.secondary">
                        {program.participants} enrolled
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Next: {program.nextSession}
                      </Typography>
                    </Stack>
                    <LinearProgress variant="determinate" value={program.completion} />
                  </Card>
                ))}
              </Stack>
            </Card>

            <Card sx={{ p: 3, flex: 1 }}>
              <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Categories
              </Typography>
              <Stack spacing={2}>
                {categories.map((category) => (
                  <Card key={category.name} variant="outlined" sx={{ p: 2 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Box sx={{ width: 10, height: 10, borderRadius: "50%", bgcolor: category.color }} />
                        <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                          {category.name}
                        </Typography>
                      </Stack>
                      <Chip label={`${category.count} programs`} size="small" />
                    </Stack>
                  </Card>
                ))}
              </Stack>
            </Card>
          </Stack>
        )}

        {activeTab === 2 && (
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              Upcoming Courses
            </Typography>
            <Stack spacing={2}>
              {upcomingCourses.map((course) => (
                <Card key={course.title} variant="outlined" sx={{ p: 2 }}>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between">
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                        {course.title}
                      </Typography>
                      <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                        <Typography variant="caption" color="text.secondary">
                          Starts {course.startDate}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {course.duration}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {course.seats} seats
                        </Typography>
                      </Stack>
                    </Box>
                    <Button variant="outlined">Notify Me</Button>
                  </Stack>
                </Card>
              ))}
            </Stack>
          </Card>
        )}

        {activeTab === 3 && (
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              Recent Completions
            </Typography>
            <Stack spacing={2}>
              {recentCompletions.map((completion) => (
                <Card key={completion.name} variant="outlined" sx={{ p: 2 }}>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }}>
                    <Avatar src={completion.avatar} sx={{ width: 48, height: 48 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                        {completion.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {completion.course}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Completed on {completion.completedDate}
                      </Typography>
                    </Box>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <CheckCircle size={18} color="#16a34a" />
                      <Typography variant="subtitle2" fontWeight={700} color="text.primary">
                        {completion.score}%
                      </Typography>
                      <Chip label="Certified" size="small" color="success" variant="outlined" />
                    </Stack>
                  </Stack>
                </Card>
              ))}
            </Stack>
          </Card>
        )}
      </Box>
    </Box>
  );
}
