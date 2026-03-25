import { useEffect, useState } from 'react';
import ProductForm from './components/ProductForm';
import ProductTable from './components/ProductTable';
import { createProduct, deleteProduct, getProducts, updateProduct } from './services/productService';

export default function App() {
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [error, setError] = useState('');

  const loadProducts = async (searchKeyword = '') => {
    try {
      const data = await getProducts(searchKeyword);
      setProducts(data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message ?? 'Failed to fetch products');
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleCreateOrUpdate = async (payload) => {
    try {
      if (selectedProduct) {
        await updateProduct(selectedProduct.id, payload);
      } else {
        await createProduct(payload);
      }
      setSelectedProduct(null);
      await loadProducts(keyword);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message ?? 'Failed to save product');
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      await loadProducts(keyword);
      if (selectedProduct?.id === id) {
        setSelectedProduct(null);
      }
    } catch (err) {
      setError(err.response?.data?.message ?? 'Failed to delete product');
    }
  };

  const handleSearch = async (event) => {
    event.preventDefault();
    await loadProducts(keyword);
  };

  return (
    <main className="container">
      <h1>OmniCommerce Inventory Manager</h1>

      <form className="card search" onSubmit={handleSearch}>
        <input
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder="Search products by name"
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ProductForm
        onSubmit={handleCreateOrUpdate}
        selectedProduct={selectedProduct}
        onCancelEdit={() => setSelectedProduct(null)}
      />

      <ProductTable products={products} onEdit={setSelectedProduct} onDelete={handleDelete} />
    </main>
  );
}
