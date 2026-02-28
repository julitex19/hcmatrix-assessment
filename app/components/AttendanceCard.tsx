export default function AttendanceCard() {
  const activePercentage = 77;

  return (
    <div className="bg-white rounded-xl p-5 border">
      <h3 className="font-semibold mb-4">Today's Attendance</h3>

      <div className="flex justify-between mb-2">
        <span className="text-gray-600">In Office / Remote</span>
        <strong>189</strong>
      </div>

      <div className="flex justify-between mb-4">
        <span className="text-gray-600">Out / On Leave</span>
        <strong>58</strong>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-green-500 h-2 rounded-full"
          style={{ width: `${activePercentage}%` }}
        />
      </div>

      <p className="text-sm text-gray-500 mt-2">
        {activePercentage}% workforce active today
      </p>
    </div>
  );
}