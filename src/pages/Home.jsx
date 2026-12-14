import { useQuery } from '@tanstack/react-query'
import ProductCard from '../components/ProductCard'

function Home() {
  const { data, isPending, isError } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetch('https://fakestoreapi.com/products')
      if (!res.ok) throw new Error('Ошибка загрузки')
      return res.json()
    }
  })

  if (isPending) return <h1>Загрузка...</h1>
  if (isError) return <h1>Ошибка загрузки товаров</h1>

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">
        Каталог товаров
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        {data.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default Home