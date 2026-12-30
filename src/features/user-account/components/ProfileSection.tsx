// src/features/user-account/components/ProfileSection.tsx

import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Pressable, Text, View } from 'react-native'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Field } from '@/components/ui/Field'
import { profileSchema, type ProfileFormData } from '../utils/validators'
import type { Profile } from '../types'

type Props = {
  profile: Profile
  onSave: (profile: Profile) => Promise<void>
}

export const ProfileSection = ({ profile, onSave }: Props) => {
  const [isEditing, setIsEditing] = useState(false)

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: profile,
  })

  const save = handleSubmit(async (data) => {
    await onSave({ ...data, phone: data.phone ?? '' })
    setIsEditing(false)
  })

  const cancel = () => {
    reset(profile)
    setIsEditing(false)
  }

  return (
    <Card className="gap-4">
      <View className="flex-row items-center justify-between">
        <Text className="text-lg font-bold text-primary">Personal Information</Text>
        {!isEditing && (
          <Pressable onPress={() => setIsEditing(true)} accessibilityRole="button">
            <Text className="font-semibold text-brand">Edit</Text>
          </Pressable>
        )}
      </View>

      {(['firstName', 'lastName', 'email', 'phone'] as const).map((name) => (
        <Controller
          key={name}
          control={control}
          name={name}
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label={{ firstName: 'First Name', lastName: 'Last Name', email: 'Email', phone: 'Phone' }[name]}
              value={value ?? ''}
              onChangeText={onChange}
              onBlur={onBlur}
              editable={isEditing}
              keyboardType={name === 'email' ? 'email-address' : name === 'phone' ? 'phone-pad' : 'default'}
              autoCapitalize={name === 'email' ? 'none' : 'words'}
              error={errors[name]?.message}
              required={name !== 'phone'}
            />
          )}
        />
      ))}

      {isEditing && (
        <View className="flex-row gap-3 border-t border-line pt-4">
          <View className="flex-1">
            <Button label={isSubmitting ? 'Saving...' : 'Save'} disabled={isSubmitting} onPress={save} />
          </View>
          <View className="flex-1">
            <Button label="Cancel" variant="outline" onPress={cancel} />
          </View>
        </View>
      )}
    </Card>
  )
}