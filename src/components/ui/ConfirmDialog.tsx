// src/components/ui/ConfirmDialog.tsx

import { AlertCircle } from 'lucide-react-native'
import { Modal, Pressable, Text, View } from 'react-native'
import { Button } from './Button'

interface ConfirmDialogProps {
  isOpen: boolean
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  isDangerous?: boolean
  isLoading?: boolean
  onConfirm: () => void | Promise<void>
  onCancel: () => void
}

// Mobile counterpart of the web ConfirmDialog: same props, same behaviour.
// Android's back button calls onCancel, as Escape does on the web.
export const ConfirmDialog = ({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDangerous = false,
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => {
  const iconColor = isDangerous ? '#dc2626' : '#d97706'

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCancel}
    >
      {/* Overlay: tapping outside cancels, as on the web */}
      <Pressable className="flex-1 items-center justify-center bg-black/50 p-4" onPress={onCancel}>
        <Pressable
          onPress={() => {}}
          accessibilityRole="alert"
          className="w-full max-w-md gap-4 rounded-xl border border-line bg-page p-6"
        >
          <View
            className={`h-12 w-12 items-center justify-center rounded-full ${
              isDangerous ? 'bg-red-100' : 'bg-amber-100'
            }`}
          >
            <AlertCircle size={24} color={iconColor} />
          </View>

          <View className="gap-2">
            <Text className="text-lg font-bold text-primary">{title}</Text>
            <Text className="text-sm text-tertiary">{message}</Text>
          </View>

          <View className="flex-row gap-3 pt-2">
            <View className="flex-1">
              <Button label={cancelText} variant="outline" onPress={onCancel} disabled={isLoading} />
            </View>
            <Pressable
              onPress={() => {
                void onConfirm()
              }}
              disabled={isLoading}
              accessibilityRole="button"
              className={`flex-1 items-center justify-center rounded-md px-4 py-2 ${
                isDangerous ? 'bg-red-600' : 'bg-brand'
              } ${isLoading ? 'opacity-50' : ''}`}
            >
              <Text className="text-base font-medium text-white">
                {isLoading ? 'Processing...' : confirmText}
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  )
}

export default ConfirmDialog