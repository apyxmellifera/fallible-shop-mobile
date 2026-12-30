// src/features/auth/components/LoginForm.tsx

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'expo-router'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Pressable, Text, View } from 'react-native'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { ROUTES } from '@/routes'
import { DEMO_CREDENTIALS } from '../constants'
import { useAuth } from '../hooks/useAuth'
import { loginSchema, type LoginFormData } from '../utils/validators'
import { OAuthButtons } from './OAuthButtons'
import { PasswordField } from './PasswordField'

type Props = { onSuccess: () => void }

export const LoginForm = ({ onSuccess }: Props) => {
  const router = useRouter()
  const { login, error, isLoading, clearError } = useAuth()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  // Drop any error left over from a previous attempt
  useEffect(() => {
    clearError()
  }, [clearError])

  const submit = handleSubmit(async (data) => {
    const ok = await login(data)
    if (ok) onSuccess()
  })

  return (
    <View className="gap-5">
      <View className="gap-1 rounded-lg border border-line bg-surface p-3">
        <Text className="text-sm font-semibold text-primary">Demo account</Text>
        <Text className="text-sm text-secondary">Email: {DEMO_CREDENTIALS.email}</Text>
        <Text className="text-sm text-secondary">Password: {DEMO_CREDENTIALS.password}</Text>
      </View>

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
            autoComplete="email"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.email?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field: { value, onChange, onBlur } }) => (
          <PasswordField
            label="Password"
            required
            placeholder="••••••••"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.password?.message}
          />
        )}
      />

      <Pressable
        onPress={() => router.navigate(ROUTES.FORGOT_PASSWORD)}
        accessibilityRole="link"
        className="self-end"
      >
        <Text className="text-sm font-medium text-brand">Forgot password?</Text>
      </Pressable>

      {error && (
        <View className="rounded-lg bg-red-50 p-3">
          <Text className="text-sm text-red-700">{error}</Text>
        </View>
      )}

      <Button
        label={isLoading ? 'Logging in...' : 'Log In'}
        size="lg"
        disabled={isLoading}
        onPress={submit}
      />

      <OAuthButtons onSuccess={onSuccess} />

      <Text className="text-center text-sm text-tertiary">
        Don't have an account?{' '}
        <Text
          onPress={() => router.navigate(ROUTES.SIGNUP)}
          className="font-medium text-brand"
        >
          Sign up
        </Text>
      </Text>
    </View>
  )
}