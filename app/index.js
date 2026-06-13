import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// --- DIMENSIONS & CONFIG ---
// Card is 74% of screen width (looks closest to your screenshot)
const CARD_WIDTH = width * 0.74; 
const SPACING = 12; // Gap between cards
const ITEM_SIZE = CARD_WIDTH + SPACING; // The "tick" distance for the scroll
const SIDE_PADDING = (width - ITEM_SIZE) / 2; // Pushes the first item to the middle

const BASE_DATA = [
  { id: '1', uri: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=600', title: 'Concerts' },
  { id: '2', uri: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600', text: '2026' },
  { id: '3', uri: 'https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg?auto=compress&cs=tinysrgb&w=600', title: 'Events' },
  { id: '4', uri: 'https://images.pexels.com/photos/1387174/pexels-photo-1387174.jpeg?auto=compress&cs=tinysrgb&w=600', title: 'Community' },
  { id: '5', uri: 'https://images.pexels.com/photos/433452/pexels-photo-433452.jpeg?auto=compress&cs=tinysrgb&w=600', title: 'Fitness' },
];

export default function LandingPage() {
  const router = useRouter();
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef(null);
  const [isUserInteracting, setIsUserInteracting] = useState(false);

  // --- 1. INFINITE DATASET ---
  // We repeat data to simulate infinity. 
  // 50 repeats is plenty for a user session.
  const DATA = useMemo(() => {
    let result = [];
    for (let i = 0; i < 50; i++) {
      result = [...result, ...BASE_DATA];
    }
    return result.map((item, idx) => ({ ...item, uniqueKey: `${idx}` }));
  }, []);

  // We start at a high index so the user can scroll left immediately
  // Using an index that is a multiple of BASE_DATA length ensures we start on the first logical item
  const START_INDEX = BASE_DATA.length * 25; 

  // --- 2. AUTO PLAY & INITIAL POSITION ---
  useEffect(() => {
    // Timeout ensures the list is rendered before we try to scroll
    setTimeout(() => {
      flatListRef.current?.scrollToOffset({
        offset: START_INDEX * ITEM_SIZE,
        animated: false
      });
    }, 50);
  }, []);

  useEffect(() => {
    let interval;
    if (!isUserInteracting) {
      interval = setInterval(() => {
        // We use scrollX to find the current "page" and add 1
        // This is more robust than managing a separate 'index' state
        const currentOffset = scrollX._value || 0;
        const currentIndex = Math.round(currentOffset / ITEM_SIZE);
        const nextIndex = currentIndex + 1;

        flatListRef.current?.scrollToOffset({
          offset: nextIndex * ITEM_SIZE,
          animated: true
        });
      }, 3500); // 3.5s Wait
    }
    return () => clearInterval(interval);
  }, [isUserInteracting]);

  // --- 3. RENDER CARD ---
  const renderItem = ({ item, index }) => {
    const inputRange = [
      (index - 1) * ITEM_SIZE,
      index * ITEM_SIZE,
      (index + 1) * ITEM_SIZE,
    ];

    // Moves the card UP slightly when active (-20)
    const translateY = scrollX.interpolate({
      inputRange,
      outputRange: [0, -20, 0],
      extrapolate: 'clamp',
    });

    // Scales the card UP when active
    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.9, 1.0, 0.9], // Side cards are 90% size, Center is 100%
      extrapolate: 'clamp',
    });

    // Opacity for side cards
    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.4, 1, 0.4],
      extrapolate: 'clamp',
    });

    return (
      <View style={{ width: ITEM_SIZE, justifyContent: 'center', alignItems: 'center' }}>
        <Animated.View
          style={[
            styles.cardContainer,
            {
              transform: [{ translateY }, { scale }],
              opacity,
            },
          ]}
        >
          <View style={styles.cardInner}>
            <Image 
              source={{ uri: item.uri }} 
              style={styles.cardImage} 
              resizeMode="cover"
            />
            {item.text && (
              <View style={styles.overlay}>
                <Text style={styles.yearText}>{item.text}</Text>
              </View>
            )}
          </View>
        </Animated.View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Main ScrollView allows seeing the bottom of the cards if needed */}
      <ScrollView 
        contentContainerStyle={styles.mainScrollContent} 
        showsVerticalScrollIndicator={false}
      >
        
        {/* HEADER */}
        <View style={styles.header}>
          <LinearGradient
            colors={['#A78BFA', '#7C3AED']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.logoIcon}
          >
            <Ionicons name="sparkles" size={24} color="white" />
          </LinearGradient>
          <Text style={styles.brandName}>VibeFan</Text>
        </View>

        {/* HERO TEXT */}
        <View style={styles.heroSection}>
          <Text style={styles.title}>Your fandom.{'\n'}Your home.</Text>
          <Text style={styles.subtitle}>
            Connect with other fans. Share edits, memes, and short videos. Discover your community.
          </Text>
        </View>

        {/* FORM */}
        <View style={styles.formSection}>
          <TextInput 
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TouchableOpacity style={styles.button} onPress={() => router.push('/verify')}>
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
          <View style={styles.footerLink}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity><Text style={styles.linkText}>Log in</Text></TouchableOpacity>
          </View>
        </View>

        {/* --- CAROUSEL --- */}
        <View style={styles.carouselWrapper}>
          <Animated.FlatList
            ref={flatListRef}
            data={DATA}
            keyExtractor={(item) => item.uniqueKey}
            horizontal
            showsHorizontalScrollIndicator={false}
            
            // CENTERING MAGIC
            snapToInterval={ITEM_SIZE}
            decelerationRate="fast"
            bounces={false}
            
            // Pushes the list content so the first item is centered
            contentContainerStyle={{
              paddingHorizontal: SIDE_PADDING + SPACING / 2,
            }}

            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              { useNativeDriver: true }
            )}
            scrollEventThrottle={16}

            // Handlers to stop auto-play when user touches it
            onScrollBeginDrag={() => setIsUserInteracting(true)}
            onScrollEndDrag={() => setIsUserInteracting(false)}

            getItemLayout={(data, index) => ({
              length: ITEM_SIZE,
              offset: ITEM_SIZE * index,
              index,
            })}

            renderItem={renderItem}
            initialNumToRender={3}
          />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2FD' },
  mainScrollContent: { alignItems: 'center', paddingTop: 10, paddingBottom: 40 },

  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, marginTop: 10 },
  logoIcon: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 10, shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
  brandName: { fontSize: 24, fontWeight: '800', color: '#7C3AED' },

  heroSection: { alignItems: 'center', paddingHorizontal: 30, marginBottom: 30 },
  title: { fontSize: 34, fontWeight: '900', color: '#111827', textAlign: 'center', marginBottom: 10, lineHeight: 40 },
  subtitle: { fontSize: 16, color: '#6B7280', textAlign: 'center', lineHeight: 24 },

  formSection: { width: '100%', paddingHorizontal: 20, marginBottom: 10 },
  input: { backgroundColor: 'white', padding: 16, borderRadius: 12, fontSize: 16, borderWidth: 1, borderColor: '#E5E7EB', marginBottom: 15 },
  button: { backgroundColor: '#7C3AED', padding: 18, borderRadius: 12, alignItems: 'center', shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 6, marginBottom: 20 },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  footerLink: { flexDirection: 'row', justifyContent: 'center' },
  footerText: { color: '#6B7280', fontSize: 14 },
  linkText: { color: '#7C3AED', fontWeight: 'bold', fontSize: 14 },

  // --- CAROUSEL STYLING ---
  carouselWrapper: {
    marginTop: 20,
    height: 320, // Enough height for the cards + scale animation
    // Padding vertical ensures the "scaled up" card doesn't get clipped at the top
    paddingVertical: 20, 
  },
  cardContainer: {
    width: CARD_WIDTH,
    height: 260, // Rectangular shape (approx 3:4 ratio)
    // No margins here, handled by ITEM_SIZE
  },
  cardInner: {
    flex: 1,
    borderRadius: 24, // Soft edges, but still rectangular
    overflow: 'hidden',
    backgroundColor: '#374151',
    // Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  cardImage: { width: '100%', height: '100%', backgroundColor: '#374151' },
  overlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.2)' },
  yearText: { color: '#FFE600', fontSize: 48, fontWeight: '900', textShadowColor: 'rgba(0, 0, 0, 0.75)', textShadowOffset: { width: -1, height: 1 }, textShadowRadius: 10 },
});