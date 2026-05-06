type Props = { name: string; email: string; age: number };

export default function UserCard({ name, email, age }: Props) {
  return (
    <div className="border border-border rounded-lg p-4 m-2 bg-card shadow-sm max-w-sm">
      <h3 className="font-semibold text-lg">{name}</h3>
      <p className="text-sm text-muted-foreground">Email: {email}</p>
      <p className="text-sm text-muted-foreground">Age: {age}</p>
    </div>
  );
}