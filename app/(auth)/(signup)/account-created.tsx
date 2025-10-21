import Button from '@/components/Button'
import Typo from '@/components/Typo'
import { colors, radius, spacingX, spacingY } from '@/constants/theme'
import { scale, verticalScale } from '@/utils/styling'
import { CheckCircleIcon, PackageIcon } from 'phosphor-react-native'
import { useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const AccountCreated = () => {
  const [loading] = useState(false)

  const handleGetStarted = () => {
    console.log('Navigate to main app')
    // router.replace('/(main)') or similar
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Illustration */}
        <View style={styles.illustrationContainer}>
          {/* Main Icon - Package/Gift Box */}
          <View style={styles.iconBox}>
            <PackageIcon size={scale(80)} color={colors.primary} weight="duotone" />
            <View style={styles.checkBadge}>
              <CheckCircleIcon size={scale(40)} color={colors.green} weight="fill" />
            </View>
          </View>
        </View>

        {/* Success Message */}
        <View style={styles.messageContainer}>
          <Typo size={24} fontWeight="700" color={colors.text} style={styles.title}>
            Congratulation!
          </Typo>
          <Typo size={14} fontWeight="400" color={colors.neutral500} style={styles.subtitle}>
            your account is complete, please enjoy the best menu from us.
          </Typo>
        </View>

        {/* Get Started Button */}
        <Button onPress={handleGetStarted} loading={loading} style={styles.button}>
          <Typo size={16} fontWeight="600" color={colors.white}>
            Get Started
          </Typo>
        </Button>
      </View>
    </SafeAreaView>
  )
}

export default AccountCreated

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacingX._20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustrationContainer: {
    marginBottom: spacingY._60,
    alignItems: 'center',
    position: 'relative',
    width: scale(200),
    height: verticalScale(200),
    justifyContent: 'center',
  },
  iconBox: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkBadge: {
    position: 'absolute',
    bottom: -scale(10),
    right: -scale(10),
    backgroundColor: colors.white,
    borderRadius: radius.full,
  },
  sparkleTopLeft: {
    position: 'absolute',
    top: scale(20),
    left: scale(10),
  },
  sparkleTopRight: {
    position: 'absolute',
    top: scale(20),
    right: scale(10),
  },
  sparkleBottomLeft: {
    position: 'absolute',
    bottom: scale(40),
    left: scale(20),
  },
  sparkleBottomRight: {
    position: 'absolute',
    bottom: scale(40),
    right: scale(20),
  },
  messageContainer: {
    alignItems: 'center',
    marginBottom: spacingY._50,
    paddingHorizontal: spacingX._30,
  },
  title: {
    textAlign: 'center',
    marginBottom: spacingY._12,
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: verticalScale(22),
  },
  button: {
    width: '100%',
  },
})