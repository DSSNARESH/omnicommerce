export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="card">
      <h2>Product Inventory</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>${Number(product.price).toFixed(2)}</td>
              <td>{product.stock}</td>
              <td>{product.description || '-'}</td>
              <td>
                <button className="secondary" onClick={() => onEdit(product)}>Edit</button>
                <button className="danger" onClick={() => onDelete(product.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td colSpan="6" className="empty">No products found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
