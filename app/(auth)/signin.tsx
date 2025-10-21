import BackButton from '@/components/BackButton'
import Button from '@/components/Button'
import Input from '@/components/Input'
import Typo from '@/components/Typo'
import { colors, spacingX, spacingY } from '@/constants/theme'
import { scale, verticalScale } from '@/utils/styling'
import { useRouter } from 'expo-router'
import { EnvelopeSimple, EyeIcon, EyeSlashIcon, LockIcon } from 'phosphor-react-native'
import { useState } from 'react'
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Signin = () => {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading] = useState(false)

  const handleSignIn = () => {
    console.log('Sign in with:', email, password)
  }

  const handleGoogleSignIn = () => {
    console.log('Sign in with Google')
  }

  return (
      <SafeAreaView style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Back Button */}
          <BackButton color={colors.text} />

          {/* Header */}
          <View style={styles.header}>
            <Typo size={28} fontWeight="700" color={colors.text}>
              Welcome Back 👋
            </Typo>
            <Typo size={15} fontWeight="400" color={colors.neutral500} style={styles.subtitle}>
              Sign to your account
            </Typo>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Typo size={15} fontWeight="600" color={colors.text}>
                Email
              </Typo>
              <Input
                placeholder="Your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                icon={<EnvelopeSimple size={verticalScale(20)} color={colors.neutral400} />}
              />
            </View>

            <View style={styles.inputGroup}>
              <Typo size={15} fontWeight="600" color={colors.text}>
                Password
              </Typo>
              <Input
                placeholder="Your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                icon={<LockIcon size={verticalScale(20)} color={colors.neutral400} />}
              />
              <TouchableOpacity
                style={styles.eyeIcon}
                onPress={() => setShowPassword(!showPassword)}
                >
                {showPassword ? (
                  <EyeIcon size={verticalScale(20)} color={colors.neutral400} />
                ) : (
                  <EyeSlashIcon size={verticalScale(20)} color={colors.neutral400} />
                )}
              </TouchableOpacity>
            </View>

            {/* Forgot Password Link */}
            <TouchableOpacity onPress={()=>router.push("/(auth)/(forgot-password)/enter-detail")}>
              <Typo size={14} fontWeight="600" color={colors.primary}>
                Forgot Password?
              </Typo>
            </TouchableOpacity>

            {/* Login Button */}
            <Button onPress={handleSignIn} loading={loading} style={styles.loginButton}>
              <Typo size={16} fontWeight="600" color={colors.white}>
                Login
              </Typo>
            </Button>

            <View style={styles.signupContainer}>
              <Typo size={14} fontWeight="400" color={colors.neutral500}>
                Don&apos;t have an account?{' '}
              </Typo>
              <TouchableOpacity onPress={() => router.push('/(auth)/(signup)/enter-detail')}>
                <Typo size={14} fontWeight="600" color={colors.primary}>
                  Sign Up
                </Typo>
              </TouchableOpacity>
            </View>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.divider} />
              <Typo size={13} fontWeight="400" color={colors.neutral400}>
                Or with
              </Typo>
              <View style={styles.divider} />
            </View>

            {/* Social Sign In */}
            <View style={styles.socialButtons}>
              <Button type="google" onPress={handleGoogleSignIn} style={styles.socialButton}>
                <Image source={require('@/assets/images/google-preview.png')} style={{width:scale(22), aspectRatio:1}} />
                <Typo size={15} fontWeight="600" color={colors.text}>
                  Sign in with Google
                </Typo>
              </Button>

            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
  )
}

export default Signin

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollContent: {
    paddingHorizontal: spacingX._20,
    paddingBottom: spacingY._40,
  },
  header: {
    marginBottom: spacingY._35,
  },
  subtitle: {
    marginTop: spacingY._7,
  },
  form: {
    gap: spacingY._20,
  },
  inputGroup: {
    gap: spacingY._7,
  },
  eyeIcon: {
    position: 'absolute',
    right: spacingX._15,
    top: '50%',
    padding:scale(5),
  },
  loginButton: {
    marginTop: spacingY._10,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacingX._12,
    marginVertical: spacingY._10,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: colors.neutral200,
  },
  socialButtons: {
    gap: spacingY._15,
  },
  socialButton: {
    width: '100%',
  },
})