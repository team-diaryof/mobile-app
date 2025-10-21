import BackButton from '@/components/BackButton'
import Button from '@/components/Button'
import Typo from '@/components/Typo'
import { colors, radius, spacingX, spacingY } from '@/constants/theme'
import { scale, verticalScale } from '@/utils/styling'
import { useRouter } from 'expo-router'
import { useRef, useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const EmailVerification = () => {
  const [code, setCode] = useState(['', '', '', ''])
  const [loading] = useState(false)
  const inputRefs = useRef<(TextInput | null)[]>([])
  const router = useRouter()

  // Email to display (could come from navigation params)
  const email = 'rifqyauxx@gmail.com'

  const handleCodeChange = (value: string, index: number) => {
    if (value.length > 1) return // Only allow single digit

    const newCode = [...code]
    newCode[index] = value
    setCode(newCode)

    // Auto-focus next input
    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyPress = (index: number) => {
    // Focus previous input on backspace if current is empty
    if (code[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleContinue = () => {
    const fullCode = code.join('')
    console.log('Verification code:', fullCode)
    router.push('/(auth)/(signup)/account-created')
    // Navigate to next screen or verify
  }

  const handleResend = () => {
    console.log('Resend verification code')
    setCode(['', '', '', ''])
    inputRefs.current[0]?.focus()
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardView} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Back Button */}
          <BackButton color={colors.text} />

          {/* Header */}
          <View style={styles.header}>
            <Typo size={22} fontWeight="700" color={colors.text} style={{ textAlign: 'center' }}>
              Verification Email
            </Typo>
            <Typo size={14} fontWeight="400" color={colors.neutral500} style={styles.subtitle}>
              Please enter the code we just sent to email
            </Typo>
            <Typo size={14} fontWeight="600" color={colors.text} style={styles.email}>
              {email}
            </Typo>
          </View>

          {/* OTP Input Boxes */}
          <View style={styles.otpContainer}>
            {code.map((digit, index) => (
              <View key={index} style={styles.otpBox}>
                <TextInput
                  ref={(ref) => {
                    inputRefs.current[index] = ref
                  }}
                  style={styles.otpInput}
                  value={digit}
                  onChangeText={(value) => handleCodeChange(value, index)}
                  onKeyPress={({ nativeEvent }) => {
                    if (nativeEvent.key === 'Backspace') {
                      handleKeyPress(index)
                    }
                  }}
                  keyboardType="number-pad"
                  maxLength={1}
                  selectTextOnFocus
                />
              </View>
            ))}
          </View>

          {/* Resend Link */}
          <View style={styles.resendContainer}>
            <Typo size={13} fontWeight="400" color={colors.neutral500}>
              If you didn&apos;t receive a code?{' '}
            </Typo>
            <TouchableOpacity onPress={handleResend}>
              <Typo size={13} fontWeight="600" color={colors.primary}>
                Resend
              </Typo>
            </TouchableOpacity>
          </View>

          {/* Continue Button */}
          <Button onPress={handleContinue} loading={loading} style={styles.continueButton}>
            <Typo size={16} fontWeight="600" color={colors.white}>
              Continue
            </Typo>
          </Button>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default EmailVerification

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacingX._20,
    paddingBottom: spacingY._40,
  },
  header: {
    alignItems: 'center',
    marginTop: spacingY._30,
    marginBottom: spacingY._40,
    gap: spacingY._10,
  },
  subtitle: {
    textAlign: 'center',
    marginTop: spacingY._5,
  },
  email: {
    textAlign: 'center',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacingX._15,
    marginBottom: spacingY._20,
  },
  otpBox: {
    width: scale(60),
    height: verticalScale(60),
    borderWidth: 2,
    borderColor: colors.neutral300,
    borderRadius: radius._12,
    borderCurve: 'continuous',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  otpInput: {
    fontSize: verticalScale(28),
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    width: '100%',
    height: '100%',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacingY._25,
  },
  continueButton: {
    marginBottom: spacingY._30,
  },
})