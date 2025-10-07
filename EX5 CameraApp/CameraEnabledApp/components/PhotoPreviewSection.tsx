import { Fontisto } from '@expo/vector-icons';
import { CameraCapturedPicture } from 'expo-camera';
import React, { useRef, useEffect, useState } from 'react';
import { TouchableOpacity, SafeAreaView, Image, StyleSheet, View, Animated, Text, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type FilterType = 'none' | 'bw' | 'retro' | 'vintage';

const { width } = Dimensions.get('window');

const PhotoPreviewSection = ({
    photo,
    handleRetakePhoto
}: {
    photo: CameraCapturedPicture;
    handleRetakePhoto: () => void;
}) => {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const [filter, setFilter] = useState<FilterType>('none');

    useEffect(() => {
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
        }).start();
    }, []);

    const getFilterStyle = () => {
        switch (filter) {
            case 'bw':
                return { filter: 'grayscale(100%)' };
            case 'retro':
                return { filter: 'sepia(0.4) contrast(1.2) brightness(1.1) saturate(1.2)' };
            case 'vintage':
                return { filter:'sepia(0.6) contrast(1.1) brightness(0.95) saturate(1.3)' } as any;
            default:
                return {};
        }
    };

    return (
        <LinearGradient
            colors={['#0F2027', '#203A43', '#2C5364']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.title}>Photo Preview</Text>
                    <Text style={styles.subtitle}>Select a filter or retake</Text>
                </View>
                
                <Animated.View style={[styles.box, { opacity: fadeAnim }]}>
                    <Image
                        style={[styles.previewContainer, getFilterStyle()]}
                        source={{ uri: 'data:image/jpg;base64,' + photo.base64 }}
                    />
                </Animated.View>

                {/* Filter buttons */}
                <View style={styles.filterRow}>
                    <TouchableOpacity 
                        style={[styles.filterBtn, filter === 'none' && styles.activeFilterBtn]} 
                        onPress={() => setFilter('none')}
                    >
                        <Text style={[styles.filterText, filter === 'none' && styles.activeFilterText]}>Original</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.filterBtn, filter === 'bw' && styles.activeFilterBtn]} 
                        onPress={() => setFilter('bw')}
                    >
                        <Text style={[styles.filterText, filter === 'bw' && styles.activeFilterText]}>B/W</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.filterBtn, filter === 'retro' && styles.activeFilterBtn]} 
                        onPress={() => setFilter('retro')}
                    >
                        <Text style={[styles.filterText, filter === 'retro' && styles.activeFilterText]}>Retro</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.filterBtn, filter === 'vintage' && styles.activeFilterBtn]} 
                        onPress={() => setFilter('vintage')}
                    >
                        <Text style={[styles.filterText, filter === 'vintage' && styles.activeFilterText]}>Vintage</Text>
                    </TouchableOpacity>
                </View>

                {/* Retake button */}
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.button} onPress={handleRetakePhoto}>
                        <Fontisto name='trash' size={20} color='white' />
                        <Text style={styles.buttonText}>Retake Photo</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    safeArea: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    header: {
        position: 'absolute',
        top: 50,
        alignItems: 'center',
        width: '100%',
    },
    title: {
        color: '#6DD5FA',
        fontSize: 26,
        fontWeight: '800',
        letterSpacing: 0.5,
        marginBottom: 5,
        textShadowColor: 'rgba(109, 213, 250, 0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    subtitle: {
        color: '#A1D6F7',
        fontSize: 14,
        fontWeight: '500',
    },
    box: {
        borderRadius: 20,
        width: width * 0.9,
        height: width * 1.2,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        justifyContent: 'center',
        alignItems: "center",
        shadowColor: '#0F2027',
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 10,
        marginBottom: 30,
        marginTop:50,
        borderWidth: 1,
        borderColor: 'rgba(109, 213, 250, 0.2)',
    },
    previewContainer: {
        width: '95%',
        height: '95%',
        borderRadius: 15,
        resizeMode: 'cover',
    },
    filterRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginVertical: 20,
        width: '90%',
        backgroundColor: 'rgba(32, 58, 67, 0.7)',
        padding: 15,
        borderRadius: 15,
        shadowColor: '#0F2027',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.4,
        shadowRadius: 5,
        elevation: 7,
        borderWidth: 1,
        borderColor: 'rgba(109, 213, 250, 0.2)',
    },
    filterBtn: {
        backgroundColor: 'rgba(44, 83, 100, 0.7)',
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 12,
        minWidth: 70,
        alignItems: 'center',
        shadowColor: '#0F2027',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 3,
        borderWidth: 1,
        borderColor: 'rgba(109, 213, 250, 0.2)',
    },
    activeFilterBtn: {
        backgroundColor: '#6DD5FA',
        shadowColor: '#6DD5FA',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.5,
        shadowRadius: 5,
        elevation: 6,
    },
    filterText: {
        color: '#A1D6F7',
        fontSize: 12,
        fontWeight: '600',
    },
    activeFilterText: {
        color: '#0F2027',
        fontWeight: '700',
    },
    buttonContainer: {
        marginTop: 10,
        flexDirection: 'row',
        justifyContent: "center",
        width: '100%',
    },
    button: {
        backgroundColor: '#2980B9',
        borderRadius: 25,
        paddingVertical: 14,
        paddingHorizontal: 30,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        shadowColor: '#0F2027',
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.5,
        shadowRadius: 6,
        elevation: 8,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '700',
        marginLeft: 10,
        letterSpacing: 0.5,
    }
});

export default PhotoPreviewSection;