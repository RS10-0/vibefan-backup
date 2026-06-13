import { FontAwesome, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Dimensions, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function MomentDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* --- WHITE TOP BANNER --- */}
      <SafeAreaView style={styles.topNav}>
        <View style={styles.navContent}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <Ionicons name="arrow-back" size={24} color="#1f2937" />
            </TouchableOpacity>
            
            <View style={styles.headerTitleRow}>
                <Text style={{ fontSize: 20 }}>🌸</Text>
                <Text style={styles.headerTitleText}>Spring Vibes</Text>
            </View>

            <TouchableOpacity>
                <LinearGradient
                colors={['#a855f7', '#ec4899']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.joinBtn}
                >
                <Text style={styles.joinBtnText}>Join</Text>
                </LinearGradient>
            </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* --- HEADER IMAGE AREA --- */}
      <View style={styles.headerContainer}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?q=80&w=600&auto=format&fit=crop' }} 
          style={styles.headerImage} 
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.headerGradient}
        />

        {/* Header Stats */}
        <View style={styles.headerStats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>1.2K</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>8.4K</Text>
            <Text style={styles.statLabel}>Members</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>🌸✨🌺</Text>
            <Text style={styles.statLabel}>Trending</Text>
          </View>
        </View>
      </View>

      {/* --- SCROLLABLE CONTENT --- */}
      <ScrollView 
        style={styles.contentContainer} 
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.whiteSheet}>
            
            {/* Pinned / Intro Post */}
            <View style={styles.postCard}>
                {/* Tag */}
                <View style={styles.tagContainer}>
                    <LinearGradient
                    colors={['#818cf8', '#a855f7']}
                    style={styles.tagGradient}
                    >
                    <FontAwesome name="paint-brush" size={10} color="white" style={{ marginRight: 4 }} />
                    <Text style={styles.tagText}>Moodboard</Text>
                    </LinearGradient>
                </View>

                {/* User Info */}
                <View style={styles.userInfo}>
                    <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80' }} 
                    style={styles.avatar} 
                    />
                    <View>
                    <Text style={styles.userName}>Sophie Chen</Text>
                    <Text style={styles.timeAgo}>2h ago</Text>
                    </View>
                </View>

                {/* Post Text */}
                <Text style={styles.postBody}>
                    Welcome to Spring Vibes! 🌸✨ This is your space to share everything that makes you feel alive this season. 
                    From cherry blossom pics to your favorite spring playlist, let's celebrate together! 
                    Drop your first vibe below 💕
                </Text>

                {/* Post Images */}
                <View style={styles.postImagesRow}>
                    <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?auto=format&fit=crop&q=80' }} 
                    style={styles.postImageLeft} 
                    />
                    <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1508609349937-5ec4aeeb74dd?auto=format&fit=crop&q=80' }} 
                    style={styles.postImageRight} 
                    />
                </View>

                {/* Post Actions */}
                <View style={styles.actionRow}>
                    <View style={styles.leftActions}>
                    <TouchableOpacity style={styles.actionItem}>
                        <Ionicons name="heart" size={20} color="#ef4444" />
                        <Text style={styles.actionText}>324</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionItem}>
                        <Ionicons name="chatbubble-outline" size={19} color="#6b7280" />
                        <Text style={styles.actionText}>89</Text>
                    </TouchableOpacity>
                    </View>
                    
                    <View style={styles.rightActions}>
                    <TouchableOpacity style={{ marginRight: 16 }}>
                        <Ionicons name="bookmark-outline" size={20} color="#6b7280" />
                    </TouchableOpacity>
                    <TouchableOpacity>
                        <Ionicons name="share-social-outline" size={20} color="#6b7280" />
                    </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Second Post (More Colorful Yellow) */}
            <View style={[styles.postCard, { backgroundColor: '#fcd34d' }]}>
                <View style={styles.tagContainer}>
                    <View style={[styles.tagGradient, { backgroundColor: '#3b82f6' }]}>
                    <Text style={styles.tagText}>A Text</Text>
                    </View>
                </View>
                
                <View style={styles.userInfo}>
                    <Image 
                    source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80' }} 
                    style={styles.avatar} 
                    />
                    <View>
                    <Text style={styles.userName}>Emma Rose</Text>
                    <Text style={styles.timeAgo}>45m ago</Text>
                    </View>
                </View>
                <Text style={styles.postBody}>Just bought the cutest picnic blanket! Anyone want to meet up at the park this weekend? 🧺☀️</Text>
            </View>

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  // --- TOP NAV STYLES ---
  topNav: {
    backgroundColor: 'rgba(255,255,255,0.95)', // The White Banner
    zIndex: 50, // Ensures it stays on top
    paddingTop: 0, // Handled by SafeAreaView
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  navContent: {
    height: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitleText: {
    color: '#1f2937', // Dark text
    fontSize: 18,
    fontWeight: 'bold',
  },
  joinBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  joinBtnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },

  // --- HEADER IMAGE ---
  headerContainer: {
    height: 300,
    width: '100%',
    position: 'relative',
    zIndex: 1,
  },
  headerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  headerGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  headerStats: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: 'white',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: {width: 0, height: 1},
    textShadowRadius: 3,
  },
  statLabel: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    fontWeight: '600',
  },

  // --- CONTENT SHEET ---
  contentContainer: {
    flex: 1,
    marginTop: -30, // Pulls the white sheet up over the image
    zIndex: 2,
  },
  whiteSheet: {
    backgroundColor: '#f3f4f6',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 20,
    minHeight: 800,
  },
  postCard: {
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  tagContainer: {
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tagGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#a855f7',
  },
  tagText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  userName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  timeAgo: {
    fontSize: 12,
    color: '#6b7280',
  },
  postBody: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 22,
    marginBottom: 12,
  },
  postImagesRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
    height: 150,
  },
  postImageLeft: {
    flex: 1,
    height: '100%',
    borderRadius: 16,
  },
  postImageRight: {
    flex: 1,
    height: '100%',
    borderRadius: 16,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
  },
  leftActions: {
    flexDirection: 'row',
    gap: 16,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4b5563',
  },
  rightActions: {
    flexDirection: 'row',
  },
});