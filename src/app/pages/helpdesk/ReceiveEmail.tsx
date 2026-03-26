import { Reply, CheckCircle, UserPlus, Tag, Archive, Download } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";

export function ReceiveEmail() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Receive Email</h1>
          <p className="text-sm text-gray-600">Email processing and inbox management</p>
        </div>
        <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">🔄 Sync Emails</button>
      </div>

      {/* Success Banner */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white">✉️</div>
          <div className="flex-1">
            <p className="font-bold text-gray-900">Email Received Successfully</p>
            <p className="text-sm text-gray-600">New message processed and added to inbox</p>
          </div>
          <span className="text-sm text-gray-500">⏰ Just now</span>
        </div>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <p className="text-sm text-green-900"><strong>Processing Complete:</strong> Email has been successfully received, classified, and routed to the appropriate team</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Email Information */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Avatar>
                <AvatarImage src="https://i.pravatar.cc/150?img=5" />
                <AvatarFallback>SJ</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">Sarah Johnson</h3>
                <p className="text-sm text-gray-600">sarah.johnson@email.com</p>
                <p className="text-sm text-gray-500">Premium Customer • Account #CX-4478</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Subject:</p>
                <p className="font-medium text-gray-900">Urgent: Product Exchange Request - Order #12345</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Size:</p>
                <p className="font-medium text-gray-900">24.5 KB</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Received:</p>
                <p className="font-medium text-gray-900">2 min ago</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Category:</p>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Order Issue</span>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Priority:</p>
                <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">High</span>
              </div>
            </div>

            {/* AI Analysis */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <h4 className="font-bold text-gray-900 mb-3">AI Analysis</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sentiment:</span>
                  <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded font-medium">Frustrated</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Language:</span>
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded font-medium">English</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Urgency:</span>
                  <span className="px-2 py-0.5 bg-red-100 text-red-700 rounded font-medium">High</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Auto-Assigned:</span>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded font-medium">Order Support</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Confidence:</span>
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded font-medium">94%</span>
                </div>
              </div>
            </div>

            {/* Processing Details */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-bold text-gray-900 mb-3">Processing Details</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-700"><strong>Spam Filter Passed:</strong> Clean email, no threats detected</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-700"><strong>Attachments Scanned:</strong> 2 files processed and secured</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-gray-700"><strong>Customer Profile Matched:</strong> Existing customer record found</span>
                </div>
              </div>
            </div>
          </div>

          {/* Message Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Message Content</h3>

            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-1">From:</p>
              <p className="text-gray-900">Sarah Johnson &lt;sarah.johnson@email.com&gt;</p>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-1">To:</p>
              <p className="text-gray-900">support@helpdesk.com</p>
            </div>

            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-1">Subject:</p>
              <p className="font-medium text-gray-900">Urgent: Product Exchange Request - Order #12345</p>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-2">Message Body:</p>
              <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-900">
                <p className="mb-3">Hi Support Team,</p>
                <p className="mb-3">
                  I hope this message finds you well. I'm writing regarding my recent order #12345 that I received earlier today.
                </p>
                <p className="mb-3">
                  Unfortunately, there seems to have been a mix-up with my order. I specifically ordered the blue wireless headphones (SKU: WH-BLU-001), but I received the black version instead (SKU: WH-BLK-001).
                </p>
                <p className="mb-3">
                  While I appreciate the quick delivery, this is quite urgent for me as the headphones were intended as a gift for my daughter's birthday tomorrow. Could you please help me arrange for an exchange for the correct item as soon as possible?
                </p>
                <p className="mb-3">I've attached images showing the received product and the order confirmation for your reference.</p>
                <p>Thank you for your assistance.</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-600 mb-2">Attachments (2):</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red-100 rounded flex items-center justify-center">
                      <span className="text-red-600 font-bold">PDF</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">order_receipt_12345.pdf</p>
                      <p className="text-xs text-gray-600">245 KB • Scanned ✓</p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-red-100 rounded">
                    <Download className="w-4 h-4 text-red-600" />
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                      <span className="text-blue-600 font-bold">JPG</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">received_product.jpg</p>
                      <p className="text-xs text-gray-600">1.2 MB • Scanned ✓</p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-blue-100 rounded">
                    <Download className="w-4 h-4 text-blue-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
                <Reply className="w-4 h-4" />
                Reply
              </button>
              <button className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Mark as Read
              </button>
              <button className="w-full px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2">
                <UserPlus className="w-4 h-4" />
                Assign
              </button>
              <button className="w-full px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 flex items-center gap-2">
                <Tag className="w-4 h-4" />
                Tags
              </button>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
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
