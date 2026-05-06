import { createFileRoute } from "@tanstack/react-router";
import FullName from "@/components/FullName";
import TaskList from "@/components/TaskList";
import UserCard from "@/components/UserCard";
import ProductList from "@/components/ProductList";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const tasks = ["Study React", "Complete Assignment", "Practice Coding"];
  const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Mobile", price: 500 },
    { id: 3, name: "Tablet", price: 300 },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">React Components and Props Lab</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold border-b border-border pb-2 mb-4">Task 1: Full Name</h2>
        <FullName firstName="Ali" lastName="Khan" />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold border-b border-border pb-2 mb-4">Task 2: Task List</h2>
        <TaskList tasks={tasks} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold border-b border-border pb-2 mb-4">Task 3: User Card</h2>
        <UserCard name="Sara Ahmed" email="sara@example.com" age={24} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold border-b border-border pb-2 mb-4">Task 4: Product List</h2>
        <ProductList products={products} />
      </section>
    </main>
  );
}
