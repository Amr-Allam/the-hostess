import { useEffect, useState } from "react";
import { getMenu } from "../api/menu.js";
import ItemOptionsModal from "../features/menu/ItemOptionsModal.jsx";
import MenuItemCard from "../features/menu/MenuItemCard.jsx";

export default function MenuPage() {
  const [categories, setCategories] = useState(null);
  const [error, setError] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getMenu()
      .then((data) => {
        if (!cancelled) setCategories(data);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Temporary: shown while the backend is not hosted. Remove once it is live.
  if (error)
    return (
      <div className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-900">
        <p className="font-semibold">
          The menu can&rsquo;t be loaded right now
        </p>
        <p className="mt-1 text-sm">
          The server for this demo isn&rsquo;t hosted yet, so menu items
          can&rsquo;t be fetched. It will work once the backend is deployed.
        </p>
      </div>
    );
  if (!categories) return <p className="text-stone-500">Loading menu…</p>;

  // Categories with no available items are hidden.
  const visible = categories.filter((category) => category.items.length > 0);
  if (visible.length === 0) {
    return <p className="text-stone-500">The menu is empty right now.</p>;
  }

  return (
    <div className="space-y-8">
      {visible.map((category) => (
        <section key={category._id}>
          <h2 className="mb-3 text-xl font-semibold">{category.name}</h2>
          <div className="space-y-3">
            {category.items.map((item) => (
              <MenuItemCard
                key={item._id}
                item={item}
                onSelect={setSelectedItem}
              />
            ))}
          </div>
        </section>
      ))}

      {selectedItem && (
        <ItemOptionsModal
          key={selectedItem._id}
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
}
