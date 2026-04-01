import { Users, Handshake, TrendingUp, ClipboardList, BarChart3, FileText, CheckCircle2, Bell, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Link as MUILink,
  Stack,
  Typography,
} from "@mui/material";

export function SelectProductPage() {
  const navigate = useNavigate();

  const products = [
    {
      id: "hrm",
      icon: Users,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      name: "Human Resource Management",
      description: "Complete HR solution for employee management, attendance tracking, and performance evaluation.",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      features: ["Employee Database", "Payroll Management", "Performance Tracking"],
      users: "247 Users",
      link: "/karnovate/product-detail-overview",
    },
    {
      id: "crm",
      icon: Handshake,
      iconBg: "#EDE9FE",
      iconColor: "#7C3AED",
      name: "Customer Relationship Management",
      description: "Comprehensive CRM platform for managing customer interactions, sales pipeline, and marketing campaigns.",
      status: "Pending",
      statusColor: "#FEF3C7",
      statusText: "#A16207",
      features: ["Lead Management", "Sales Pipeline", "Customer Analytics"],
      users: "Not Activated",
      link: "/karnovate/enable-product",
    },
    {
      id: "erp",
      icon: TrendingUp,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      name: "Enterprise Resource Planning",
      description: "Integrated business management suite covering finance, inventory control, and supply chain operations.",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      features: ["Financial Management", "Inventory Control", "Supply Chain"],
      users: "156 Users",
      link: "/karnovate/product-detail-overview",
    },
    {
      id: "pm",
      icon: ClipboardList,
      iconBg: "#FFEDD5",
      iconColor: "#EA580C",
      name: "Project Management",
      description: "Advanced project planning and collaboration platform with task management, timeline tracking, and team coordination.",
      status: "Inactive",
      statusColor: "#FEE2E2",
      statusText: "#B91C1C",
      features: ["Task Management", "Team Collaboration", "Timeline Tracking"],
      users: "Not Activated",
      link: "/karnovate/enable-product",
    },
    {
      id: "bi",
      icon: BarChart3,
      iconBg: "#EDE9FE",
      iconColor: "#7C3AED",
      name: "Business Intelligence",
      description: "Data analytics and reporting platform with interactive dashboards, data tracking, and predictive insights.",
      status: "Pending",
      statusColor: "#FEF3C7",
      statusText: "#A16207",
      features: ["Interactive Dashboards", "Data Analytics", "Custom Reports"],
      users: "Not Activated",
      link: "/karnovate/enable-product",
    },
    {
      id: "dm",
      icon: FileText,
      iconBg: "#CCFBF1",
      iconColor: "#0D9488",
      name: "Document Management",
      description: "Secure document storage and collaboration system with version control, workflow automation, and compliance features.",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      features: ["Document Storage"],
      users: "Not Activated",
      link: "/karnovate/product-detail-overview",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={800} color="#111827">Select Product</Typography>
            <Breadcrumbs sx={{ color: "#6B7280", mt: 1 }}>
              <MUILink component={Link} to="/karnovate" underline="hover" color="#2563EB">Home</MUILink>
              <MUILink component={Link} to="/karnovate/products" underline="hover" color="#2563EB">Products & Apps</MUILink>
              <Typography color="#111827">Select Product</Typography>
            </Breadcrumbs>
          </Box>
          <Box sx={{ position: "relative" }}>
            <Box sx={{ position: "absolute", top: -4, right: -4, bgcolor: "#EF4444", color: "#FFFFFF", width: 20, height: 20, borderRadius: "50%", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>3</Box>
            <IconButton sx={{ bgcolor: "#F3F4F6" }}>
              <Bell size={18} color="#475569" />
            </IconButton>
          </Box>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Box sx={{ textAlign: "center", mb: 4 }}>
          <Typography variant="h5" fontWeight={800} color="#111827" sx={{ mb: 1 }}>Choose a Product to View Details</Typography>
          <Typography variant="body2" color="#6B7280">Select any product below to view its configuration, status, and management options</Typography>
        </Box>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} flexWrap="wrap">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <Card
                key={product.id}
                onClick={() => navigate(product.link)}
                sx={{ flex: "1 1 320px", borderRadius: 3, border: "1px solid #E5E7EB", cursor: "pointer", "&:hover": { boxShadow: 6, borderColor: "#93C5FD" } }}
              >
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                    <Box sx={{ width: 56, height: 56, bgcolor: product.iconBg, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={26} color={product.iconColor} />
                    </Box>
                    <Chip label={product.status} size="small" sx={{ bgcolor: product.statusColor, color: product.statusText, fontWeight: 700 }} />
                  </Stack>
                  <Typography fontWeight={700} color="#111827" sx={{ mb: 1 }}>{product.name}</Typography>
                  <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>{product.description}</Typography>
                  <Stack spacing={1} sx={{ mb: 2 }}>
                    {product.features.map((feature) => (
                      <Stack key={feature} direction="row" spacing={1} alignItems="center">
                        <CheckCircle2 size={14} color="#16A34A" />
                        <Typography variant="body2" color="#374151">{feature}</Typography>
                      </Stack>
                    ))}
                  </Stack>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ pt: 2, borderTop: "1px solid #E5E7EB" }}>
                    <Typography variant="body2" color="#6B7280">{product.users}</Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography variant="body2" color="#2563EB" fontWeight={600}>View Details</Typography>
                      <ArrowRight size={14} color="#2563EB" />
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}
