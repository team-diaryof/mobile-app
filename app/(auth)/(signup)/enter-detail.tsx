import BackButton from '@/components/BackButton'
import Button from '@/components/Button'
import Input from '@/components/Input'
import Typo from '@/components/Typo'
import { colors, spacingX, spacingY } from '@/constants/theme'
import { scale, verticalScale } from '@/utils/styling'
import { useRouter } from 'expo-router'
import { EnvelopeSimple, EyeIcon, EyeSlashIcon, LockIcon, User } from 'phosphor-react-native'
import { useState } from 'react'
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const EnterDetail = () => {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading] = useState(false)

  const handleRegister = () => {
    console.log('Register with:', name, email, password)
    router.push('/(auth)/(signup)/email-verification')
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Back Button */}
        <BackButton color={colors.text} />

        {/* Header */}
        <View style={styles.header}>
          <Typo size={28} fontWeight="700" color={colors.text}>
            Sign Up
          </Typo>
          <Typo size={15} fontWeight="400" color={colors.neutral500} style={styles.subtitle}>
            Create account and choose favorite menu
          </Typo>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Name */}
          <View style={styles.inputGroup}>
            <Typo size={15} fontWeight="600" color={colors.text}>
              Name
            </Typo>
            <Input
              placeholder="Your name"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              icon={<User size={verticalScale(20)} color={colors.neutral400} />}
            />
          </View>

          {/* Email */}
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

          {/* Password */}
          <View style={styles.inputGroup}>
            <Typo size={15} fontWeight="600" color={colors.text}>
              Password
            </Typo>
            <Input
              placeholder="Your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              icon={<LockIcon size={verticalScale(20)} color={colors.neutral400} />}
            />
            <TouchableOpacity style={styles.eyeIcon} onPress={() => setShowPassword(!showPassword)}>
              {showPassword ? (
                <EyeIcon size={verticalScale(20)} color={colors.neutral400} />
              ) : (
                <EyeSlashIcon size={verticalScale(20)} color={colors.neutral400} />
              )}
            </TouchableOpacity>
          </View>

          {/* Register Button */}
          <Button onPress={handleRegister} loading={loading} style={styles.registerButton}>
            <Typo size={16} fontWeight="600" color={colors.white}>
              Register
            </Typo>
          </Button>

          {/* Footer link */}
          <View style={styles.signinContainer}>
            <Typo size={14} fontWeight="400" color={colors.neutral500}>
              Have an account?{' '}
            </Typo>
            <TouchableOpacity onPress={() => router.push('/(auth)/signin')}>
              <Typo size={14} fontWeight="600" color={colors.primary}>
                Sign In
              </Typo>
            </TouchableOpacity>
          </View>

          {/* Terms */}
          <View style={styles.termsContainer}>
            <Typo size={12} fontWeight="400" color={colors.neutral500} style={{ textAlign: 'center' }}>
              By clicking Register, you agree to our
            </Typo>
            <TouchableOpacity>
              <Typo size={12} fontWeight="700" color={colors.primary} style={{ textAlign: 'center' }}>
                Terms and Data Policy.
              </Typo>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default EnterDetail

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
    padding: scale(5),
  },
  registerButton: {
    marginTop: spacingY._5,
  },
  signinContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  termsContainer: {
    alignItems: 'center',
    gap: spacingY._5,
    marginTop: spacingY._10,
  },
})