'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// Define the type for a single potato dish
type PotatoDish = {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
};

// The main component for the Home page
export default function Home() {
  const [dishes, setDishes] = useState<PotatoDish[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        const res = await fetch('/api/dishes');
        if (!res.ok) {
          throw new Error('Failed to fetch potato dishes');
        }
        const data = await res.json();
        setDishes(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchDishes();
  }, []);

  return (
    <div className="bg-yellow-50 min-h-screen font-sans">
      <header className="bg-yellow-600 text-white shadow-md">
        <div className="container mx-auto px-6 py-4">
          <h1 className="text-4xl font-bold text-center tracking-tight">
            The Potato Shop
          </h1>
          <p className="text-center text-yellow-200 mt-1">
            Deliciously crafted potato dishes just for you!
          </p>
        </div>
      </header>

      <main className="container mx-auto p-6 md:p-8">
        {loading && <p className="text-center text-gray-600">Loading dishes...</p>}
        {error && <p className="text-center text-red-600">Error: {error}</p>}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {dishes.map((dish) => (
              <Link href={`/dishes/${dish.id}`} key={dish.id}>
                <div className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out h-full border-2 border-yellow-600">
                  <div className="p-5">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                      {dish.name}
                    </h2>
                    <p className="text-gray-600 mb-4">{dish.description}</p>
                    <p className="text-xl font-extrabold text-yellow-700">
                      ${dish.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      <footer className="text-center py-6 mt-8 border-t border-gray-200">
        <p className="text-gray-600">
          &copy; 2025 The Potato Shop. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
