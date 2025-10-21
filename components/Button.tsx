import { colors, radius } from '@/constants/theme'
import type { ButtonProps } from '@/types'
import { scale, verticalScale } from '@/utils/styling'
import { StyleSheet, TouchableOpacity } from 'react-native'
import Loading from './Loading'

const Button = ({ style, onPress, children, loading = false, type="default" }: ButtonProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, styles[type], style]}>
      {!loading ? children : <Loading color={colors.white} />}
    </TouchableOpacity>
  )
}

export default Button

const styles = StyleSheet.create({
  button: {
    borderRadius: radius._10,
    borderCurve: 'continuous',
    height: verticalScale(54),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: scale(24),
  },
  default:{
    backgroundColor: colors.primary,
  },
  secondary:{
    backgroundColor: colors.secondary,
  },
  light:{
    backgroundColor: colors.primaryLight,
  },
  google:{
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.neutral200,
    flexDirection: 'row',
    gap: scale(12),
  }
})
