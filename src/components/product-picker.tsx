import { CATEGORIES, PRODUCTS } from "@/data/bis";
import { NativeSelect } from "@/components/native-select";

export function ProductPicker({
  value,
  onChange,
  label = "Select a product",
  id = "product-picker",
}: {
  value: string;
  onChange: (productId: string) => void;
  label?: string;
  id?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <NativeSelect id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Choose a product…</option>
        {CATEGORIES.map((c) => (
          <optgroup key={c.id} label={c.name}>
            {PRODUCTS.filter((p) => p.categoryId === c.id).map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </optgroup>
        ))}
      </NativeSelect>
    </div>
  );
}

export function CategorySelect({
  value,
  onChange,
  id = "category-select",
  label = "Product category",
}: {
  value: string;
  onChange: (categoryId: string) => void;
  id?: string;
  label?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <NativeSelect id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </NativeSelect>
    </div>
  );
}
