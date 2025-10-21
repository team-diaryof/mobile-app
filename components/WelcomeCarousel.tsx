import { colors, radius } from '@/constants/theme';
import { scale, verticalScale } from '@/utils/styling';
import React from 'react';
import { Dimensions, Image, StyleSheet, View } from 'react-native';
import Animated, {
    interpolate,
    SharedValue,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
} from 'react-native-reanimated';
import Typo from './Typo';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const slides = [
    {
        image: "https://picsum.photos/seed/1/800/600",
        title: "All your memories",
        description: "Log your day to day life and cherish every moment.",
    },
    {
        image: "https://picsum.photos/seed/2/800/600",
        title: "Private & Secure",
        description: "Your diary stays yours with secure local-first storage.",
    },
    {
        image: "https://picsum.photos/seed/3/800/600",
        title: "Beautiful Insights",
        description: "See patterns and highlights from your entries over time.",
    },
];

type Slide = {
    image: string;
    title: string;
    description: string;
};


const PaginationDot = ({ index, scrollX }: { index: number; scrollX: SharedValue<number> }) => {
    const animatedStyle = useAnimatedStyle(() => {
        const inputRange = [(index - 1) * SCREEN_WIDTH, index * SCREEN_WIDTH, (index + 1) * SCREEN_WIDTH];
        const dotWidth = interpolate(scrollX.value, inputRange, [8, 20, 8]);
        const opacity = interpolate(scrollX.value, inputRange, [0.3, 1, 0.3]);

        return { width: dotWidth, opacity };
    });

    return <Animated.View style={[styles.dot, animatedStyle]} />;
};

export const WelcomeCarousel: React.FC= () => {
    const scrollX = useSharedValue(0);

    const onScroll = useAnimatedScrollHandler({
        onScroll: (e) => {
            scrollX.value = e.contentOffset.x;
        },
    });

    return (
        <View style={styles.wrapper}>
            <Animated.ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={onScroll}
                scrollEventThrottle={16}
            >
                {slides.map((slide, index) => (
                    <View key={index} style={styles.slide}>
                        <View style={styles.imageContainer}>
                            <Image source={{ uri: slide.image }} style={styles.image} />
                        </View>
                        <View style={styles.textSlide}>
                            <Typo size={24} fontWeight="700" style={{ textAlign: 'center', maxWidth:scale(250) }}>
                                {slide.title}
                            </Typo>
                            <Typo color={colors.neutral500} size={14} fontWeight="400" style={{ textAlign: 'center', maxWidth:scale(200) }}>
                                {slide.description}
                            </Typo>
                        </View>
                    </View>
                ))}
            </Animated.ScrollView>

            <View style={styles.pagination}>
                {slides.map((_, index) => (
                    <PaginationDot key={index} index={index} scrollX={scrollX} />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        overflow: 'hidden',
    },
    slide: {
        width: SCREEN_WIDTH,
        gap: verticalScale(16),
    },
    imageContainer: {
        alignItems: 'center',
        width: SCREEN_WIDTH * 0.8,
        alignSelf: 'center',
        resizeMode: 'cover',
        borderWidth: 1,
        borderColor: colors.neutral300,
        padding: scale(8),
        borderRadius: radius.full,

    },
    image: {
        aspectRatio: 1,
        width: '100%',
        borderRadius: radius.full,
        
    },
    textSlide: {
        width: SCREEN_WIDTH,
        paddingHorizontal: scale(16),
        paddingVertical: scale(8),
        alignItems: 'center',
        gap: scale(8),
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 8,
        paddingVertical: 15,
    },
    dot: {
        height: 8,
        borderRadius: 4,
        backgroundColor: '#333',
    },
});