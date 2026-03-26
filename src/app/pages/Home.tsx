import { Link } from "react-router";
import { Headset, Building2, Shield, Activity } from "lucide-react";

export function Home() {
  const applications = [
    {
      name: "HelpDesk Pro",
      description: "Support Center - Manage tickets, channels, and automation",
      icon: Headset,
      path: "/helpdesk",
      color: "bg-blue-500",
    },
    {
      name: "Karnovate",
      description: "Enterprise Suite - IAM, HRM, Employee Management",
      icon: Building2,
      path: "/karnovate",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Enterprise Admin Platform
          </h1>
          <p className="text-xl text-gray-600">
            Select an application to get started
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {applications.map((app) => (
            <Link
              key={app.name}
              to={app.path}
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <div className="p-8">
                <div className={`${app.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <app.icon className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  {app.name}
                </h2>
                <p className="text-gray-600">
                  {app.description}
                </p>
              </div>
              <div className="h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent group-hover:via-gray-300 transition-all" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
