import Product from "./Product";

type ProductItem = { id: number; name: string; price: number };
type Props = { products: ProductItem[] };

export default function ProductList({ products }: Props) {
  return (
    <div className="space-y-2 max-w-md">
      {products.map((p) => (
        <Product key={p.id} name={p.name} price={p.price} />
      ))}
    </div>
  );
}