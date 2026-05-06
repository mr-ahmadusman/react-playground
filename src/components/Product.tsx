type Props = { name: string; price: number };

export default function Product({ name, price }: Props) {
  return (
    <div className="border border-border rounded-md p-3 bg-card flex justify-between items-center">
      <span className="font-medium">{name}</span>
      <span className="text-primary font-semibold">${price}</span>
    </div>
  );
}