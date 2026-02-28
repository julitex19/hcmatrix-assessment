import Image from "next/image";

const events = [
  { name: "Sarah Johnson", date: "Feb 15" },
  { name: "Michael Rodriguez", date: "Feb 18" },
  { name: "Emily Chen", date: "Feb 22" },
];

export default function UpcomingEvents() {
  return (
    <div className="bg-white p-5 rounded-xl border">
      <h3 className="font-semibold mb-4">
        Upcoming Birthdays & Anniversaries
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {events.map((event) => (
          <div
            key={event.name}
            className="flex items-center gap-4 p-4 bg-purple-50 rounded-xl"
          >
            <div className="w-10 h-10 rounded-full bg-purple-200 flex items-center justify-center">
              🎂
            </div>

            <div>
              <p className="font-medium">{event.name}</p>
              <p className="text-sm text-gray-500">{event.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}