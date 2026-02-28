export default function Info({
  label,
  value,
}: {
  label: string;
  value: string;
}) {

  return (
    <div>
      <p className="text-gray-400 text-sm">
        {label}
      </p>

      <p className="font-medium">
        {value}
      </p>

    </div>
  );
}