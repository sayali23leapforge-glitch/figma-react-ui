import { Mail, RefreshCw, CheckCircle, Reply, UserPlus, Tag, Archive } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function EmailInbox() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Email Inbox</h1>
          <p className="text-sm text-gray-600 mt-1">Manage incoming email messages</p>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
          <RefreshCw className="w-4 h-4" />
          Sync Emails
        </button>
      </div>

      {/* Status Messages */}
      <div className="space-y-3 mb-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center gap-3">
          <Mail className="w-5 h-5 text-blue-600" />
          <div>
            <p className="font-medium text-gray-900">New Email Received</p>
            <p className="text-sm text-gray-600">Processing incoming message</p>
          </div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <div>
            <p className="font-medium text-gray-900">Email Successfully Received</p>
            <p className="text-sm text-gray-600">Message has been processed and added to the inbox</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Email Details */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Email Details</h2>
          </div>
          
          <div className="p-6">
            <div className="flex items-start gap-4 mb-6">
              <Avatar className="w-12 h-12">
                <AvatarImage src="https://i.pravatar.cc/150?img=5" />
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-bold text-gray-900">Sarah Johnson</p>
                <p className="text-sm text-gray-600">sarah.johnson@email.com</p>
                <p className="text-xs text-gray-500 mt-1">Customer since March 2022</p>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Subject:</p>
                <p className="text-gray-900">Issue with recent order #12345</p>
              </div>
              
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Received:</p>
                  <p className="text-sm text-gray-900">2 minutes ago</p>
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Priority:</p>
                <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">
                  High
                </span>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Category:</p>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                  Order Issue
                </span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-bold text-gray-900 mb-3">Auto-Classification</h3>
              
              <div className="space-y-3 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Sentiment Analysis</span>
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-medium">
                    Frustrated
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Language Detected</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                    English
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Urgency Level</span>
                  <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">
                    High
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Auto-Assigned to</span>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                    Order Support Team
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Message Preview */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">Message Preview</h2>
          </div>
          
          <div className="p-6">
            <div className="mb-6">
              <p className="text-sm text-gray-700 mb-2">From:</p>
              <p className="font-medium text-gray-900">Sarah Johnson &lt;sarah.johnson@email.com&gt;</p>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-700 mb-2">To:</p>
              <p className="font-medium text-gray-900">support@helpdesk.com</p>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-700 mb-2">Subject:</p>
              <p className="font-medium text-gray-900">Issue with recent order #12345</p>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-700 mb-2">Message Body:</p>
              <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-900 leading-relaxed">
                <p className="mb-3">Hi Support Team,</p>
                <p className="mb-3">
                  I received my order today but unfortunately, the item I received is not what I ordered. I ordered the blue wireless headphones (SKU: WH-BLU-001) but received black ones instead (SKU: WH-BLK-001).
                </p>
                <p className="mb-3">
                  Could you please help me exchange this for the correct item? I'd appreciate if this could be resolved as soon as possible.
                </p>
                <p>Thank you!</p>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-700 mb-3">Attachments (2):</p>
              <div className="space-y-2">
                <div className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="w-10 h-10 bg-red-500 rounded flex items-center justify-center text-white text-xs font-bold">
                    PDF
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">order_receipt.pdf</p>
                    <p className="text-xs text-gray-500">245 KB</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="w-10 h-10 bg-blue-500 rounded flex items-center justify-center text-white text-xs font-bold">
                    JPG
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">product_photo.jpg</p>
                    <p className="text-xs text-gray-500">1.2 MB</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2">
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
                <Reply className="w-4 h-4" />
                Reply Now
              </button>
              <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Mark as Read
              </button>
              <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
                <UserPlus className="w-4 h-4" />
                Assign Agent
              </button>
              <button className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Add Tags
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                <Archive className="w-4 h-4" />
                Archive
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
