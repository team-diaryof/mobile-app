import { colors } from '@/constants/theme'
import type { TypoProps } from '@/types'
import { verticalScale } from '@/utils/styling'
import { Text, type TextStyle } from 'react-native'

const Typo = ({
  size = 15,
  color = colors.text,
  fontWeight = '500',
  children,
  style,
  textProps = {},
}: TypoProps) => {
  const textStyle: TextStyle = {
    fontSize: verticalScale(size),
    color,
    fontWeight,
  }
  return (
    <Text style={[textStyle, style]} {...textProps}>
      {children}
    </Text>
  )
}

export default Typo
