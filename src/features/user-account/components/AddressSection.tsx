// src/features/user-account/components/AddressSection.tsx

import { zodResolver } from '@hookform/resolvers/zod'
import { Check, Trash2 } from 'lucide-react-native'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Pressable, Text, View, Alert } from 'react-native'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Field } from '@/components/ui/Field'
import { addressSchema, type AddressFormData } from '../utils/validators'
import type { Address } from '../types'

type Props = {
  addresses: Address[]
  onAdd: (address: Omit<Address, 'id' | 'isDefault'>) => Promise<void>
  onDelete: (id: string) => Promise<void>
  onSetDefault: (id: string) => Promise<void>
}

const ADDRESS_FIELDS: { name: keyof AddressFormData; label: string; required: boolean }[] = [
  { name: 'firstName', label: 'First Name', required: true },
  { name: 'lastName', label: 'Last Name', required: true },
  { name: 'email', label: 'Email', required: true },
  { name: 'phone', label: 'Phone', required: true },
  { name: 'addressLine1', label: 'Street Address', required: true },
  { name: 'addressLine2', label: 'Apartment, Suite, etc.', required: false },
  { name: 'city', label: 'City', required: true },
  { name: 'state', label: 'State / Province', required: true },
  { name: 'postalCode', label: 'Postal Code', required: true },
  { name: 'country', label: 'Country', required: true },
]

export const AddressSection = ({ addresses, onAdd, onDelete, onSetDefault }: Props) => {
  const [isAdding, setIsAdding] = useState(false)
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddressFormData>({ resolver: zodResolver(addressSchema) })

  const save = handleSubmit(async (data) => {
    await onAdd(data)
    reset()
    setIsAdding(false)
  })

  const confirmDelete = (id: string) =>
    Alert.alert('Delete address?', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => onDelete(id) },
    ])

  return (
    <Card className="gap-4">
      <View className="flex-row items-center justify-between">
        <Text className="text-lg font-bold text-primary">Saved Addresses</Text>
        {!isAdding && (
          <Pressable onPress={() => setIsAdding(true)} accessibilityRole="button">
            <Text className="font-semibold text-brand">Add Address</Text>
          </Pressable>
        )}
      </View>

      {isAdding && (
        <View className="gap-4 rounded-lg bg-surface p-4">
          {ADDRESS_FIELDS.map((field) => (
            <Controller
              key={field.name}
              control={control}
              name={field.name}
              render={({ field: { value, onChange, onBlur } }) => (
                <Field
                  label={field.label}
                  value={value ?? ''}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  required={field.required}
                  error={errors[field.name]?.message}
                  autoCapitalize={field.name === 'email' ? 'none' : 'words'}
                />
              )}
            />
          ))}
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Button label={isSubmitting ? 'Adding...' : 'Add Address'} disabled={isSubmitting} onPress={save} />
            </View>
            <View className="flex-1">
              <Button
                label="Cancel"
                variant="outline"
                onPress={() => {
                  reset()
                  setIsAdding(false)
                }}
              />
            </View>
          </View>
        </View>
      )}

      {addresses.length === 0 && !isAdding && (
        <Text className="text-tertiary">No saved addresses yet</Text>
      )}

      {addresses.map((address) => (
        <View key={address.id} className="gap-1 rounded-lg border border-line p-4">
          <View className="flex-row items-start justify-between gap-2">
            <Text className="flex-1 font-semibold text-primary">
              {address.firstName} {address.lastName}
            </Text>
            {address.isDefault && (
              <View className="flex-row items-center gap-1 rounded-full bg-green-100 px-2 py-1">
                <Check size={12} color="#15803d" />
                <Text className="text-xs text-green-700">Default</Text>
              </View>
            )}
          </View>
          <Text className="text-sm text-secondary">{address.addressLine1}</Text>
          {address.addressLine2 ? <Text className="text-sm text-secondary">{address.addressLine2}</Text> : null}
          <Text className="text-sm text-secondary">
            {address.city}, {address.state} {address.postalCode}
          </Text>
          <Text className="text-sm text-secondary">{address.country}</Text>

          <View className="mt-2 flex-row items-center gap-4 border-t border-line pt-3">
            {!address.isDefault && (
              <Pressable onPress={() => onSetDefault(address.id)} accessibilityRole="button">
                <Text className="text-sm font-semibold text-brand">Set Default</Text>
              </Pressable>
            )}
            <Pressable
              onPress={() => confirmDelete(address.id)}
              accessibilityRole="button"
              accessibilityLabel="Delete address"
            >
              <Trash2 size={18} color="#dc2626" />
            </Pressable>
          </View>
        </View>
      ))}
    </Card>
  )
}