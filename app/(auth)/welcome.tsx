import Button from '@/components/Button'
import Typo from '@/components/Typo'
import { WelcomeCarousel } from '@/components/WelcomeCarousel'
import { colors } from '@/constants/theme'
import { scale, verticalScale } from '@/utils/styling'
import { useRouter } from 'expo-router'
import { StatusBar, StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Welcome = () => {
  const router = useRouter()
  return (
    <SafeAreaView>
      <StatusBar barStyle={"dark-content"} />
      <View style={styles.container}>
        <View style={{alignItems: 'center', marginTop: verticalScale(24)}}>
          <Typo fontWeight={"700"} size={24}>
            Diaryof
          </Typo>
        </View>
        <View style={styles.carouselContainer}>
          <WelcomeCarousel />
        </View>

        <View style={styles.buttonContainer}>
          <Button onPress={()=>router.push("/(auth)/(signup)/enter-detail")}>
            <Typo color={colors.white}>
              Get Started
            </Typo>
          </Button>
          <Button type='light' onPress={()=>router.push("/(auth)/signin")}>
            <Typo color={colors.primary}>
              Sign in
            </Typo>
          </Button>
        </View>
      </View>
    </SafeAreaView>
  )
}

export default Welcome

const styles = StyleSheet.create({
  carouselContainer: { paddingVertical: verticalScale(24) },
  container: { justifyContent: 'space-between', height: "100%", paddingVertical: verticalScale(16) },
  buttonContainer: { padding: scale(16), gap: scale(12) }
})