// src/app/(protected)/checkout.tsx

import { Redirect, useLocalSearchParams, useRouter } from 'expo-router'
import { useState } from 'react'
import { Alert, ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { AppHeader } from '@/components/layout'
import { useCart } from '@/features/cart'
import { PaymentStep } from '@/features/checkout/components/PaymentStep'
import { ProgressSteps } from '@/features/checkout/components/ProgressSteps'
import { ReviewStep } from '@/features/checkout/components/ReviewStep'
import { ShippingStep } from '@/features/checkout/components/ShippingStep'
import { useCheckoutStore } from '@/features/checkout/store'
import type { CheckoutStep, PaymentMethod } from '@/features/checkout/types'
import { createOrder } from '@/features/orders'
import { ROUTES } from '@/routes'

const STEPS: readonly CheckoutStep[] = ['shipping', 'payment', 'review']

const isCheckoutStep = (value: string | undefined): value is CheckoutStep =>
  STEPS.includes(value as CheckoutStep)

const CheckoutScreen = () => {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { step: stepParam } = useLocalSearchParams<{ step?: string }>()

  const { items, subtotal, tax, discount, couponCode, clearCart } = useCart()
  const {
    shippingAddress,
    shippingMethod,
    paymentMethod,
    cardDetails,
    setShippingAddress,
    setShippingMethod,
    setPaymentMethod,
    setCardDetails,
    resetCheckout,
  } = useCheckoutStore()

  const [isPlacingOrder, setIsPlacingOrder] = useState(false)
  // State, not a ref: once set, the screen renders nothing and the empty-cart guard stays off
  const [orderPlaced, setOrderPlaced] = useState(false)

  // The step comes from the URL. Each step is a pushed entry, so back returns to the previous step.
  const requested: CheckoutStep = isCheckoutStep(stepParam) ? stepParam : 'shipping'

  // A step is only shown when the data for the earlier steps exists
  const step: CheckoutStep = (() => {
    if (!shippingAddress || !shippingMethod) return 'shipping'
    if (requested === 'shipping') return 'shipping'
    if (!paymentMethod) return 'payment'
    return requested
  })()

  const goToStep = (next: CheckoutStep) => {
    router.push({ pathname: ROUTES.CHECKOUT, params: { step: next } })
  }

  const handlePlaceOrder = async () => {
    if (isPlacingOrder || !shippingAddress || !shippingMethod || !paymentMethod) return

    setIsPlacingOrder(true)
    try {
      // Simulated processing, as on the web. Replace with the API call when Laravel is ready.
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const order = await createOrder({
        items,
        shippingAddress,
        shippingMethod,
        paymentMethod,
        subtotal,
        shipping: shippingMethod.price,
        tax,
        discount,
        couponCode: couponCode ?? undefined,
      })

      // Set first, so the empty-cart guard stays off while the cart is cleared
      setOrderPlaced(true)
      router.replace({ pathname: ROUTES.ORDER_CONFIRMATION, params: { orderId: order.id } })
      clearCart()
      resetCheckout()
    } catch {
      setIsPlacingOrder(false)
      Alert.alert('Could not place order', 'Please try again.')
    }
  }

  // After an order, the confirmation screen takes over
  if (orderPlaced) return null

  // Empty cart with no order in progress: back to the cart
  if (items.length === 0) return <Redirect href={ROUTES.CART} />

  return (
    <View className="flex-1 page-background">
      <AppHeader title="Checkout" canGoBack={router.canGoBack()} />

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: insets.bottom + 48 }}>
        <ProgressSteps currentStep={step} />

        {step === 'shipping' && (
          <ShippingStep
            initialAddress={shippingAddress}
            selectedMethod={shippingMethod}
            onSelectMethod={setShippingMethod}
            onContinue={(address) => {
              setShippingAddress(address)
              goToStep('payment')
            }}
          />
        )}

        {step === 'payment' && (
          <PaymentStep
            initialMethod={paymentMethod}
            initialCard={cardDetails}
            onContinue={(method: PaymentMethod, card) => {
              setPaymentMethod(method)
              setCardDetails(method === 'card' && card ? card : null)
              goToStep('review')
            }}
          />
        )}

        {step === 'review' && shippingAddress && shippingMethod && paymentMethod && (
          <ReviewStep
            items={items}
            subtotal={subtotal}
            tax={tax}
            discount={discount}
            shippingAddress={shippingAddress}
            shippingMethod={shippingMethod}
            paymentMethod={paymentMethod}
            isProcessing={isPlacingOrder}
            onPlaceOrder={handlePlaceOrder}
          />
        )}
      </ScrollView>
    </View>
  )
}

export default CheckoutScreen