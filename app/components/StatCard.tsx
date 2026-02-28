interface StatCardProps {
  title: string;
  value: number;
  note: string;
  noteColor?: "success" | "neutral";
}

export default function StatCard({
  title,
  value,
  note,
  noteColor = "neutral",
}: StatCardProps) {
  return (
    <div className="bg-white rounded-xl p-5 border">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-3xl font-bold mt-2">{value}</h2>
      <p
        className={`text-sm mt-2 ${
          noteColor === "success" ? "text-green-600" : "text-gray-500"
        }`}
      >
        {note}
      </p>
    </div>
  );
}