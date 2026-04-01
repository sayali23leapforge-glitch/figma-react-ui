import { useState } from "react";
import { Shield, Users, Monitor, CreditCard, FileText, HelpCircle, Book, Headphones, Download, RotateCcw, Trash2, Bell } from "lucide-react";
import { Link as RouterLink } from "react-router";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControlLabel,
  IconButton,
  Link,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

export function SubscriptionSettings() {
  const [addons, setAddons] = useState({
    advancedAnalytics: true,
    prioritySupport: true,
    whiteLabelSolution: false,
    extraStorage: false,
  });

  const subscriptionData = {
    tenant: { name: "Acme Corporation", initials: "AC" },
    plan: { name: "Enterprise", cost: "$299", billingCycle: "Annually", nextBilling: "March 15, 2024" },
    usage: {
      users: { current: 247, total: "Unlimited", percentage: 0 },
      storage: { current: "2.3 TB", total: "10 TB", percentage: 23 },
      apiCalls: { current: "1.2M", total: "5M", percentage: 24 },
      integrations: { current: 12, total: "Unlimited", percentage: 0 },
    },
    billing: {
      email: "billing@acme.com",
      companyName: "Acme Corporation",
      taxId: "US-123456789",
      billingCycle: "Annually",
      billingAddress: "123 Business Ave\nSan Francisco, CA 94105\nUnited States",
    },
    payment: { cardNumber: "**** **** **** 4242", expires: "12/25" },
  };

  const features = {
    basic: [
      { name: "Unlimited Users" },
      { name: "24/7 Support" },
      { name: "Custom Integrations" },
    ],
    addons: [
      { name: "Advanced Analytics", price: "$49/month", enabled: true, key: "advancedAnalytics" },
      { name: "Priority Support", price: "$99/month", enabled: true, key: "prioritySupport" },
      { name: "White-label Solution", price: "$199/month", enabled: false, key: "whiteLabelSolution" },
      { name: "Extra Storage", price: "$29/month", enabled: false, key: "extraStorage" },
    ],
  };

  const handleAddonToggle = (key: string) => {
    setAddons({ ...addons, [key]: !addons[key as keyof typeof addons] });
  };

  const calculateTotal = () => {
    let total = 299;
    if (addons.advancedAnalytics) total += 49;
    if (addons.prioritySupport) total += 99;
    if (addons.whiteLabelSolution) total += 199;
    if (addons.extraStorage) total += 29;
    return total;
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h5" fontWeight={700} color="#111827">Subscription Settings</Typography>
            <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">Home</Link>
              <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="#2563EB">IAM</Link>
              <Link component={RouterLink} to="/karnovate/tenants" underline="hover" color="#2563EB">Tenants</Link>
              <Link component={RouterLink} to="/karnovate/subscription" underline="hover" color="#2563EB">Acme Corporation</Link>
              <Typography color="#111827">Subscription</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined">Cancel</Button>
            <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>Save Changes</Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ width: 64, height: 64, bgcolor: "#2563EB", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Typography variant="h4" fontWeight={800} color="#FFFFFF">{subscriptionData.tenant.initials}</Typography>
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700} color="#111827">{subscriptionData.tenant.name}</Typography>
                <Typography variant="body2" color="#6B7280">Manage subscription and billing settings</Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Chip label={`${subscriptionData.plan.name} Plan`} size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                  <Chip label="Active" size="small" sx={{ bgcolor: "#DBEAFE", color: "#1D4ED8", fontWeight: 600 }} />
                </Stack>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
          <Stack spacing={3} sx={{ flex: 2 }}>
            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Current Plan</Typography>
                <Card sx={{ borderRadius: 3, bgcolor: "#F5F3FF", border: "1px solid #EDE9FE", mb: 3 }}>
                  <CardContent>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                      <Box>
                        <Typography variant="h5" fontWeight={800} color="#111827">{subscriptionData.plan.name}</Typography>
                        <Typography variant="body2" color="#6B7280">Advanced features for large organizations</Typography>
                      </Box>
                      <Box sx={{ textAlign: "right" }}>
                        <Typography variant="h4" fontWeight={800} color="#7C3AED">{subscriptionData.plan.cost}</Typography>
                        <Typography variant="body2" color="#6B7280">per month</Typography>
                      </Box>
                    </Stack>
                    <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
                      {features.basic.map((feature) => (
                        <Stack key={feature.name} direction="row" spacing={1} alignItems="center">
                          <Box sx={{ width: 20, height: 20, bgcolor: "#22C55E", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", fontSize: 12 }}>?</Box>
                          <Typography variant="body2" color="#111827">{feature.name}</Typography>
                        </Stack>
                      ))}
                    </Stack>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="body2" color="#6B7280">Next billing date: {subscriptionData.plan.nextBilling}</Typography>
                    <Button variant="text" sx={{ mt: 1, px: 0 }}>Change Plan</Button>
                  </CardContent>
                </Card>

                <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Usage & Limits</Typography>
                <Stack spacing={2}>
                  {[
                    { label: "Active Users", value: `${subscriptionData.usage.users.current} / ${subscriptionData.usage.users.total}`, percent: 50, color: "#2563EB" },
                    { label: "Storage Used", value: `${subscriptionData.usage.storage.current} / ${subscriptionData.usage.storage.total}`, percent: subscriptionData.usage.storage.percentage, color: "#D97706" },
                    { label: "API Calls (Monthly)", value: `${subscriptionData.usage.apiCalls.current} / ${subscriptionData.usage.apiCalls.total}`, percent: subscriptionData.usage.apiCalls.percentage, color: "#F97316" },
                    { label: "Integrations", value: `${subscriptionData.usage.integrations.current} / ${subscriptionData.usage.integrations.total}`, percent: 30, color: "#7C3AED" },
                  ].map((item) => (
                    <Box key={item.label}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2" color="#6B7280">{item.label}</Typography>
                        <Typography variant="body2" fontWeight={700} color="#111827">{item.value}</Typography>
                      </Stack>
                      <Box sx={{ height: 6, bgcolor: "#E5E7EB", borderRadius: 999 }}>
                        <Box sx={{ height: 6, width: `${item.percent}%`, bgcolor: item.color, borderRadius: 999 }} />
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Billing Information</Typography>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 2 }}>
                  <TextField label="Billing Email" defaultValue={subscriptionData.billing.email} fullWidth />
                  <TextField label="Company Name" defaultValue={subscriptionData.billing.companyName} fullWidth />
                </Stack>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 2 }}>
                  <TextField label="Tax ID" defaultValue={subscriptionData.billing.taxId} fullWidth />
                  <TextField label="Billing Cycle" defaultValue={subscriptionData.billing.billingCycle} fullWidth />
                </Stack>
                <TextField label="Billing Address" defaultValue={subscriptionData.billing.billingAddress} fullWidth multiline rows={3} />
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Add-ons & Features</Typography>
                <Stack spacing={2}>
                  {features.addons.map((addon) => (
                    <Card key={addon.name} variant="outlined" sx={{ borderRadius: 2 }}>
                      <CardContent>
                        <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                          <Box>
                            <Typography fontWeight={700} color="#111827">{addon.name}</Typography>
                            <Typography variant="body2" color="#6B7280">{addon.price}</Typography>
                          </Box>
                          <Switch checked={addon.enabled} onChange={() => handleAddonToggle(addon.key)} />
                        </Stack>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Stack>

          <Stack spacing={3} sx={{ flex: 1 }}>
            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Billing Summary</Typography>
                <Stack spacing={1} sx={{ mb: 2 }}>
                  <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">{subscriptionData.plan.name} Plan</Typography><Typography fontWeight={600} color="#111827">{subscriptionData.plan.cost}</Typography></Stack>
                  {addons.advancedAnalytics && <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">Advanced Analytics</Typography><Typography fontWeight={600} color="#111827">$49.00</Typography></Stack>}
                  {addons.prioritySupport && <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">Priority Support</Typography><Typography fontWeight={600} color="#111827">$99.00</Typography></Stack>}
                  {addons.whiteLabelSolution && <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">White-label Solution</Typography><Typography fontWeight={600} color="#111827">$199.00</Typography></Stack>}
                  {addons.extraStorage && <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">Extra Storage</Typography><Typography fontWeight={600} color="#111827">$29.00</Typography></Stack>}
                  <Divider sx={{ my: 1 }} />
                  <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">Subtotal</Typography><Typography fontWeight={600} color="#111827">${calculateTotal() - 38}.00</Typography></Stack>
                  <Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="#6B7280">Tax (8.5%)</Typography><Typography fontWeight={600} color="#111827">$38.00</Typography></Stack>
                </Stack>
                <Divider sx={{ my: 2 }} />
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography fontWeight={700} color="#111827">Total</Typography>
                  <Typography variant="h5" fontWeight={800} color="#111827">${calculateTotal()}.00</Typography>
                </Stack>
                <Chip label="Annual Discount: 20% Off" size="small" sx={{ mt: 2, bgcolor: "#DCFCE7", color: "#166534" }} />
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Payment Method</Typography>
                <Card sx={{ borderRadius: 2, bgcolor: "#EFF6FF", border: "1px solid #BFDBFE", mb: 2 }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ width: 36, height: 36, bgcolor: "#2563EB", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <CreditCard size={18} color="#FFFFFF" />
                        </Box>
                        <Box>
                          <Typography fontWeight={600} color="#111827">{subscriptionData.payment.cardNumber}</Typography>
                          <Typography variant="caption" color="#6B7280">Expires {subscriptionData.payment.expires}</Typography>
                        </Box>
                      </Stack>
                      <Button variant="outlined" size="small">Edit</Button>
                    </Stack>
                  </CardContent>
                </Card>
                <Button variant="outlined" fullWidth>Add Payment Method</Button>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Quick Actions</Typography>
                <Stack spacing={1}>
                  <Button variant="outlined" startIcon={<Download size={16} />}>Download Invoice</Button>
                  <Button variant="outlined" startIcon={<RotateCcw size={16} />}>Billing History</Button>
                  <Button variant="outlined" startIcon={<FileText size={16} />}>Update Payment</Button>
                  <Button variant="outlined" color="error" startIcon={<Trash2 size={16} />}>Cancel Subscription</Button>
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #BFDBFE", bgcolor: "#EFF6FF" }}>
              <CardContent>
                <Typography fontWeight={700} color="#1E3A8A" sx={{ mb: 1 }}>Need Help?</Typography>
                <Stack spacing={1}>
                  <Link component={RouterLink} to="/docs/billing" underline="none" color="#2563EB"><Stack direction="row" spacing={1} alignItems="center"><Book size={14} /> <Typography variant="body2">Billing Documentation</Typography></Stack></Link>
                  <Link component={RouterLink} to="/support" underline="none" color="#2563EB"><Stack direction="row" spacing={1} alignItems="center"><Headphones size={14} /> <Typography variant="body2">Contact Support</Typography></Stack></Link>
                  <Link component={RouterLink} to="/faq" underline="none" color="#2563EB"><Stack direction="row" spacing={1} alignItems="center"><HelpCircle size={14} /> <Typography variant="body2">FAQ</Typography></Stack></Link>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
