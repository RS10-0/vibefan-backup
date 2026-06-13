import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Dimensions,
    ImageBackground,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function FandomsScreen() {
  const router = useRouter();
  
  // State to track if Stray Kids is selected
  const [isSelected, setIsSelected] = useState(false);
  // State for the toggle switch
  const [isFollowing, setIsFollowing] = useState(true);

  const musicHubs = [
    { id: '1', name: 'BTS' }, { id: '2', name: 'BLACKPINK' },
    { id: '3', name: 'TWICE' }, { id: '4', name: 'KATSEYE' },
    { id: '5', name: 'LE SSERAFIM' }, { id: '6', name: 'ITZY' },
    { id: '7', name: 'aespa' }, { id: '8', name: 'NEXZ' },
    { id: '9', name: 'KickFlip' }, { id: '10', name: 'ENHYPEN' },
    { id: '11', name: 'TXT' }, { id: '12', name: 'Taylor Swift' },
    { id: '13', name: 'Ariana Grande' }, { id: '14', name: 'Harry Styles' },
    { id: '15', name: 'Billie Eilish' }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        
        {/* --- HEADER --- */}
        <View style={styles.header}>
          <LinearGradient
            colors={['#A78BFA', '#7C3AED']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.logoIcon}
          >
            <Ionicons name="sparkles" size={24} color="white" />
          </LinearGradient>
          <Text style={styles.logoText}>VibeFan</Text>
        </View>

        <Text style={styles.headline}>Pick your fandoms</Text>
        <Text style={styles.subheadline}>Start with Stray Kids — more fandoms coming soon!</Text>
        
        {/* --- STRAY KIDS CARD --- */}
        <TouchableOpacity 
          activeOpacity={0.9}
          onPress={() => setIsSelected(!isSelected)}
          style={[
            styles.cardContainer,
            isSelected && styles.cardSelected // Apply purple border if selected
          ]}
        >
          <ImageBackground 
            source={{ uri: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=1000' }} 
            style={styles.bg} 
            imageStyle={{ borderRadius: 20 }} // Matches inner radius
          >
            <View style={styles.overlay}>
              <Text style={styles.fTitle}>Stray Kids</Text>
              <Text style={styles.fSub}>Join STAY community</Text>
            </View>

            {/* Checkmark Badge (Only shows if selected) */}
            {isSelected && (
              <View style={styles.checkmarkBadge}>
                <Ionicons name="checkmark" size={16} color="white" />
              </View>
            )}
          </ImageBackground>
        </TouchableOpacity>

        {/* --- FOLLOW TOGGLE (Only shows if card is selected) --- */}
        {isSelected && (
          <View style={styles.toggleContainer}>
            <View style={styles.toggleTextContainer}>
              <Text style={styles.toggleTitle}>Follow SKZ community</Text>
              <Text style={styles.toggleSubtitle}>Get updates and connect with fans</Text>
            </View>
            <Switch
              trackColor={{ false: "#767577", true: "#A855F7" }}
              thumbColor={isFollowing ? "#f4f3f4" : "#f4f3f4"}
              ios_backgroundColor="#3e3e3e"
              onValueChange={() => setIsFollowing(!isFollowing)}
              value={isFollowing}
            />
          </View>
        )}

        {/* --- COMING SOON GRID --- */}
        <Text style={styles.sectionHeader}>COMING SOON</Text>
        <View style={styles.grid}>
          {musicHubs.map((h) => (
            <View key={h.id} style={styles.gridItem}>
              <View style={styles.iconCircle}>
                <Ionicons name="lock-closed" size={16} color="#7C3AED" />
              </View>
              <Text style={styles.gridText}>{h.name}</Text>
            </View>
          ))}
        </View>

        {/* --- CONTINUE BUTTON --- */}
        <TouchableOpacity 
          style={[
            styles.continueBtn, 
            !isSelected && styles.continueBtnDisabled // Optional: Look disabled if nothing picked
          ]}
          onPress={() => {
            // THIS ENSURES YOU GO TO HOME, NOT PROFILE
            router.push('/home'); 
          }}
        >
          <Text style={styles.continueBtnText}>Continue</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F2FD' },
  scrollContent: { alignItems: 'center', paddingTop: 20, paddingHorizontal: 20, paddingBottom: 60 },
  
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  logoIcon: { 
    width: 40, height: 40, borderRadius: 12, 
    justifyContent: 'center', alignItems: 'center', marginRight: 10,
    shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 5
  },
  logoText: { fontSize: 24, fontWeight: '800', color: '#7C3AED' },

  headline: { fontSize: 28, fontWeight: '900', marginBottom: 8, color: '#111827', textAlign: 'center' },
  subheadline: { fontSize: 15, textAlign: 'center', color: '#6B7280', marginBottom: 30 },
  
  // --- CARD STYLES ---
  cardContainer: {
    width: '100%', 
    height: 200, 
    marginBottom: 15, 
    borderRadius: 24, 
    borderWidth: 3, // Hidden unless selected
    borderColor: 'transparent',
    overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 10, elevation: 5,
  },
  cardSelected: {
    borderColor: '#A855F7', // The Purple Border
  },
  bg: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  overlay: { 
    backgroundColor: 'rgba(0,0,0,0.3)', 
    width: '100%', height: '100%', 
    justifyContent: 'center', alignItems: 'center'
  },
  fTitle: { color: 'white', fontSize: 32, fontWeight: '900', textShadowColor: 'rgba(0,0,0,0.5)', textShadowRadius: 10 },
  fSub: { color: 'white', opacity: 0.9, marginTop: 5, fontWeight: '600' },
  
  // Checkmark Badge
  checkmarkBadge: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#A855F7',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },

  // --- TOGGLE ROW ---
  toggleContainer: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  toggleTextContainer: {
    flex: 1,
  },
  toggleTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  toggleSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },

  // --- GRID ---
  sectionHeader: { alignSelf: 'flex-start', fontWeight: '900', color: '#9CA3AF', marginBottom: 20, fontSize: 13, letterSpacing: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', width: '100%', marginBottom: 30 },
  gridItem: { 
    width: '48%', height: 100, backgroundColor: '#FFF', 
    borderRadius: 20, justifyContent: 'center', alignItems: 'center', 
    marginBottom: 15, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5
  },
  iconCircle: { backgroundColor: '#F5F3FF', padding: 8, borderRadius: 50, marginBottom: 8 },
  gridText: { fontWeight: '700', color: '#374151', fontSize: 14 },

  // --- CONTINUE BUTTON ---
  continueBtn: {
    width: '100%',
    backgroundColor: '#7C3AED',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
    marginBottom: 20,
  },
  continueBtnDisabled: {
    backgroundColor: '#C4B5FD', // Lighter purple if nothing selected
  },
  continueBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});