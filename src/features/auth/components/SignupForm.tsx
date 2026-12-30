// src/features/auth/components/SignupForm.tsx

import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'expo-router'
import { CheckSquare, Square } from 'lucide-react-native'
import { useEffect } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Pressable, Text, View } from 'react-native'
import { Button } from '@/components/ui/Button'
import { Field } from '@/components/ui/Field'
import { ROUTES } from '@/routes'
import { useAuth } from '../hooks/useAuth'
import { signupSchema, type SignupFormData } from '../utils/validators'
import { OAuthButtons } from './OAuthButtons'
import { PasswordField } from './PasswordField'

type Props = { onSuccess: () => void }

const TEXT_FIELDS: {
  name: 'firstName' | 'lastName' | 'email' | 'phone'
  label: string
  required: boolean
  keyboardType?: 'email-address' | 'phone-pad'
}[] = [
  { name: 'firstName', label: 'First Name', required: true },
  { name: 'lastName', label: 'Last Name', required: true },
  { name: 'email', label: 'Email Address', required: true, keyboardType: 'email-address' },
  { name: 'phone', label: 'Phone (optional)', required: false, keyboardType: 'phone-pad' },
]

export const SignupForm = ({ onSuccess }: Props) => {
  const router = useRouter()
  const { signup, error, isLoading, clearError } = useAuth()

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      passwordConfirmation: '',
      agreeToTerms: false,
    },
  })

  useEffect(() => {
    clearError()
  }, [clearError])

  const submit = handleSubmit(async (data) => {
    const ok = await signup(data)
    if (ok) onSuccess()
  })

  return (
    <View className="gap-5">
      {TEXT_FIELDS.map((field) => (
        <Controller
          key={field.name}
          control={control}
          name={field.name}
          render={({ field: { value, onChange, onBlur } }) => (
            <Field
              label={field.label}
              required={field.required}
              keyboardType={field.keyboardType}
              autoCapitalize={field.name === 'email' ? 'none' : 'words'}
              value={value ?? ''}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors[field.name]?.message}
            />
          )}
        />
      ))}

      <Controller
        control={control}
        name="password"
        render={({ field: { value, onChange, onBlur } }) => (
          <PasswordField
            label="Password"
            required
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.password?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="passwordConfirmation"
        render={({ field: { value, onChange, onBlur } }) => (
          <PasswordField
            label="Confirm Password"
            required
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.passwordConfirmation?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="agreeToTerms"
        render={({ field: { value, onChange } }) => (
          <View className="gap-1">
            <Pressable
              onPress={() => onChange(!value)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: value }}
              className="flex-row items-start gap-3"
            >
              {value ? (
                <CheckSquare size={20} color="#2563eb" />
              ) : (
                <Square size={20} color="#6b7280" />
              )}
              <Text className="flex-1 text-sm text-secondary">
                I agree to the Terms of Service and Privacy Policy
              </Text>
            </Pressable>
            {errors.agreeToTerms && (
              <Text className="input-text-error">{errors.agreeToTerms.message}</Text>
            )}
          </View>
        )}
      />

      {error && (
        <View className="rounded-lg bg-red-50 p-3">
          <Text className="text-sm text-red-700">{error}</Text>
        </View>
      )}

      <Button
        label={isLoading ? 'Creating Account...' : 'Create Account'}
        size="lg"
        disabled={isLoading}
        onPress={submit}
      />

      <OAuthButtons onSuccess={onSuccess} />

      <Text className="text-center text-sm text-tertiary">
        Already have an account?{' '}
        <Text onPress={() => router.navigate(ROUTES.LOGIN)} className="font-medium text-brand">
          Sign in
        </Text>
      </Text>
    </View>
  )
}