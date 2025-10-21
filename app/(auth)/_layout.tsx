import { colors } from '@/constants/theme'
import useAuthStore from '@/store/authStore'
import { Stack, useRouter } from 'expo-router'
import { useEffect } from 'react'
import { ActivityIndicator, StatusBar, View } from 'react-native'

export default function AuthGroupLayout() {
  const { authStatus } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (authStatus === 'authenticated') {
        router.replace('/(main)/profile')
    }
  }, [authStatus, router])
  if (authStatus === 'loading') {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <StatusBar barStyle={"dark-content"} />
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    )
  }
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="signin" />
    </Stack>
  )
}
