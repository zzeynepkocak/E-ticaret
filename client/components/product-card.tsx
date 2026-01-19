'use client'

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cart-store'
import Image from 'next/image'

interface Product {
  id: string
  name: string
  description?: string
  price: number
  image?: string
  stock: number
  category?: string
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  return (
    <Card className="flex flex-col">
      {product.image && (
        <div className="relative w-full h-48 bg-muted rounded-t-lg overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="line-clamp-2">{product.name}</CardTitle>
        {product.description && (
          <CardDescription className="line-clamp-2">
            {product.description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold">
            {product.price.toFixed(2)} ₺
          </span>
          {product.stock > 0 ? (
            <span className="text-sm text-muted-foreground">
              Stok: {product.stock}
            </span>
          ) : (
            <span className="text-sm text-destructive">Stokta yok</span>
          )}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="w-full"
        >
          {product.stock > 0 ? 'Sepete Ekle' : 'Stokta Yok'}
        </Button>
      </CardFooter>
    </Card>
  )
}
