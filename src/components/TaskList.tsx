type Props = { tasks: string[] };

export default function TaskList({ tasks }: Props) {
  return (
    <ul className="list-disc pl-6 space-y-1">
      {tasks.map((t, i) => <li key={i}>{t}</li>)}
    </ul>
  );
}