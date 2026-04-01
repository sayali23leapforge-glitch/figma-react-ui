import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  LinearProgress,
  Link as MuiLink,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import PlaceIcon from "@mui/icons-material/Place";
import PaymentsIcon from "@mui/icons-material/Payments";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PeopleIcon from "@mui/icons-material/People";
import SendIcon from "@mui/icons-material/Send";
import VisibilityIcon from "@mui/icons-material/Visibility";
import BookmarkAddIcon from "@mui/icons-material/BookmarkAdd";
import ShareIcon from "@mui/icons-material/Share";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

export function JobPostingDetail() {
  const jobPosting = {
    id: "JOB-2026-045",
    title: "Senior Frontend Developer",
    department: "Engineering",
    location: "San Francisco, CA (Hybrid)",
    type: "Full-time",
    salary: "$120,000 - $160,000",
    experience: "5+ years",
    posted: "March 15, 2026",
    deadline: "April 15, 2026",
    status: "active",
    applicants: 42,
    views: 387,
    shortlisted: 8,
  };

  const stats = [
    { label: "Total Applicants", value: "42", icon: <PeopleIcon />, color: "#1d4ed8", bg: "#eff6ff", iconBg: "#dbeafe" },
    { label: "Views", value: "387", icon: <VisibilityIcon />, color: "#15803d", bg: "#ecfdf3", iconBg: "#dcfce7" },
    { label: "Shortlisted", value: "8", icon: <BookmarkAddIcon />, color: "#c2410c", bg: "#fff7ed", iconBg: "#fed7aa" },
    { label: "Days Remaining", value: "23", icon: <AccessTimeIcon />, color: "#6b21a8", bg: "#f3e8ff", iconBg: "#e9d5ff" },
  ];

  const jobDescription = {
    overview:
      "We're looking for an experienced Senior Frontend Developer to join our growing Engineering team. You'll be responsible for building high-quality, scalable web applications using modern JavaScript frameworks.",
    responsibilities: [
      "Lead frontend development for our core product features",
      "Mentor junior developers and conduct code reviews",
      "Collaborate with designers, product managers, and backend engineers",
      "Optimize application performance and user experience",
      "Contribute to technical architecture decisions",
      "Maintain high code quality standards and best practices",
    ],
    requirements: [
      "5+ years of professional experience in frontend development",
      "Expert knowledge of React, TypeScript, and modern JavaScript",
      "Strong understanding of HTML5, CSS3, and responsive design",
      "Experience with state management (Redux, MobX, or similar)",
      "Proficiency with RESTful APIs and GraphQL",
      "Excellent problem-solving and communication skills",
      "Experience with testing frameworks (Jest, React Testing Library)",
    ],
    preferred: [
      "Experience with Next.js or similar frameworks",
      "Knowledge of CI/CD pipelines and DevOps practices",
      "Contributions to open-source projects",
      "Experience with design systems and component libraries",
    ],
  };

  const benefits = [
    "Competitive salary and equity package",
    "Comprehensive health, dental, and vision insurance",
    "401(k) matching up to 6%",
    "Flexible work schedule and remote options",
    "Professional development budget",
    "Generous PTO and parental leave",
  ];

  const hiringProcess = [
    { step: "Application Review", duration: "1-2 days", status: "active" },
    { step: "Phone Screening", duration: "30 mins", status: "pending" },
    { step: "Technical Assessment", duration: "1-2 hours", status: "pending" },
    { step: "Team Interview", duration: "1 hour", status: "pending" },
    { step: "Final Interview", duration: "45 mins", status: "pending" },
    { step: "Offer", duration: "1-2 days", status: "pending" },
  ];

  const recentApplicants = [
    {
      name: "Alex Morgan",
      email: "alex.morgan@email.com",
      experience: "7 years",
      skills: ["React", "TypeScript", "Node.js"],
      appliedDate: "Mar 22, 2026",
      status: "shortlisted",
      avatar: "https://i.pravatar.cc/150?img=11",
    },
    {
      name: "Jordan Lee",
      email: "jordan.lee@email.com",
      experience: "6 years",
      skills: ["React", "GraphQL", "AWS"],
      appliedDate: "Mar 21, 2026",
      status: "reviewing",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
    {
      name: "Taylor Smith",
      email: "taylor.smith@email.com",
      experience: "8 years",
      skills: ["Vue", "TypeScript", "Docker"],
      appliedDate: "Mar 20, 2026",
      status: "shortlisted",
      avatar: "https://i.pravatar.cc/150?img=13",
    },
    {
      name: "Casey Johnson",
      email: "casey.j@email.com",
      experience: "5 years",
      skills: ["React", "Redux", "Jest"],
      appliedDate: "Mar 19, 2026",
      status: "reviewing",
      avatar: "https://i.pravatar.cc/150?img=14",
    },
  ];

  const sourceMetrics = [
    { source: "LinkedIn", applicants: 18, percentage: 43 },
    { source: "Company Website", applicants: 12, percentage: 29 },
    { source: "Indeed", applicants: 7, percentage: 17 },
    { source: "Referrals", applicants: 5, percentage: 11 },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
              <Typography variant="h4" fontWeight={700} color="text.primary">
                {jobPosting.title}
              </Typography>
              <Chip label="Active" sx={{ bgcolor: "#dcfce7", color: "#15803d", fontWeight: 600 }} />
            </Stack>
            <Breadcrumbs>
              <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
                Home
              </MuiLink>
              <MuiLink component={RouterLink} to="/karnovate/hrm/recruitment" underline="hover" color="text.secondary">
                Recruitment
              </MuiLink>
              <Typography color="text.primary">{jobPosting.id}</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Button variant="outlined" startIcon={<ShareIcon />}>
              Share Job
            </Button>
            <Button component={RouterLink} to="/karnovate/hrm/recruitment/edit-job" variant="outlined">
              Edit Job
            </Button>
            <Button variant="contained" color="error">
              Close Posting
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ p: 4 }}>
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => (
            <Grid item xs={12} sm={6} lg={3} key={stat.label}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: stat.bg }}>
                <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                    <Typography variant="h4" fontWeight={700} color="text.primary">
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box sx={{ bgcolor: stat.iconBg, p: 1.5, borderRadius: 2, color: stat.color }}>
                    {stat.icon}
                  </Box>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
            <Stack spacing={3}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Job Details
                </Typography>
                <Grid container spacing={2}>
                  {[
                    { label: "Department", value: jobPosting.department, icon: <WorkOutlineIcon /> },
                    { label: "Location", value: jobPosting.location, icon: <PlaceIcon /> },
                    { label: "Salary Range", value: jobPosting.salary, icon: <PaymentsIcon /> },
                    { label: "Employment Type", value: jobPosting.type, icon: <AccessTimeIcon /> },
                    { label: "Posted On", value: jobPosting.posted, icon: <CalendarMonthIcon /> },
                    { label: "Application Deadline", value: jobPosting.deadline, icon: <CalendarMonthIcon /> },
                  ].map((detail) => (
                    <Grid item xs={12} md={6} key={detail.label}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ color: "#94a3b8" }}>{detail.icon}</Box>
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            {detail.label}
                          </Typography>
                          <Typography fontWeight={600} color="text.primary">
                            {detail.value}
                          </Typography>
                        </Box>
                      </Stack>
                    </Grid>
                  ))}
                </Grid>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Job Description
                </Typography>
                <Typography color="text.secondary" sx={{ mb: 3 }}>
                  {jobDescription.overview}
                </Typography>

                <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                  Responsibilities
                </Typography>
                <Stack spacing={1} sx={{ mb: 3 }}>
                  {jobDescription.responsibilities.map((item) => (
                    <Stack key={item} direction="row" spacing={1.5} alignItems="flex-start">
                      <Box sx={{ width: 6, height: 6, bgcolor: "#f97316", borderRadius: "50%", mt: 1 }} />
                      <Typography color="text.secondary">{item}</Typography>
                    </Stack>
                  ))}
                </Stack>

                <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                  Requirements
                </Typography>
                <Stack spacing={1} sx={{ mb: 3 }}>
                  {jobDescription.requirements.map((item) => (
                    <Stack key={item} direction="row" spacing={1.5} alignItems="flex-start">
                      <Box sx={{ width: 6, height: 6, bgcolor: "#f97316", borderRadius: "50%", mt: 1 }} />
                      <Typography color="text.secondary">{item}</Typography>
                    </Stack>
                  ))}
                </Stack>

                <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                  Preferred Qualifications
                </Typography>
                <Stack spacing={1}>
                  {jobDescription.preferred.map((item) => (
                    <Stack key={item} direction="row" spacing={1.5} alignItems="flex-start">
                      <Box sx={{ width: 6, height: 6, bgcolor: "#3b82f6", borderRadius: "50%", mt: 1 }} />
                      <Typography color="text.secondary">{item}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Benefits & Perks
                </Typography>
                <Grid container spacing={1}>
                  {benefits.map((benefit) => (
                    <Grid item xs={12} md={6} key={benefit}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Box sx={{ width: 8, height: 8, bgcolor: "#22c55e", borderRadius: "50%" }} />
                        <Typography variant="body2" color="text.secondary">
                          {benefit}
                        </Typography>
                      </Stack>
                    </Grid>
                  ))}
                </Grid>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Typography fontWeight={700} color="text.primary">
                    Recent Applicants
                  </Typography>
                  <Button component={RouterLink} to="/karnovate/hrm/recruitment/applicants" size="small" variant="outlined">
                    View All
                  </Button>
                </Stack>
                <Stack spacing={2}>
                  {recentApplicants.map((applicant) => (
                    <Paper key={applicant.email} variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
                        <Avatar src={applicant.avatar} sx={{ width: 48, height: 48 }} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={600} color="text.primary">
                            {applicant.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {applicant.email}
                          </Typography>
                          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                            <Typography variant="caption" color="text.secondary">
                              {applicant.experience}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              •
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Applied {applicant.appliedDate}
                            </Typography>
                          </Stack>
                        </Box>
                        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                          {applicant.skills.slice(0, 3).map((skill) => (
                            <Chip key={skill} label={skill} size="small" sx={{ bgcolor: "#e3f2fd", color: "#1d4ed8" }} />
                          ))}
                        </Stack>
                        <Chip
                          label={applicant.status === "shortlisted" ? "Shortlisted" : "Reviewing"}
                          sx={{ bgcolor: applicant.status === "shortlisted" ? "#dcfce7" : "#f1f5f9", color: applicant.status === "shortlisted" ? "#15803d" : "#475569" }}
                        />
                      </Stack>
                    </Paper>
                  ))}
                </Stack>
              </Paper>
            </Stack>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Stack spacing={3}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Hiring Process
                </Typography>
                <Stack spacing={2}>
                  {hiringProcess.map((step, index) => (
                    <Stack key={step.step} direction="row" spacing={2} alignItems="flex-start">
                      <Stack alignItems="center" spacing={1}>
                        <Box
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: "50%",
                            bgcolor: step.status === "active" ? "#ffedd5" : "#f1f5f9",
                            color: step.status === "active" ? "#c2410c" : "#94a3b8",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontWeight: 700,
                          }}
                        >
                          {index + 1}
                        </Box>
                        {index < hiringProcess.length - 1 && <Box sx={{ width: 2, height: 28, bgcolor: "#e2e8f0" }} />}
                      </Stack>
                      <Box>
                        <Typography fontWeight={600} color="text.primary" sx={{ fontSize: 14 }}>
                          {step.step}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {step.duration}
                        </Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Application Sources
                </Typography>
                <Stack spacing={2}>
                  {sourceMetrics.map((source) => (
                    <Box key={source.source}>
                      <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 0.5 }}>
                        <Typography variant="body2" color="text.primary">
                          {source.source}
                        </Typography>
                        <Typography variant="body2" fontWeight={600} color="text.primary">
                          {source.applicants}
                        </Typography>
                      </Stack>
                      <LinearProgress variant="determinate" value={source.percentage} sx={{ height: 6, borderRadius: 2 }} />
                    </Box>
                  ))}
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Quick Actions
                </Typography>
                <Stack spacing={1.5}>
                  <Button variant="outlined" startIcon={<SendIcon />} sx={{ justifyContent: "flex-start" }}>
                    Send to Job Board
                  </Button>
                  <Button variant="outlined" startIcon={<PeopleIcon />} sx={{ justifyContent: "flex-start" }}>
                    Share with Team
                  </Button>
                  <Button variant="outlined" startIcon={<TrendingUpIcon />} sx={{ justifyContent: "flex-start" }}>
                    View Analytics
                  </Button>
                </Stack>
              </Paper>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
