import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
  Avatar,
} from "@mui/material";
import {
  FileText,
  Eye,
  Users,
  Star,
  Search,
  MessageCircle,
  Rocket,
  Wrench,
  Settings,
  CreditCard,
  KeyRound,
  Lock,
  ScrollText,
  AlertTriangle,
  ArrowUp,
} from "lucide-react";

export function KnowledgeBase() {
  const categories = [
    {
      name: "Getting Started",
      icon: Rocket,
      color: "info" as const,
      articleCount: 42,
      description: "Guides and onboarding tutorials",
      topics: ["First Steps", "Account Setup"],
    },
    {
      name: "Troubleshooting",
      icon: Wrench,
      color: "success" as const,
      articleCount: 56,
      description: "Common issues and solutions",
      topics: ["Most Popular", "Login Problems"],
    },
    {
      name: "Account Settings",
      icon: Settings,
      color: "secondary" as const,
      articleCount: 38,
      description: "Profile and preference management",
      topics: ["Most Popular", "Password Reset"],
    },
    {
      name: "Billing & Payments",
      icon: CreditCard,
      color: "warning" as const,
      articleCount: 24,
      description: "Subscription and payment help",
      topics: ["Most Popular", "Update Payment Method"],
    },
  ];

  const popularArticles = [
    {
      id: 1,
      title: "How to reset your password",
      description: "Step-by-step guide for account recovery",
      views: "2.5K",
      likes: 453,
      readTime: "3 min",
      icon: KeyRound,
      color: "#3b82f6",
    },
    {
      id: 2,
      title: "Setting up two-factor authentication",
      description: "Secure your account with 2FA",
      views: "1.8K",
      likes: 389,
      readTime: "5 min",
      icon: Lock,
      color: "#22c55e",
    },
    {
      id: 3,
      title: "Understanding your billing cycle",
      description: "Payment dates and invoice details",
      views: "1.2K",
      likes: 267,
      readTime: "4 min",
      icon: ScrollText,
      color: "#8b5cf6",
    },
    {
      id: 4,
      title: "Troubleshooting login issues",
      description: "Can't access your account?",
      views: "3.1K",
      likes: 512,
      readTime: "6 min",
      icon: AlertTriangle,
      color: "#f97316",
    },
    {
      id: 5,
      title: "Upgrading your subscription",
      description: "Plans and pricing information",
      views: "982",
      likes: 178,
      readTime: "4 min",
      icon: ArrowUp,
      color: "#ef4444",
    },
  ];

  const recentArticles = [
    {
      title: "Complete onboarding guide for new users",
      description: "Everything you need to know to get started with our platform",
      category: "Getting Started",
      categoryColor: "info" as const,
      author: "Sarah Chen",
      avatar: "https://i.pravatar.cc/150?img=5",
      views: 234,
      likes: "98%",
      publishedDate: "2 days ago",
    },
    {
      title: "Resolving common API connection errors",
      description: "Step-by-step solutions for API integration issues",
      category: "Troubleshooting",
      categoryColor: "success" as const,
      author: "Marcus Rodriguez",
      avatar: "https://i.pravatar.cc/150?img=7",
      views: 167,
      likes: "91%",
      publishedDate: "Updated yesterday",
    },
    {
      title: "Managing notification preferences",
      description: "Customize how and when you receive updates",
      category: "Account Settings",
      categoryColor: "secondary" as const,
      author: "Emily Wilson",
      avatar: "https://i.pravatar.cc/150?img=9",
      views: 145,
      likes: "95%",
      publishedDate: "5 days ago",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Knowledge Base
          </Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="text.secondary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.secondary">Support Tools</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">Knowledge Base</Typography>
          </Stack>
        </Box>
        <Button variant="contained">New Article</Button>
      </Stack>

      <Box sx={{ background: "linear-gradient(90deg, #3b82f6, #7c3aed)", borderRadius: 3, p: { xs: 4, md: 6 }, mb: 4, color: "#fff" }}>
        <Box sx={{ maxWidth: 600, mx: "auto", textAlign: "center" }}>
          <Typography variant="h4" fontWeight={700} mb={2}>
            Search Knowledge Base
          </Typography>
          <Typography color="#dbeafe" mb={3}>
            Find answers to common questions and troubleshooting guides
          </Typography>
          <Box sx={{ position: "relative" }}>
            <TextField
              fullWidth
              placeholder="Search articles, guides, FAQs..."
              sx={{
                "& .MuiInputBase-root": { backgroundColor: "#fff", borderRadius: 2 },
              }}
            />
            <Button
              variant="contained"
              sx={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", minWidth: 40 }}
            >
              <Search size={16} />
            </Button>
          </Box>
          <Stack direction={{ xs: "column", md: "row" }} spacing={1} justifyContent="center" mt={3} flexWrap="wrap">
            {["Getting Started", "Account Setup", "Troubleshooting", "Billing"].map((tag) => (
              <Button key={tag} variant="outlined" sx={{ borderColor: "#fff", color: "#fff" }}>
                {tag}
              </Button>
            ))}
          </Stack>
        </Box>
      </Box>

      <Grid container spacing={3} mb={4}>
        {[
          { label: "Total Articles", value: "247", icon: FileText, color: "#3b82f6" },
          { label: "Views This Month", value: "12.4K", icon: Eye, color: "#22c55e" },
          { label: "Helpful Rating", value: "94%", icon: Star, color: "#8b5cf6" },
          { label: "Pending Review", value: "8", icon: Users, color: "#f97316" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} md={6} lg={3} key={stat.label}>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      backgroundColor: "#f8fafc",
                      color: stat.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 2,
                    }}
                  >
                    <Icon size={22} />
                  </Box>
                  <Typography variant="h4" fontWeight={700}>{stat.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                  <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>
                    {stat.label === "Pending Review" ? "Awaiting approval" : stat.label === "Views This Month" ? "Active engagement" : stat.label === "Helpful Rating" ? "User satisfaction" : "Published content"}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight={700}>Article Categories</Typography>
                <Button variant="text" size="small">View All</Button>
              </Stack>
              <Typography variant="body2" color="text.secondary" mb={2}>Browse by topic</Typography>
              <Stack spacing={2}>
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <Box key={category.name} sx={{ p: 2, borderRadius: 2, backgroundColor: "#f8fafc" }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Icon size={22} />
                        </Box>
                        <Box flex={1}>
                          <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.5}>
                            <Typography fontWeight={700}>{category.name}</Typography>
                            <Typography variant="body2" color="text.secondary">{category.articleCount}</Typography>
                          </Stack>
                          <Typography variant="body2" color="text.secondary">{category.description}</Typography>
                          <Stack direction="row" spacing={2} mt={1}>
                            {category.topics.map((topic) => (
                              <Typography key={topic} variant="caption" color="primary">
                                {topic}
                              </Typography>
                            ))}
                          </Stack>
                        </Box>
                      </Stack>
                    </Box>
                  );
                })}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight={700}>Popular Articles</Typography>
                <Typography variant="body2" color="text.secondary">Most viewed this week</Typography>
              </Stack>
              <Stack spacing={2}>
                {popularArticles.map((article) => {
                  const Icon = article.icon;
                  return (
                    <Box key={article.id} sx={{ p: 2, borderRadius: 2, backgroundColor: "#f8fafc" }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ width: 40, height: 40, borderRadius: 2, backgroundColor: article.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Icon size={18} />
                        </Box>
                        <Box flex={1}>
                          <Typography fontWeight={600} fontSize={14}>{article.title}</Typography>
                          <Typography variant="caption" color="text.secondary" display="block" mb={1}>
                            {article.description}
                          </Typography>
                          <Stack direction="row" spacing={2} alignItems="center" color="text.secondary">
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Eye size={12} />
                              <Typography variant="caption">{article.views} views</Typography>
                            </Stack>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              <Star size={12} color="#facc15" />
                              <Typography variant="caption">{article.likes}</Typography>
                            </Stack>
                            <Typography variant="caption">{article.readTime} read</Typography>
                          </Stack>
                        </Box>
                      </Stack>
                    </Box>
                  );
                })}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, mb: 4 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" p={3} borderBottom="1px solid" borderColor="divider">
          <Typography variant="h6" fontWeight={700}>Recent Articles</Typography>
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" size="small">All Categories</Button>
            <Button variant="text" size="small">Filter</Button>
          </Stack>
        </Stack>
        <CardContent>
          <Stack spacing={2}>
            {recentArticles.map((article) => (
              <Box key={article.title} sx={{ p: 2, borderRadius: 2, backgroundColor: "#f8fafc" }}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Avatar src={article.avatar} />
                  <Box flex={1}>
                    <Typography fontWeight={700}>{article.title}</Typography>
                    <Typography variant="body2" color="text.secondary" mb={1}>
                      {article.description}
                    </Typography>
                    <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }}>
                      <Chip label={article.category} color={article.categoryColor} size="small" />
                      <Typography variant="caption" color="text.secondary">By {article.author}</Typography>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Eye size={14} />
                        <Typography variant="caption">{article.views} views</Typography>
                      </Stack>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Star size={14} color="#facc15" />
                        <Typography variant="caption">{article.likes}</Typography>
                      </Stack>
                      <Typography variant="caption" color="text.secondary">{article.publishedDate}</Typography>
                    </Stack>
                  </Box>
                </Stack>
              </Box>
            ))}
          </Stack>
        </CardContent>
      </Card>

      <Box sx={{ background: "linear-gradient(90deg, #3b82f6, #7c3aed)", borderRadius: 3, p: { xs: 4, md: 6 }, textAlign: "center", color: "#fff" }}>
        <Box sx={{ width: 64, height: 64, borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2 }}>
          <MessageCircle size={28} />
        </Box>
        <Typography variant="h5" fontWeight={700} mb={1}>
          Can't find what you're looking for?
        </Typography>
        <Typography color="#dbeafe" mb={3}>
          Our support team is here to help you 24/7
        </Typography>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="center">
          <Button variant="contained" sx={{ backgroundColor: "#fff", color: "#2563eb" }} startIcon={<MessageCircle size={16} />}>
            Contact Support
          </Button>
          <Button variant="outlined" sx={{ borderColor: "rgba(255,255,255,0.4)", color: "#fff" }}>
            Live Chat
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
