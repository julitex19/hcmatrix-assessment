export default function ActionItems() {
  return (
    <div className="bg-white rounded-xl p-5 border">
      <h3 className="font-semibold mb-4">Action Items</h3>

      <ul className="space-y-4">
        <li className="flex justify-between items-center">
          <span>Approve 3 leave requests</span>
          <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
            high
          </span>
        </li>

        <li className="flex justify-between items-center text-gray-400 line-through">
          <span>Schedule interviews for Marketing position</span>
          <span className="text-xs bg-yellow-100 text-yellow-600 px-2 py-1 rounded">
            medium
          </span>
        </li>

        <li className="flex justify-between items-center">
          <span>Send benefits enrollment reminder</span>
          <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
            low
          </span>
        </li>
      </ul>

      <button className="w-full mt-6 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
        View All Tasks
      </button>
    </div>
  );
}