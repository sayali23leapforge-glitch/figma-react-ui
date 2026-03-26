import { Save, Eye, Bold, Italic, Underline, List, Link as LinkIcon, Image, Code, Plus } from "lucide-react";

export function CreateArticle() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Create New Article</h1>
          <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span>Home</span>
            <span>/</span>
            <span>Knowledge Base</span>
            <span>/</span>
            <span className="text-gray-900">Create Article</span>
          </nav>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Preview
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Draft
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Article Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Article Details</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Article Title</label>
                <input
                  type="text"
                  placeholder="Enter a clear, descriptive title..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Article URL Slug</label>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">helpdesk.com/kb/</span>
                  <input
                    type="text"
                    placeholder="article-url-slug"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Short Description</label>
                <textarea
                  rows={2}
                  placeholder="Brief summary that appears in search results and article lists..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Select category...</option>
                    <option>Getting Started</option>
                    <option>Troubleshooting</option>
                    <option>Best Practices</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority Level</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
                    <option>Normal</option>
                    <option>High</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                <input
                  type="text"
                  placeholder="Add tags separated by commas (e.g., password, security, login)"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
                <p className="text-xs text-gray-500 mt-1">Tags help users find your article through search</p>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Article Content</h2>

            <div className="border border-gray-300 rounded-lg overflow-hidden">
              <div className="bg-gray-50 border-b border-gray-300 p-2 flex items-center gap-1">
                <button className="p-2 hover:bg-gray-200 rounded" title="Bold">
                  <Bold className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-gray-200 rounded" title="Italic">
                  <Italic className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-gray-200 rounded" title="Underline">
                  <Underline className="w-4 h-4" />
                </button>
                <div className="w-px h-6 bg-gray-300 mx-1"></div>
                <button className="p-2 hover:bg-gray-200 rounded" title="Bullet List">
                  <List className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-gray-200 rounded" title="Link">
                  <LinkIcon className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-gray-200 rounded" title="Image">
                  <Image className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-gray-200 rounded" title="Code">
                  <Code className="w-4 h-4" />
                </button>
              </div>
              <textarea
                rows={12}
                placeholder="Write your article content here... Use the formatting tools above to style your text."
                className="w-full px-4 py-3 resize-none border-0 focus:ring-0"
              />
            </div>

            <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm font-medium text-gray-900 mb-2">💡 Writing Tips</p>
              <ul className="space-y-1 text-sm text-blue-900">
                <li>• Use clear headings to organize your content</li>
                <li>• Include step-by-step instructions when applicable</li>
                <li>• Add screenshots or images to illustrate steps</li>
                <li>• Keep paragraphs short and easy to scan</li>
              </ul>
            </div>
          </div>

          {/* Article Settings */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Article Settings</h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">Save as Draft</p>
                  <p className="text-sm text-gray-600">Keep this article in draft (or later editing)</p>
                </div>
                <label className="relative inline-block w-11 h-6">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-blue-500 rounded-full peer transition-colors">
                    <div className="absolute top-0.5 right-0.5 bg-white w-5 h-5 rounded-full transition-transform"></div>
                  </div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">Featured Article</p>
                  <p className="text-sm text-gray-600">Show in featured articles section</p>
                </div>
                <label className="relative inline-block w-11 h-6">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-300 rounded-full peer transition-colors">
                    <div className="absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full transition-transform"></div>
                  </div>
                </label>
              </div>

              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <p className="font-medium text-gray-900">Allow Comments</p>
                  <p className="text-sm text-gray-600">Let users comment on this article</p>
                </div>
                <label className="relative inline-block w-11 h-6">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-blue-500 rounded-full peer transition-colors">
                    <div className="absolute top-0.5 right-0.5 bg-white w-5 h-5 rounded-full transition-transform"></div>
                  </div>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Scheduled Publish Date</label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
                <p className="text-xs text-gray-500 mt-1">Available when publishing the article</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Publication Status */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Publication Status</h3>
            
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600 mb-1">Status</p>
                <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm font-medium">
                  Draft
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Author</p>
                <p className="font-medium text-gray-900">Alex Morgan</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Created</p>
                <p className="text-sm text-gray-900">Today, 2:30 PM</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Last Modified</p>
                <p className="text-sm text-gray-900">Just now</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Word Count</p>
                <p className="text-sm text-gray-900">0 words</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Auto-save</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  <span className="text-sm text-green-700">Enabled</span>
                </div>
              </div>
            </div>
          </div>

          {/* SEO Settings */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">SEO Settings</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Meta Title</label>
                <input
                  type="text"
                  placeholder="SEO optimized title..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">60 characters recommended</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Meta Description</label>
                <textarea
                  rows={3}
                  placeholder="Brief description for search engines..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none"
                />
                <p className="text-xs text-gray-500 mt-1">160 characters recommended</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Focus Keyword</label>
                <input
                  type="text"
                  placeholder="Primary keyword..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>
          </div>

          {/* Related Articles */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Related Articles</h3>
            
            <div className="space-y-3 mb-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium text-gray-900 text-sm mb-1">Password Reset Guide</p>
                <p className="text-xs text-gray-600">Step-by-step password recovery</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium text-gray-900 text-sm mb-1">Account Security Tips</p>
                <p className="text-xs text-gray-600">Best practices for security</p>
              </div>
            </div>

            <button className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" />
              Add Related Article
            </button>
          </div>

          {/* Draft Mode */}
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
            <p className="font-medium text-gray-900 mb-2">📝 Draft Mode</p>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Auto-save enabled</li>
              <li>• Not visible to users</li>
              <li>• Edit anytime</li>
              <li>• Publish when ready</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
