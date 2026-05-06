import "./CartItem.css";

export default function CartItem({ item, removeItem }) {
  const product = item.product;
  const image = product.colors.find(c => c.name === item.color)?.images[0] 
             || product.colors[0]?.images[0];

  return (
    <div className="cart-item">
      <img src={image} alt={product.name} />

      <div className="cart-info">
        <div className="cart-main">
          <h4>{product.name}</h4>
          <p className="variant">
            <span>{item.color}</span> · <span>{item.size}</span>
          </p>
          <p className="price">${product.price * item.quantity}</p>
        </div>

        <div className="cart-actions">
          <p className="quantity">Qty: {item.quantity}</p>
          <button onClick={() => removeItem(item._id)}>Remove</button>
        </div>
      </div>
    </div>
  );
}
