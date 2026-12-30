// src/features/checkout/components/ShippingStep.tsx

import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Text, View, type TextInputProps } from 'react-native'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { addressSchema } from '../schemas'
import type { Address, ShippingMethod } from '../types'
import { ShippingMethodSelector } from './ShippingMethodSelector'

const EMPTY_ADDRESS: Address = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  street: '',
  apartment: '',
  city: '',
  state: '',
  postalCode: '',
  country: '',
}

const ADDRESS_FIELDS: {
  name: keyof Address
  label: string
  placeholder: string
  required: boolean
  keyboardType?: TextInputProps['keyboardType']
}[] = [
  { name: 'firstName', label: 'First Name', placeholder: 'John', required: true },
  { name: 'lastName', label: 'Last Name', placeholder: 'Doe', required: true },
  {
    name: 'email',
    label: 'Email',
    placeholder: 'you@example.com',
    required: true,
    keyboardType: 'email-address',
  },
  {
    name: 'phone',
    label: 'Phone',
    placeholder: '+1 (555) 123-4567',
    required: true,
    keyboardType: 'phone-pad',
  },
  { name: 'street', label: 'Street Address', placeholder: '123 Main St', required: true },
  { name: 'apartment', label: 'Apartment, Suite, etc.', placeholder: 'Optional', required: false },
  { name: 'city', label: 'City', placeholder: 'City', required: true },
  { name: 'state', label: 'State', placeholder: 'State', required: true },
  { name: 'postalCode', label: 'Postal Code', placeholder: 'Postal code', required: true },
  { name: 'country', label: 'Country', placeholder: 'Country', required: true },
]

type Props = {
  initialAddress: Address | null
  selectedMethod: ShippingMethod | null
  onSelectMethod: (method: ShippingMethod) => void
  onContinue: (address: Address) => void
}

export const ShippingStep = ({ initialAddress, selectedMethod, onSelectMethod, onContinue }: Props) => {
  const [isSaving, setIsSaving] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Address>({
    resolver: zodResolver(addressSchema),
    defaultValues: initialAddress ?? EMPTY_ADDRESS,
  })

  // One action for the step: validate and save the address, then move on
  const submit = handleSubmit(async (address) => {
    setIsSaving(true)
    // Simulated save, as on the web. Replace with the API call when Laravel is ready.
    await new Promise((resolve) => setTimeout(resolve, 800))
    onContinue(address)
    setIsSaving(false)
  })

  return (
    <View className="gap-6">
      <View className="gap-4">
        <Text className="text-lg font-bold text-primary">Shipping Information</Text>
        {ADDRESS_FIELDS.map((field) => (
          <Controller
            key={field.name}
            control={control}
            name={field.name}
            render={({ field: { value, onChange, onBlur } }) => (
              <Field
                label={field.label}
                placeholder={field.placeholder}
                required={field.required}
                keyboardType={field.keyboardType}
                autoCapitalize={field.name === 'email' ? 'none' : 'words'}
                value={(value as string) ?? ''}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors[field.name]?.message}
              />
            )}
          />
        ))}
      </View>

      <ShippingMethodSelector selected={selectedMethod} onSelect={onSelectMethod} />

      <Button
        label={isSaving ? 'Saving address...' : 'Continue to Payment'}
        size="lg"
        disabled={isSaving || !selectedMethod}
        onPress={() => {
          submit()
        }}
      />
    </View>
  )
}