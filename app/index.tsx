import { colors } from '@/constants/theme';
import useAuthStore from '@/store/authStore';
import { Redirect } from 'expo-router';
import { StatusBar, StyleSheet, View } from 'react-native';
import Animated, { FadeInUp } from "react-native-reanimated";
const SplashScreen = () => {
  const { authStatus, updatedAuthStatus } = useAuthStore()
  setTimeout(()=>{
    updatedAuthStatus('unauthenticated')
  }, 5000)

  if (authStatus === 'loading') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle={"light-content"} />
        <Animated.Image
          source={require('../assets/images/logo-lg.png')}
          entering={FadeInUp.duration(500).springify()}
          style={styles.logo}
          resizeMode={"contain"}
        />
      </View>
    )
  }

  if (authStatus === 'authenticated') {
    return <Redirect href="/(main)/profile" />
  }

  if (authStatus === 'unauthenticated') {
    return <Redirect href="/(auth)/welcome" />
  }
}

export default SplashScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.primary,
  },
  logo: {
    height: "33%",
    aspectRatio: 1
  }
})
