import { colors, spacingY } from '@/constants/theme'
import type { BackButtonProps } from '@/types'
import { verticalScale } from '@/utils/styling'
import { useRouter } from 'expo-router'
import { ArrowLeftIcon } from 'phosphor-react-native'
import { StyleSheet, TouchableOpacity } from 'react-native'
const BackButton = ({
    style,
    iconSize = 26,
    color = colors.white,
}: BackButtonProps) => {
    const router = useRouter()


    return (
        <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.button, style]}
        >
            <ArrowLeftIcon size={verticalScale(iconSize)} color={color} weight="bold" />
        </TouchableOpacity>
    )
}

export default BackButton

const styles = StyleSheet.create({
    button: {
        paddingVertical: spacingY._20,
        // backgroundColor:"red"
    },
})
