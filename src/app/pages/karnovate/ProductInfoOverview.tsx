import { Shield } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

export function ProductInfoOverview() {
  const tabs = [
    { id: "overview", label: "Product Overview", active: true },
    { id: "users", label: "Users" },
    { id: "roles", label: "Roles" },
    { id: "features", label: "Features" },
    { id: "access", label: "Effective Access" },
  ];

  const usageStats = {
    totalUsers: "247",
    activeSessions: "89",
    rolesAssigned: "156",
    featuresEnabled: "12/15",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Product Access Management</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/products" className="hover:text-gray-700">Products</Link>
              <span>/</span>
              <span className="text-gray-900">Access Management</span>
            </nav>
          </div>
          <div className="flex gap-2">
            <Badge className="bg-red-100 text-red-700">
              <div className="w-2 h-2 bg-red-600 rounded-full mr-2" />
              3
            </Badge>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              + New Product
            </Button>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Product Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-4 rounded-xl">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">IAM Security Suite</h2>
                <p className="text-gray-600">Identity and Access Management Platform for enterprise security</p>
                <div className="flex items-center gap-3 mt-2">
                  <Badge className="bg-green-100 text-green-700">Active</Badge>
                  <span className="text-sm text-gray-600">Version 2.1.0</span>
                  <span className="text-sm text-gray-600">•</span>
                  <span className="text-sm text-gray-600">247 Users</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                Configure
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Save Changes
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-t-xl shadow-sm border border-gray-200 border-b-0">
          <div className="flex items-center gap-1 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`px-4 py-3 text-sm font-medium transition-colors ${
                  tab.active
                    ? "text-blue-600 border-b-2 border-blue-600"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-3 gap-6">
            {/* Product Information */}
            <div className="col-span-2">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Product Information</h3>
              
              <div className="space-y-6">
                <div>
                  <Label className="text-sm font-medium text-gray-700 mb-2 block">Product Name</Label>
                  <Input defaultValue="IAM Security Suite" />
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700 mb-2 block">Description</Label>
                  <Textarea 
                    rows={4}
                    defaultValue="Identity and Access Management Platform for enterprise security"
                    className="resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Version</Label>
                    <Input defaultValue="2.1.0" />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 mb-2 block">Status</Label>
                    <Select defaultValue="active">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>

            {/* Usage Statistics */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Usage Statistics</h3>
              
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Total Users</p>
                  <p className="text-3xl font-bold text-gray-900">{usageStats.totalUsers}</p>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Active Sessions</p>
                  <p className="text-3xl font-bold text-gray-900">{usageStats.activeSessions}</p>
                </div>

                <div className="bg-purple-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Roles Assigned</p>
                  <p className="text-3xl font-bold text-gray-900">{usageStats.rolesAssigned}</p>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Features Enabled</p>
                  <p className="text-3xl font-bold text-gray-900">{usageStats.featuresEnabled}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
