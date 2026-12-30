// src/features/products/components/Pagination.tsx

import { Pressable, Text, View } from 'react-native'

type Props = {
  currentPage: number
  totalPages: number
  onChange: (page: number) => void
}

export const Pagination = ({ currentPage, totalPages, onChange }: Props) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  const atStart = currentPage === 1
  const atEnd = currentPage === totalPages

  return (
    <View className="mt-6 flex-row flex-wrap items-center justify-center gap-2">
      <Pressable
        disabled={atStart}
        onPress={() => onChange(currentPage - 1)}
        className={`rounded-md border border-line px-3 py-2 ${atStart ? 'opacity-50' : ''}`}
      >
        <Text className="text-sm text-primary">Previous</Text>
      </Pressable>

      {pages.map((page) => {
        const selected = page === currentPage
        return (
          <Pressable
            key={page}
            onPress={() => onChange(page)}
            className={`rounded-md px-3 py-2 ${selected ? 'bg-brand' : 'border border-line'}`}
          >
            <Text className={`text-sm ${selected ? 'text-white' : 'text-primary'}`}>{page}</Text>
          </Pressable>
        )
      })}

      <Pressable
        disabled={atEnd}
        onPress={() => onChange(currentPage + 1)}
        className={`rounded-md border border-line px-3 py-2 ${atEnd ? 'opacity-50' : ''}`}
      >
        <Text className="text-sm text-primary">Next</Text>
      </Pressable>
    </View>
  )
}
