import { ProductGrid } from '@/components/product-grid'
import { Cart } from '@/components/cart'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">E-Ticaret</h1>
          <Cart />
        </div>
      </header>
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-6">Ürünler</h2>
        <ProductGrid />
      </div>
    </main>
  )
}
