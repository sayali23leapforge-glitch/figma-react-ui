import { useState } from "react";
import { Link as RouterLink } from "react-router";
import { Menu, Search, ChevronRight, CheckCircle } from "lucide-react";
import {
  AppBar,
  Box,
  Card,
  CardContent,
  Chip,
  IconButton,
  Link,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

interface Product {
  id: string;
  name: string;
  domain: string;
  status: "Enabled" | "Disabled" | "Updated";
  description: string;
  assignedUsers: number;
  assignedRoles: number;
  icon: string;
  color: string;
}

export function ProductsAppsMobile() {
  const [searchQuery, setSearchQuery] = useState("");

  const products: Product[] = [
    {
      id: "hrm",
      name: "Human Resource Management",
      domain: "app-hrm.core",
      status: "Enabled",
      description: "Complete HR solution for employee management, payroll, attendance, and performance tracking",
      assignedUsers: 184,
      assignedRoles: 12,
      icon: "HR",
      color: "#3B82F6",
    },
    {
      id: "helpdesk",
      name: "Helpdesk & Support",
      domain: "app-helpdesk.core",
      status: "Enabled",
      description: "Ticket management system for customer support, internal IT help, and service requests",
      assignedUsers: 92,
      assignedRoles: 8,
      icon: "HD",
      color: "#F97316",
    },
    {
      id: "crm",
      name: "Customer Relationship",
      domain: "app-crm.core",
      status: "Enabled",
      description: "Manage customer interactions, sales pipeline, leads, and relationship tracking",
      assignedUsers: 156,
      assignedRoles: 10,
      icon: "CR",
      color: "#22C55E",
    },
    {
      id: "finance",
      name: "Finance & Accounting",
      domain: "app-finance.core",
      status: "Disabled",
      description: "Comprehensive financial management including invoicing, expenses, and reporting",
      assignedUsers: 0,
      assignedRoles: 0,
      icon: "FA",
      color: "#14B8A6",
    },
    {
      id: "project",
      name: "Project Management",
      domain: "app-project.core",
      status: "Enabled",
      description: "Track projects, tasks, milestones, and team collaboration in one place",
      assignedUsers: 203,
      assignedRoles: 14,
      icon: "PM",
      color: "#8B5CF6",
    },
    {
      id: "inventory",
      name: "Inventory Management",
      domain: "app-inventory.core",
      status: "Enabled",
      description: "Stock tracking, warehouse management, and supply chain operations",
      assignedUsers: 67,
      assignedRoles: 6,
      icon: "IM",
      color: "#EF4444",
    },
    {
      id: "analytics",
      name: "Analytics & Reports",
      domain: "app-analytics.core",
      status: "Enabled",
      description: "Business intelligence, data visualization, and custom reporting dashboards",
      assignedUsers: 128,
      assignedRoles: 9,
      icon: "AR",
      color: "#6366F1",
    },
    {
      id: "marketplace",
      name: "Marketplace",
      domain: "app-marketplace.core",
      status: "Updated",
      description: "E-commerce platform for product listings, orders, and vendor management",
      assignedUsers: 45,
      assignedRoles: 7,
      icon: "MK",
      color: "#EC4899",
    },
  ];

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.domain.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB", display: "flex", flexDirection: "column" }}>
      <AppBar position="static" color="inherit" elevation={0} sx={{ borderBottom: "1px solid #E5E7EB" }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 1.5 }}>
          <IconButton>
            <Menu size={20} />
          </IconButton>
          <Typography variant="subtitle1" fontWeight={600} color="#111827">
            Products & Apps
          </Typography>
          <IconButton>
            <Search size={18} />
          </IconButton>
        </Stack>
      </AppBar>

      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 2, py: 1 }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Link component={RouterLink} to="/karnovate" underline="hover" color="#6B7280" variant="caption">
            Home
          </Link>
          <ChevronRight size={14} color="#9CA3AF" />
          <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="#6B7280" variant="caption">
            IAM
          </Link>
          <ChevronRight size={14} color="#9CA3AF" />
          <Typography variant="caption" color="#111827">
            Products & Applications
          </Typography>
        </Stack>
      </Box>

      <Box sx={{ flex: 1, p: 2, display: "flex", flexDirection: "column", gap: 2 }}>
        {filteredProducts.map((product) => (
          <Card key={product.id} component={RouterLink} to={`/karnovate/products/${product.id}`} sx={{ textDecoration: "none" }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 48, height: 48, bgcolor: product.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", fontWeight: 700 }}>
                    {product.icon}
                  </Box>
                  <Box>
                    <Typography fontWeight={700} color="#111827">
                      {product.name}
                    </Typography>
                    <Typography variant="caption" color="#6B7280">
                      {product.domain}
                    </Typography>
                  </Box>
                </Stack>
                <Switch checked={product.status !== "Disabled"} />
              </Stack>

              <Chip
                label={product.status}
                size="small"
                sx={{
                  bgcolor: product.status === "Enabled" ? "#DCFCE7" : product.status === "Updated" ? "#FFEDD5" : "#F3F4F6",
                  color: product.status === "Enabled" ? "#166534" : product.status === "Updated" ? "#9A3412" : "#374151",
                  mb: 2,
                }}
              />

              <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>
                {product.description}
              </Typography>

              <Stack direction="row" spacing={3} sx={{ mb: 2 }}>
                <Box>
                  <Typography variant="caption" color="#6B7280">
                    Assigned Users
                  </Typography>
                  <Typography variant="h6" fontWeight={700} color="#2563EB">
                    {product.assignedUsers}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="#6B7280">
                    Assigned Roles
                  </Typography>
                  <Typography variant="h6" fontWeight={700} color="#7C3AED">
                    {product.assignedRoles}
                  </Typography>
                </Box>
              </Stack>

              {product.status !== "Disabled" && (
                <Stack direction="row" spacing={1} alignItems="center" sx={{ pt: 2, borderTop: "1px solid #F3F4F6" }}>
                  <CheckCircle size={16} color="#16A34A" />
                  <Typography variant="caption" color="#6B7280">
                    All changes are logged in audit trail
                  </Typography>
                </Stack>
              )}
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
