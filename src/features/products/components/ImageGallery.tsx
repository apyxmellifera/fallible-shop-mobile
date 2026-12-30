// src/features/products/components/ImageGallery.tsx

import { useState } from 'react'
import { FlatList, Image, View, useWindowDimensions } from 'react-native'
import type { Image as ProductImage } from '../types'

type Props = {
  images: ProductImage[]
  productName: string
}

export const ImageGallery = ({ images, productName }: Props) => {
  const { width } = useWindowDimensions()
  const [index, setIndex] = useState(0)

  // Video entries from the web's mock data can't render as images, so keep photos only
  const photos = images.filter((image) => !/\.(mp4|webm)$/i.test(image.url))

  return (
    <View>
      <FlatList
        data={photos}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => String(item.id)}
        onMomentumScrollEnd={(e) => {
          setIndex(Math.round(e.nativeEvent.contentOffset.x / width))
        }}
        renderItem={({ item }) => (
          <View style={{ width }} className="bg-line">
            <Image
              source={{ uri: item.url }}
              accessibilityLabel={item.alt ?? productName}
              style={{ width, aspectRatio: 1 }}
              resizeMode="cover"
            />
          </View>
        )}
      />

      {photos.length > 1 && (
        <View className="mt-3 flex-row justify-center gap-2">
          {photos.map((photo, i) => (
            <View
              key={String(photo.id)}
              className={`h-2 rounded-full ${i === index ? 'w-6 bg-brand' : 'w-2 bg-line'}`}
            />
          ))}
        </View>
      )}
    </View>
  )
}