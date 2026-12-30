// src/features/auth/components/ForgotPasswordForm.tsx

import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Text, View } from 'react-native'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { useAuth } from '../hooks/useAuth'
import { forgotPasswordSchema, type ForgotPasswordFormData } from '../utils/validators'

export const ForgotPasswordForm = () => {
  const { requestPasswordReset } = useAuth()
  const [sent, setSent] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  const submit = handleSubmit(async ({ email }) => {
    await requestPasswordReset(email)
    setSent(true)
  })

  if (sent) {
    return (
      <View className="gap-2 rounded-lg border border-line bg-surface p-4">
        <Text className="text-base font-semibold text-primary">Check your email</Text>
        <Text className="text-sm text-secondary">
          If an account exists for that address, a password reset link has been sent.
        </Text>
      </View>
    )
  }

  return (
    <View className="gap-5">
      <Text className="text-sm text-tertiary">
        Enter your email address and we'll send you a link to reset your password.
      </Text>

      <Controller
        control={control}
        name="email"
        render={({ field: { value, onChange, onBlur } }) => (
          <Field
            label="Email Address"
            required
            placeholder="you@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.email?.message}
          />
        )}
      />

      <Button
        label={isSubmitting ? 'Sending...' : 'Send Reset Link'}
        size="lg"
        disabled={isSubmitting}
        onPress={submit}
      />
    </View>
  )
}