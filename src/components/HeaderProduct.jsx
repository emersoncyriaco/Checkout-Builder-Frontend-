import './HeaderProduct.css';

function HeaderProduct({ productName, productDescription }) {
  return (
    <header className="header">
      <div className="product-info">
        <div className="product-name">{productName}</div>
        <div className="product-description">{productDescription}</div>
      </div>
    </header>
  );
}

export default HeaderProduct;
