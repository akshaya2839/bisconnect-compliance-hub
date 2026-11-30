import { CATEGORIES, type Product } from "@/data/bis";
import { useBisData } from "@/lib/bis-queries";
import { NativeSelect } from "@/components/native-select";

function optionLabel(p: Product): string {
  return p.sampleOnly ? `${p.name} (sample data)` : p.name;
}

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
  const { products } = useBisData();
  const other = products.filter((p) => !CATEGORIES.some((c) => c.id === p.categoryId));
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <NativeSelect id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Choose a product…</option>
        {CATEGORIES.map((c) => (
          <optgroup key={c.id} label={c.name}>
            {products
              .filter((p) => p.categoryId === c.id)
              .map((p) => (
                <option key={p.id} value={p.id}>
                  {optionLabel(p)}
                </option>
              ))}
          </optgroup>
        ))}
        {other.length > 0 ? (
          <optgroup label="Other">
            {other.map((p) => (
              <option key={p.id} value={p.id}>
                {optionLabel(p)}
              </option>
            ))}
          </optgroup>
        ) : null}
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
