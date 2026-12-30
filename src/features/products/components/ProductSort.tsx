// src/features/products/components/ProductSort.tsx

import { useRef, useState, type ComponentRef } from 'react'
import { Modal, Pressable, Text, View } from 'react-native'
import { SORT_OPTIONS, type ProductSortOption } from '../utils/productQuery'

type Props = {
  value: ProductSortOption
  onChange: (value: ProductSortOption) => void
}

export const ProductSort = ({ value, onChange }: Props) => {
  const [open, setOpen] = useState(false)
  const [anchor, setAnchor] = useState({ x: 0, y: 0, width: 0, height: 0 })
  const buttonRef = useRef<ComponentRef<typeof Pressable>>(null)
  const label = SORT_OPTIONS.find((o) => o.value === value)?.label ?? 'Sort'

  const openMenu = () => {
    buttonRef.current?.measureInWindow((x, y, width, height) => {
      setAnchor({ x, y, width, height })
      setOpen(true)
    })
  }

  return (
    <>
      <Pressable
        ref={buttonRef}
        onPress={openMenu}
        className="flex-row items-center rounded-md border border-line px-3 py-2"
      >
        <Text className="text-sm font-medium text-primary">{label} ▾</Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable className="flex-1" onPress={() => setOpen(false)}>
          <View
            style={{
              position: 'absolute',
              top: anchor.y + anchor.height + 4,
              left: anchor.x,
              minWidth: anchor.width,
            }}
            className="rounded-lg border border-line bg-page p-2 shadow-lg"
          >
            {SORT_OPTIONS.map((option) => {
              const selected = option.value === value
              return (
                <Pressable
                  key={option.value}
                  onPress={() => {
                    onChange(option.value)
                    setOpen(false)
                  }}
                  className={`rounded-md px-3 py-3 ${selected ? 'bg-surface' : ''}`}
                >
                  <Text className={selected ? 'font-semibold text-brand' : 'text-secondary'}>
                    {option.label}
                  </Text>
                </Pressable>
              )
            })}
          </View>
        </Pressable>
      </Modal>
    </>
  )
}
