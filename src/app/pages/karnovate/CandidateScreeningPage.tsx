export function CandidateScreeningPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-4">Candidate Screening</h1>
      <p className="text-gray-600">Screening progress: 12 of 18 candidates screened</p>
      <div className="grid grid-cols-3 gap-6 mt-6">
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <p className="text-green-700 font-bold text-lg mb-2">✓ Passed Screening</p>
          <p className="text-3xl font-bold text-gray-900">8</p>
          <p className="text-sm text-gray-600">Ready for next stage</p>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <p className="text-red-700 font-bold text-lg mb-2">✗ Not Qualified</p>
          <p className="text-3xl font-bold text-gray-900">4</p>
          <p className="text-sm text-gray-600">Did not meet requirements</p>
        </div>
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <p className="text-yellow-700 font-bold text-lg mb-2">⏳ Pending Review</p>
          <p className="text-3xl font-bold text-gray-900">6</p>
          <p className="text-sm text-gray-600">Awaiting evaluation</p>
        </div>
      </div>
    </div>
  );
}
