import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'

function ProductDetail() {
  const { id } = useParams()

  const { data, isPending, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`)
      if (!res.ok) throw new Error('Ошибка загрузки')
      return res.json()
    }
  })

  if (isPending) return <h1>Загрузка...</h1>
  if (isError) return <h1>Ошибка!</h1>

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Link to="/" className="text-blue-500">
        ← Назад к товарам
      </Link>

      <div className="mt-6 border p-6 rounded-lg shadow">
        <img
          src={data.image}
          className="w-64 h-64 object-contain mx-auto"
        />

        <h1 className="text-2xl font-bold mt-4">
          {data.title}
        </h1>

        <p className="mt-3">{data.description}</p>

        <p className="mt-3">
          Категория: {data.category}
        </p>

        <p className="text-green-600 font-bold text-xl mt-3">
          Цена: ${data.price}
        </p>

        <p className="mt-2">
          Рейтинг: ⭐ {data.rating.rate}
        </p>

        <p>
          Количество отзывов: {data.rating.count}
        </p>
      </div>
    </div>
  )
}

export default ProductDetail