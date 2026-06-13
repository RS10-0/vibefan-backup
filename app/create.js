import { Feather, FontAwesome5, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const HUBS = [
  { id: 'skz', name: 'Stray Kids', img: 'https://i.pinimg.com/736x/8e/3c/6e/8e3c6e4922f3f9f9e710b777a87311f9.jpg' },
  { id: 'ts', name: 'Taylor Swift', img: 'https://i.scdn.co/image/ab6761610000e5eb5a0096990c747d7f7a165b93' },
  { id: 'hp', name: 'Harry Potter', img: 'https://m.media-amazon.com/images/I/71Yy3tXGfAL._AC_SL1000_.jpg' },
];

const TYPES = [
  { id: 'fanart', label: 'Fanart', icon: 'palette' },
  { id: 'photo', label: 'Photo', icon: 'camera' },
  { id: 'video', label: 'Video', icon: 'video' },
  { id: 'playlist', label: 'Playlist', icon: 'headphones' },
  { id: 'writing', label: 'Writing', icon: 'feather' },
  { id: 'poll', label: 'Poll / Discussion', icon: 'chart-bar' },
];

const VIBES = [
  { label: 'Cozy', emoji: '☕' },
  { label: 'Hype', emoji: '🔥' },
  { label: 'Soft', emoji: '❤️' },
  { label: 'Late Night', emoji: '🌙' },
  { label: 'Discussion', emoji: '💬' },
];

export default function CreateMoment() {
  const router = useRouter();
  const [selectedHub, setSelectedHub] = useState('skz');
  
  // UPDATED: Now an array to allow multiple selections
  const [selectedTypes, setSelectedTypes] = useState(['fanart']); 
  const [selectedVibe, setSelectedVibe] = useState('Hype');

  // Logic to toggle types in the array
  const toggleType = (id) => {
    if (selectedTypes.includes(id)) {
      // Remove if already there
      setSelectedTypes(selectedTypes.filter(typeId => typeId !== id));
    } else {
      // Add if not there
      setSelectedTypes([...selectedTypes, id]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* --- TOP HEADER --- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#6C5DD3" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create a Moment</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.description}>
          Moments are themed spaces inside a fandom where people share something meaningful.
        </Text>

        {/* --- CHOOSE A HUB --- */}
        <Text style={styles.sectionLabel}>Choose a Hub <Text style={{color: '#FF4757'}}>*</Text></Text>
        <View style={styles.searchBar}>
          <Feather name="search" size={18} color="#A0A0B0" />
          <TextInput placeholder="Search hubs..." placeholderTextColor="#A0A0B0" style={styles.searchInput} />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hubScroll}>
          {HUBS.map((hub) => (
            <TouchableOpacity 
              key={hub.id} 
              onPress={() => setSelectedHub(hub.id)}
              style={styles.hubContainer}
            >
              {selectedHub === hub.id ? (
                <LinearGradient colors={['#6C5DD3', '#EC4899']} style={styles.activeHubBorder}>
                  <View style={styles.hubInner}>
                    <Image source={{ uri: hub.img }} style={styles.hubImg} />
                  </View>
                </LinearGradient>
              ) : (
                <View style={styles.inactiveHubBorder}>
                  <Image source={{ uri: hub.img }} style={styles.hubImg} />
                </View>
              )}
              <Text style={[styles.hubName, selectedHub === hub.id && styles.activeHubName]}>{hub.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* --- MOMENT TYPE (MULTIPLE SELECT) --- */}
        <Text style={styles.sectionLabel}>What kind of Moment is this? <Text style={{color: '#FF4757'}}>*</Text></Text>
        <View style={styles.typeGrid}>
          {TYPES.map((type) => {
            const isSelected = selectedTypes.includes(type.id);
            return (
              <TouchableOpacity 
                key={type.id} 
                onPress={() => toggleType(type.id)}
                style={[styles.typeCard, isSelected && styles.activeTypeCard]}
              >
                <FontAwesome5 
                  name={type.icon} 
                  size={20} 
                  color={isSelected ? 'white' : '#1A1B25'} 
                />
                <Text style={[styles.typeLabel, isSelected && styles.activeTypeLabel]}>
                  {type.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* --- INPUT FIELDS --- */}
        <Text style={styles.sectionLabel}>Name your Moment <Text style={{color: '#FF4757'}}>*</Text></Text>
        <TextInput 
          style={styles.input} 
          placeholder="MinSung Soft Hours" 
          placeholderTextColor="#A0A0B0"
        />
        <Text style={styles.helperText}>Examples: "ATE Era Outfits" • "Songs That Feel Like Felix"</Text>

        <Text style={styles.sectionLabel}>Describe your Moment <Text style={{color: '#A0A0B0'}}>(optional)</Text></Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          placeholder="What is this Moment about?" 
          placeholderTextColor="#A0A0B0"
          multiline
        />

        {/* --- VIBE CHIPS --- */}
        <Text style={styles.sectionLabel}>Set the vibe <Text style={{color: '#A0A0B0'}}>(optional)</Text></Text>
        <View style={styles.vibeContainer}>
          {VIBES.map((vibe) => (
            <TouchableOpacity 
              key={vibe.label} 
              onPress={() => setSelectedVibe(vibe.label)}
              style={[
                styles.vibeChip, 
                selectedVibe === vibe.label && (vibe.label === 'Hype' ? styles.activeHype : styles.activeVibe)
              ]}
            >
              <Text style={styles.vibeText}>{vibe.emoji} {vibe.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9FB' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: 'white' },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1A1B25', marginLeft: 12 },
  scrollContent: { padding: 20 },
  description: { fontSize: 14, color: '#6E727E', lineHeight: 20, marginBottom: 24 },
  sectionLabel: { fontSize: 15, fontWeight: '700', color: '#1A1B25', marginBottom: 12, marginTop: 10 },
  
  // Hubs
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0F0F5', borderRadius: 12, paddingHorizontal: 15, height: 45, marginBottom: 15 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 14 },
  hubScroll: { marginBottom: 20 },
  hubContainer: { alignItems: 'center', marginRight: 20 },
  activeHubBorder: { width: 72, height: 72, borderRadius: 20, padding: 3, justifyContent: 'center', alignItems: 'center' },
  inactiveHubBorder: { width: 72, height: 72, borderRadius: 20, borderWidth: 1, borderColor: '#E0E0E0', justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' },
  hubInner: { width: '100%', height: '100%', borderRadius: 18, backgroundColor: 'white', justifyContent: 'center', alignItems: 'center' },
  hubImg: { width: 50, height: 50, borderRadius: 25 },
  hubName: { fontSize: 12, fontWeight: '600', color: '#6E727E', marginTop: 8 },
  activeHubName: { color: '#6C5DD3', fontWeight: '800' },

  // Types
  typeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 20 },
  typeCard: { width: '48%', backgroundColor: 'white', borderRadius: 16, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: '#E0E0E0' },
  activeTypeCard: { backgroundColor: '#6C5DD3', borderColor: '#6C5DD3' },
  typeLabel: { marginTop: 8, fontSize: 13, fontWeight: '700', color: '#1A1B25' },
  activeTypeLabel: { color: 'white' },

  // Inputs
  input: { backgroundColor: 'white', borderRadius: 12, padding: 15, fontSize: 15, borderWidth: 1, borderColor: '#E0E0E0', color: '#1A1B25' },
  textArea: { height: 100, textAlignVertical: 'top' },
  helperText: { fontSize: 12, color: '#A0A0B0', marginTop: 8, marginBottom: 20 },

  // Vibes
  vibeContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  vibeChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: 'white', borderWidth: 1, borderColor: '#E0E0E0' },
  activeVibe: { borderColor: '#6C5DD3', backgroundColor: '#F3F0FF' },
  activeHype: { backgroundColor: '#A32F06', borderColor: '#A32F06' },
  vibeText: { fontSize: 13, fontWeight: '600', color: '#1A1B25' },
});