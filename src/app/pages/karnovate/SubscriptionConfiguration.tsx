import { Shield, Users, Monitor, TrendingUp, Database, CreditCard, CheckCircle, BarChart3, Zap, Crown, UserPlus, Package, Bell } from "lucide-react";
import { Link as RouterLink } from "react-router";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  LinearProgress,
  Link,
  Stack,
  Typography,
} from "@mui/material";

export function SubscriptionConfiguration() {
  const subscriptionData = {
    tenant: { name: "Acme Corporation", id: "TNT-001", domain: "acme.example.com", initials: "AC" },
    plan: { name: "Enterprise", cost: "$2,499", billing: "Monthly Cost" },
    users: { current: 47, total: 100, percentage: 47 },
    storage: { current: "2.3 TB", total: "10 TB", percentage: 23 },
    billing: { status: "Current", nextPayment: "Feb 15, 2024", paymentMethod: "**** 4521", autoRenewal: "Enabled" },
    usage: { apiCalls: "847K / 1M", dataTransfer: "1.2 TB / 5 TB", supportTickets: "12 / Unlimited" },
  };

  const billingHistory = [
    { month: "January 2024", invoice: "#INV-2024-001", amount: "$2,499.00", status: "Paid" },
    { month: "December 2023", invoice: "#INV-2023-012", amount: "$2,499.00", status: "Paid" },
    { month: "November 2023", invoice: "#INV-2023-011", amount: "$2,499.00", status: "Paid" },
    { month: "October 2023", invoice: "#INV-2023-010", amount: "$1,999.00", status: "Paid" },
  ];

  const features = [
    { name: "SSO Integration", enabled: true },
    { name: "Advanced Analytics", enabled: true },
    { name: "24/7 Support", enabled: true },
    { name: "Custom Integrations", enabled: true },
  ];

  const upgrades = [
    {
      icon: Crown,
      iconBg: "#EDE9FE",
      iconColor: "#7C3AED",
      name: "Enterprise Plus",
      price: "$3,999/month",
      features: ["500 User Licenses", "50 TB Storage", "10M API Calls", "Dedicated Support"],
      buttonText: "Upgrade to Plus",
      buttonColor: "#7C3AED",
    },
    {
      icon: UserPlus,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      name: "Additional Users",
      price: "$25 per user/month",
      features: ["Add user licenses", "No plan change needed", "Instant activation", "Prorated billing"],
      buttonText: "Add Users",
      buttonColor: "#2563EB",
    },
    {
      icon: Package,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      name: "Extra Storage",
      price: "$199 per TB/month",
      features: ["Additional storage space", "High-performance SSD", "Automatic scaling", "99.9% uptime SLA"],
      buttonText: "Add Storage",
      buttonColor: "#16A34A",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h5" fontWeight={700} color="#111827">Subscription Configuration</Typography>
            <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">Home</Link>
              <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="#2563EB">IAM</Link>
              <Link component={RouterLink} to="/karnovate/tenants" underline="hover" color="#2563EB">Tenants</Link>
              <Typography color="#111827">Subscription</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ position: "relative" }}>
              <Box sx={{ position: "absolute", top: -4, right: -4, bgcolor: "#EF4444", color: "#FFFFFF", width: 20, height: 20, borderRadius: "50%", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>3</Box>
              <IconButton sx={{ bgcolor: "#F3F4F6" }}><Bell size={18} color="#475569" /></IconButton>
            </Box>
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              Upgrade Plan
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }}>
              <Box sx={{ width: 72, height: 72, bgcolor: "#2563EB", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Typography variant="h4" fontWeight={800} color="#FFFFFF">{subscriptionData.tenant.initials}</Typography>
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700} color="#111827">{subscriptionData.tenant.name}</Typography>
                <Typography variant="body2" color="#6B7280">Tenant ID: {subscriptionData.tenant.id} - Domain: {subscriptionData.tenant.domain}</Typography>
                <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                  <Chip label={`${subscriptionData.plan.name} Plan`} size="small" sx={{ bgcolor: "#DBEAFE", color: "#1D4ED8", fontWeight: 600 }} />
                  <Chip label="Active" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                  <Typography variant="body2" color="#6B7280">47 Users - Next billing: {subscriptionData.billing.nextPayment}</Typography>
                </Stack>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box sx={{ width: 40, height: 40, bgcolor: "#EDE9FE", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Crown size={18} color="#7C3AED" />
                </Box>
                <Typography fontWeight={700} color="#111827">{subscriptionData.plan.name} Plan</Typography>
              </Stack>
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">{subscriptionData.plan.billing}</Typography><Typography fontWeight={700} color="#111827">{subscriptionData.plan.cost}</Typography></Stack>
                <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">User Licenses</Typography><Typography fontWeight={600} color="#111827">{subscriptionData.users.current} / {subscriptionData.users.total}</Typography></Stack>
                <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">Storage Used</Typography><Typography fontWeight={600} color="#111827">{subscriptionData.storage.current} / {subscriptionData.storage.total}</Typography></Stack>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box sx={{ width: 40, height: 40, bgcolor: "#DCFCE7", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CreditCard size={18} color="#16A34A" />
                </Box>
                <Typography fontWeight={700} color="#111827">Billing Status</Typography>
              </Stack>
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">Next Payment</Typography><Typography fontWeight={600} color="#111827">{subscriptionData.billing.nextPayment}</Typography></Stack>
                <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">Payment Method</Typography><Typography fontWeight={600} color="#111827">{subscriptionData.billing.paymentMethod}</Typography></Stack>
                <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">Auto-Renewal</Typography><Chip label={subscriptionData.billing.autoRenewal} size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} /></Stack>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box sx={{ width: 40, height: 40, bgcolor: "#DBEAFE", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BarChart3 size={18} color="#2563EB" />
                </Box>
                <Typography fontWeight={700} color="#111827">Usage This Month</Typography>
              </Stack>
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">API Calls</Typography><Typography fontWeight={600} color="#111827">{subscriptionData.usage.apiCalls}</Typography></Stack>
                <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">Data Transfer</Typography><Typography fontWeight={600} color="#111827">{subscriptionData.usage.dataTransfer}</Typography></Stack>
                <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">Support Tickets</Typography><Typography fontWeight={600} color="#111827">{subscriptionData.usage.supportTickets}</Typography></Stack>
              </Stack>
            </CardContent>
          </Card>
        </Stack>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
          <Card sx={{ flex: 2, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="h6" fontWeight={700} color="#111827">Plan Limits & Features</Typography>
                <Link component={RouterLink} to="/karnovate/subscription-settings" underline="hover" color="#2563EB">View All</Link>
              </Stack>
              <Stack spacing={3}>
                <Box>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center"><Users size={14} color="#6B7280" /><Typography variant="body2" color="#111827">User Licenses</Typography></Stack>
                    <Typography variant="body2" fontWeight={700} color="#111827">{subscriptionData.users.current} / {subscriptionData.users.total}</Typography>
                  </Stack>
                  <LinearProgress variant="determinate" value={subscriptionData.users.percentage} sx={{ height: 6, borderRadius: 999, bgcolor: "#E5E7EB", "& .MuiLinearProgress-bar": { bgcolor: "#2563EB" } }} />
                </Box>
                <Box>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center"><Database size={14} color="#6B7280" /><Typography variant="body2" color="#111827">Storage</Typography></Stack>
                    <Typography variant="body2" fontWeight={700} color="#111827">{subscriptionData.storage.current} / {subscriptionData.storage.total}</Typography>
                  </Stack>
                  <LinearProgress variant="determinate" value={subscriptionData.storage.percentage} sx={{ height: 6, borderRadius: 999, bgcolor: "#E5E7EB", "& .MuiLinearProgress-bar": { bgcolor: "#16A34A" } }} />
                </Box>
                <Box>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center"><Zap size={14} color="#6B7280" /><Typography variant="body2" color="#111827">API Calls</Typography></Stack>
                    <Typography variant="body2" fontWeight={700} color="#111827">847K / 1M</Typography>
                  </Stack>
                  <LinearProgress variant="determinate" value={85} sx={{ height: 6, borderRadius: 999, bgcolor: "#E5E7EB", "& .MuiLinearProgress-bar": { bgcolor: "#CA8A04" } }} />
                </Box>
                <Box sx={{ pt: 2, borderTop: "1px solid #E5E7EB" }}>
                  <Stack spacing={1}>
                    {features.map((feature) => (
                      <Stack key={feature.name} direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="body2" color="#374151">{feature.name}</Typography>
                        <CheckCircle size={18} color="#16A34A" />
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="h6" fontWeight={700} color="#111827">Billing History</Typography>
                <Link component={RouterLink} to="/karnovate/billing-history" underline="hover" color="#2563EB">View All</Link>
              </Stack>
              <Stack spacing={2}>
                {billingHistory.map((item) => (
                  <Stack key={item.invoice} spacing={0.5} sx={{ pb: 2, borderBottom: "1px solid #F3F4F6" }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography fontWeight={600} color="#111827" variant="body2">{item.month}</Typography>
                        <Typography variant="caption" color="#6B7280">{item.invoice}</Typography>
                      </Box>
                      <Chip label={item.status} size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                    </Stack>
                    <Typography fontWeight={700} color="#111827">{item.amount}</Typography>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Stack>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mt: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 1 }}>Available Upgrades</Typography>
            <Typography variant="body2" color="#6B7280" sx={{ mb: 3 }}>Enhance your subscription with additional features and capacity</Typography>
            <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
              {upgrades.map((upgrade) => {
                const Icon = upgrade.icon;
                return (
                  <Card key={upgrade.name} variant="outlined" sx={{ flex: 1, borderRadius: 2 }}>
                    <CardContent>
                      <Box sx={{ width: 48, height: 48, bgcolor: upgrade.iconBg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                        <Icon size={20} color={upgrade.iconColor} />
                      </Box>
                      <Typography fontWeight={700} color="#111827" sx={{ mb: 1 }}>{upgrade.name}</Typography>
                      <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>{upgrade.price}</Typography>
                      <Stack spacing={1} sx={{ mb: 2 }}>
                        {upgrade.features.map((feature) => (
                          <Typography key={feature} variant="body2" color="#374151">{feature}</Typography>
                        ))}
                      </Stack>
                      <Button variant="contained" fullWidth sx={{ bgcolor: upgrade.buttonColor, "&:hover": { bgcolor: upgrade.buttonColor } }}>
                        {upgrade.buttonText}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
