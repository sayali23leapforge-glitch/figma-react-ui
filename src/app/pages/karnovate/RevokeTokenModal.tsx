import { AlertTriangle, XCircle } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";

export function RevokeTokenModal() {
  const tokenDetails = {
    name: "Production API Key",
    id: "tok_prod_aMfSjG8mlm4p7qz",
    created: "Dec 15, 2024",
    lastUsed: "2 hours ago",
    requests: "142,847",
  };

  return (
    <div className="min-h-screen bg-gray-900/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full">
        {/* Header */}
        <div className="p-6 text-center border-b border-gray-200">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Revoke Token?</h2>
          <p className="text-gray-600">
            Are you sure you want to revoke this token? This action cannot be undone and will immediately invalidate all API requests using this token.
          </p>
        </div>

        {/* Token Details */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-start gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <h3 className="font-semibold text-gray-900">Token Details</h3>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-gray-600 mb-1">Name:</p>
                <p className="text-sm font-medium text-gray-900">{tokenDetails.name}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">ID:</p>
                <p className="text-sm font-mono text-gray-900 truncate">{tokenDetails.id}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Created:</p>
                <p className="text-sm font-medium text-gray-900">{tokenDetails.created}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Last Used:</p>
                <p className="text-sm font-medium text-gray-900">{tokenDetails.lastUsed}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Warning */}
        <div className="p-6 border-b border-gray-200">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-yellow-900 mb-1">Warning</h4>
                <p className="text-sm text-yellow-800">
                  Revoking this token will affect{" "}
                  <span className="font-bold">{tokenDetails.requests} API requests</span> that depend on this authentication. Make sure you have updated your applications before proceeding.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-6 flex items-center gap-3">
          <Button variant="outline" className="flex-1">
            Cancel
          </Button>
          <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white">
            <XCircle className="w-4 h-4 mr-2" />
            Revoke Token
          </Button>
        </div>
      </div>
    </div>
  );
}
