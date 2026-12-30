// src/components/layout/AppFooter.tsx

import { Text, View } from 'react-native'

const footerGroups = [
  { title: 'Shop', links: ['All Products', 'Featured', 'New Arrivals'] },
  { title: 'Support', links: ['Contact Us', 'FAQs', 'Shipping Info', 'Returns'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms of Service'] },
]

export const AppFooter = () => (
  <View className="mt-10 gap-6 border-t bord\er-line bg-surface px-6 py-8">
    <View className="gap-2">
      <Text className="text-lg font-bold text-primary">🛒 Fallible Shop</Text>
      <Text className="text-sm text-secondary">
        An educational e-commerce platform for learning testing and security concepts.
      </Text>
    </View>

    {footerGroups.map((group) => (
      <View key={group.title} className="gap-2">
        <Text className="text-base font-semibold text-primary">{group.title}</Text>
        {group.links.map((link) => (
          <Text key={link} className="text-sm text-tertiary">
            {link}
          </Text>
        ))}
      </View>
    ))}

    <Text className="text-xs text-tertiary">
      © 2026 Fallible Shop. Educational purposes only.
    </Text>
  </View>
)