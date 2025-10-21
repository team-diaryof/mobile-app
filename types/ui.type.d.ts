import { TextInputProps, TextProps, TextStyle, TouchableOpacityProps, ViewStyle } from "react-native"

export interface TypoProps {
  size?: number
  color?: string
  fontWeight?: TextStyle['fontWeight']
  children: any | null
  style?: TextStyle
  textProps?: TextProps
}

export interface InputProps extends TextInputProps {
  icon?: React.ReactNode
  containerStyle?: ViewStyle
  inputStyle?: TextStyle
  inputRef?: React.RefObject<TextInput>
}

export interface ButtonProps extends TouchableOpacityProps {
  style?: ViewStyle
  onPress?: () => void
  loading?: boolean
  type?: "default" | "secondary" | "light" | "google"
  children?: React.ReactNode
}

export interface BackButtonProps {
  style?: ViewStyle
  color?: string
  iconSize?: number
}