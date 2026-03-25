import { useEffect, useState } from 'react';

const EMPTY_FORM = {
  name: '',
  category: '',
  price: '',
  stock: '',
  description: ''
};

export default function ProductForm({ onSubmit, selectedProduct, onCancelEdit }) {
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (selectedProduct) {
      setForm({
        ...selectedProduct,
        price: selectedProduct.price ?? '',
        stock: selectedProduct.stock ?? ''
      });
      return;
    }
    setForm(EMPTY_FORM);
  }, [selectedProduct]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...form,
      price: Number(form.price),
      stock: Number(form.stock)
    });
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{selectedProduct ? 'Edit Product' : 'Create Product'}</h2>
      <div className="grid">
        <input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
        <input name="category" value={form.category} onChange={handleChange} placeholder="Category" required />
        <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} placeholder="Price" required />
        <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} placeholder="Stock" required />
      </div>
      <textarea name="description" value={form.description || ''} onChange={handleChange} rows="3" placeholder="Description" />
      <div className="actions">
        <button type="submit">{selectedProduct ? 'Update' : 'Create'}</button>
        {selectedProduct && (
          <button type="button" className="secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
