import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <div className="border rounded-lg p-4 shadow bg-white">
      <img
        src={product.image}
        className="w-full h-48 object-contain"
      />

      <h2 className="font-bold mt-3">
        {product.title}
      </h2>

      <p className="text-green-600 mt-2">
        ${product.price}
      </p>

      <Link to={`/products/${product.id}`}>
        <button className="bg-blue-500 text-white p-2 rounded mt-3 w-full">
          Подробнее
        </button>
      </Link>
    </div>
  )
}

export default ProductCard