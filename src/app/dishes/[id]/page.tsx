import { potatoDishes } from '@/data/dishes';
import Link from 'next/link';

// Define the type for a single potato dish
type PotatoDish = {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
};

// This component displays the details for a single potato dish
export default function DishDetailPage({ params }: { params: { id: string } }) {
  const dishId = parseInt(params.id, 10);
  const dish: PotatoDish | undefined = potatoDishes.find(
    (d) => d.id === dishId
  );

  if (!dish) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Dish Not Found</h1>
        <p className="text-gray-600 mb-8">
          Sorry, we couldn't find the potato dish you're looking for.
        </p>
        <Link href="/" className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-yellow-50 min-h-screen font-sans">
      <header className="bg-yellow-600 text-white shadow-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight">
            {dish.name}
          </h1>
          <Link href="/" className="text-yellow-200 hover:text-white transition-colors">
            &larr; Back to Home
          </Link>
        </div>
      </header>

      <main className="container mx-auto p-6 md:p-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* In a real app, you'd use an <Image> component here */}
          {/* For now, a simple <img> will do */}
          <div className="p-8">
            <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
              {dish.name}
            </h2>
            <p className="text-gray-700 text-lg mb-6">{dish.description}</p>
            <p className="text-3xl font-bold text-yellow-700">
              ${dish.price.toFixed(2)}
            </p>
          </div>
        </div>
      </main>

      <footer className="text-center py-6 mt-8 border-t border-gray-200">
        <p className="text-gray-600">
          &copy; 2025 The Potato Shop. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
