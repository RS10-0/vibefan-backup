import { Ionicons } from '@expo/vector-icons';
import {
  Dimensions,
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 2; 

// --- UPDATED VIBRANT DATA ---
const CATEGORIES = ['Trending', 'New', 'Anime', 'Gaming'];

const POSTS = [
  {
    id: '1',
    layout: 'full',
    user: 'sakura_fan',
    // Girl with pink hair/vibes
    avatar: 'https://images.unsplash.com/photo-1493666438817-866a91353ca9?w=200&h=200&fit=crop',
    badge: 'Anime Hub',
    badgeColor: '#E6E6FA',
    badgeTextColor: '#8A2BE2',
    type: 'video',
    title: 'Top 10 Anime Moments That Made Us Cry 😭✨',
    // Vibrant Neon Tokyo Street (Anime Vibe)
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80', 
    duration: '2:34',
    likes: '2.4k',
    comments: '156',
    time: '2h ago',
  },
  {
    id: '2',
    layout: 'full',
    user: 'gamer_pro',
    // Gamer guy
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&h=200&fit=crop',
    badge: 'Gaming Hub',
    badgeColor: '#E0F8E0',
    badgeTextColor: '#2E8B57',
    type: 'text_opinion',
    title: "What's your most controversial gaming opinion?",
    content: "I'll start: I think turn-based RPGs are way better than action RPGs. Fight me! 🎮",
    likes: '891',
    comments: '234',
    time: '4h ago',
  },
  // --- SPLIT ROW (The Small Cards) ---
  {
    id: '3',
    layout: 'half',
    user: 'kpop_lover',
    // Girl kpop style
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop',
    badge: 'K-Pop Hub',
    badgeColor: '#FFE4E1',
    badgeTextColor: '#DB7093',
    title: 'My album collection is growing! 💿',
    // Vibrant Purple/Pink Concert/Albums
    image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=500&q=80', 
    likes: '156',
    comments: '23',
    time: '5h ago'
  },
  {
    id: '4',
    layout: 'half',
    user: 'bookworm',
    // Glasses girl
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
    badge: 'Books Hub',
    badgeColor: '#E0F7FA',
    badgeTextColor: '#006064',
    title: 'Perfect reading corner ✨📚',
    // Cozy Library
    image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=500&q=80', 
    likes: '298',
    comments: '45',
    time: '5h ago'
  },
  // --- END SPLIT ROW ---
  {
    id: '5',
    layout: 'full',
    user: 'movie_buff',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    badge: 'Movies Hub',
    badgeColor: '#FFEBEE',
    badgeTextColor: '#C62828',
    type: 'poll',
    title: 'Best Marvel movie of 2023?',
    pollData: [
      { label: 'Guardians Vol. 3', percent: '45%' },
      { label: 'Spider-Man: ATSV', percent: '30%' },
      { label: 'The Marvels', percent: '25%' },
    ],
    votes: '1,234 votes',
    likes: '67',
    comments: '89',
    time: '6h ago',
  },
  {
    id: '6',
    layout: 'full',
    user: 'aesthetic_vibes',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    badge: 'Aesthetic Hub',
    badgeColor: '#F3E5F5',
    badgeTextColor: '#8E24AA',
    type: 'gallery_row',
    title: 'Dark Academia Vibes ✨',
    images: [
      'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=300', // Candle
      'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=300', // Hallway
      'https://images.unsplash.com/photo-1526692290740-1a74d284f18f?w=300'  // Vintage Items
    ],
    likes: '445',
    comments: '78',
    time: '1d ago'
  },
  {
    id: '7',
    layout: 'full',
    user: 'story_teller',
    avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&h=200&fit=crop',
    badge: 'Writing Hub',
    badgeColor: '#E8EAF6',
    badgeTextColor: '#3F51B5',
    type: 'excerpt',
    title: 'The Midnight Library - Chapter 1',
    content: '"The old library stood at the corner of Elm Street, its windows glowing with an otherworldly light..."',
    likes: '123',
    comments: '34',
    time: '3h ago',
  }
];

export default function HomeScreen() {

  const renderPoll = (data) => (
    <View style={styles.pollContainer}>
      {data.map((item, index) => (
        <View key={index} style={styles.pollRow}>
          <View style={[styles.pollBar, { width: item.percent }]} />
          <Text style={styles.pollLabel}>{item.label}</Text>
          <Text style={styles.pollPercent}>{item.percent}</Text>
        </View>
      ))}
    </View>
  );

  const renderGallery = (images) => (
    <View style={styles.galleryRow}>
      {images.map((img, index) => (
        <Image key={index} source={{ uri: img }} style={styles.galleryImg} />
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* --- HEADER --- */}
      <View style={styles.headerContainer}>
        <View style={styles.topRow}>
          <Text style={styles.pageTitle}>Explore</Text>
          <View style={styles.notificationBubble}>
             <Ionicons name="notifications" size={20} color="#8A2BE2" />
          </View>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#9E8BB8" style={styles.searchIcon} />
          <TextInput 
            placeholder="Search fandoms, posts, creators..." 
            placeholderTextColor="#9E8BB8"
            style={styles.searchInput}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {CATEGORIES.map((cat, index) => (
            <TouchableOpacity 
              key={index} 
              style={[styles.chip, index === 0 ? styles.activeChip : styles.inactiveChip]}
            >
              <Text style={index === 0 ? styles.activeChipText : styles.inactiveChipText}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* --- MAIN FEED --- */}
      <ScrollView contentContainerStyle={styles.feedContainer} showsVerticalScrollIndicator={false}>
        
        {POSTS.map((post, index) => {
          
          if (post.layout === 'half' && index > 0 && POSTS[index-1].layout === 'half') return null;

          if (post.layout === 'half') {
             const nextPost = POSTS[index + 1];
             return (
               <View key={post.id} style={styles.splitRow}>
                  {/* Left Card */}
                  <View style={styles.halfCard}>
                    <Image source={{ uri: post.image }} style={styles.halfCardImage} />
                    <View style={styles.halfCardContent}>
                      <View style={styles.userInfoMini}>
                         <Image source={{ uri: post.avatar }} style={styles.avatarMini} />
                         <View style={{marginLeft: 6, flex: 1}}>
                            <Text style={styles.usernameMini} numberOfLines={1}>@{post.user}</Text>
                            <View style={[styles.badgeMini, { backgroundColor: post.badgeColor }]}>
                               <Text style={[styles.badgeText, { color: post.badgeTextColor }]}>{post.badge}</Text>
                            </View>
                         </View>
                      </View>
                      <Text style={styles.cardTitleMini} numberOfLines={2}>{post.title}</Text>
                      
                      <View style={styles.interactionRowMini}>
                         <Ionicons name="heart-outline" size={16} color="#666" />
                         <Text style={styles.miniStats}>{post.likes}</Text>
                         <Ionicons name="chatbubble-outline" size={16} color="#666" style={{marginLeft: 8}} />
                         <Text style={styles.miniStats}>{post.comments}</Text>
                      </View>
                    </View>
                  </View>

                  {/* Right Card */}
                  {nextPost && (
                    <View style={styles.halfCard}>
                      <Image source={{ uri: nextPost.image }} style={styles.halfCardImage} />
                      <View style={styles.halfCardContent}>
                        <View style={styles.userInfoMini}>
                          <Image source={{ uri: nextPost.avatar }} style={styles.avatarMini} />
                          <View style={{marginLeft: 6, flex: 1}}>
                              <Text style={styles.usernameMini} numberOfLines={1}>@{nextPost.user}</Text>
                              <View style={[styles.badgeMini, { backgroundColor: nextPost.badgeColor }]}>
                                <Text style={[styles.badgeText, { color: nextPost.badgeTextColor }]}>{nextPost.badge}</Text>
                              </View>
                          </View>
                        </View>
                        <Text style={styles.cardTitleMini} numberOfLines={2}>{nextPost.title}</Text>
                        
                        <View style={styles.interactionRowMini}>
                          <Ionicons name="heart-outline" size={16} color="#666" />
                          <Text style={styles.miniStats}>{nextPost.likes}</Text>
                          <Ionicons name="chatbubble-outline" size={16} color="#666" style={{marginLeft: 8}} />
                          <Text style={styles.miniStats}>{nextPost.comments}</Text>
                        </View>
                      </View>
                    </View>
                  )}
               </View>
             )
          }

          // Full Width Card
          return (
            <View key={post.id} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.userInfo}>
                  <Image source={{ uri: post.avatar }} style={styles.avatar} />
                  <View style={{marginLeft: 10}}>
                    <View style={{flexDirection:'row', alignItems:'center'}}>
                      <Text style={styles.username}>@{post.user}</Text>
                      <View style={[styles.badge, { backgroundColor: post.badgeColor }]}>
                        <Text style={[styles.badgeText, { color: post.badgeTextColor }]}>{post.badge}</Text>
                      </View>
                    </View>
                  </View>
                </View>
                <TouchableOpacity>
                   <Ionicons name="ellipsis-horizontal" size={20} color="#AAA" />
                </TouchableOpacity>
              </View>

              <Text style={styles.cardTitle}>{post.title}</Text>

              {post.type === 'video' && (
                <View style={styles.mediaContainer}>
                  <Image source={{ uri: post.image }} style={styles.mainImage} />
                  <View style={styles.playButtonOverlay}>
                    <Ionicons name="play" size={28} color="white" style={{ marginLeft: 3 }} />
                  </View>
                  <View style={styles.durationBadge}>
                    <Text style={{color:'white', fontSize: 12, fontWeight:'bold'}}>{post.duration}</Text>
                  </View>
                </View>
              )}
              {post.type === 'text_opinion' && <Text style={styles.textContent}>{post.content}</Text>}
              {post.type === 'poll' && renderPoll(post.pollData)}
              {post.type === 'gallery_row' && renderGallery(post.images)}
              {post.type === 'excerpt' && (
                <View>
                   <Text style={styles.textContent}>{post.content}</Text>
                   <Text style={{color:'#8A2BE2', fontWeight:'600', marginTop: 5}}>Read more</Text>
                </View>
              )}

              <View style={styles.cardFooter}>
                <View style={styles.interactionRow}>
                  <TouchableOpacity style={styles.iconGroup}>
                    <Ionicons name="heart-outline" size={22} color="#444" />
                    <Text style={styles.iconText}>{post.likes}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.iconGroup}>
                    <Ionicons name="chatbubble-outline" size={20} color="#444" />
                    <Text style={styles.iconText}>{post.comments}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.iconGroup}>
                    <Ionicons name="arrow-redo-outline" size={22} color="#444" />
                  </TouchableOpacity>
                </View>
                <Text style={styles.timestamp}>{post.time}</Text>
              </View>
            </View>
          );
        })}
        
        <View style={{height: 100}} /> 
      </ScrollView>

      {/* --- VISUAL BOTTOM NAV --- */}
      <View style={styles.bottomNav}>
         <TouchableOpacity style={styles.navItem}>
            <Ionicons name="home-outline" size={24} color="#BBB" />
         </TouchableOpacity>
         <TouchableOpacity style={styles.navItem}>
            <Ionicons name="compass" size={24} color="#8A2BE2" />
         </TouchableOpacity>
         <TouchableOpacity style={styles.navAddButton}>
            <Ionicons name="add" size={30} color="white" />
         </TouchableOpacity>
         <TouchableOpacity style={styles.navItem}>
            <Ionicons name="people-outline" size={24} color="#BBB" />
         </TouchableOpacity>
         <TouchableOpacity style={styles.navItem}>
            <Ionicons name="person-outline" size={24} color="#BBB" />
         </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F0F9', 
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  headerContainer: {
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 2,
    zIndex: 10,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#8A2BE2',
  },
  notificationBubble: {
    backgroundColor: '#F3E5F5',
    padding: 8,
    borderRadius: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#F8F5FF', 
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
  },
  categoryScroll: {
    flexDirection: 'row',
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 25,
    marginRight: 10,
  },
  activeChip: {
    backgroundColor: '#A855F7',
  },
  inactiveChip: {
    backgroundColor: '#F3E5F5',
  },
  activeChipText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 13,
  },
  inactiveChipText: {
    color: '#8A2BE2',
    fontWeight: '600',
    fontSize: 13,
  },
  feedContainer: {
    padding: 16,
  },
  // --- FULL WIDTH CARD ---
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#6B4C9A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EEE',
  },
  username: {
    fontWeight: '700',
    fontSize: 14,
    color: '#222',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginLeft: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 10,
    lineHeight: 22,
  },
  mediaContainer: {
    width: '100%',
    height: 200,
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#F0F0F0',
  },
  mainImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  playButtonOverlay: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{translateX: -25}, {translateY: -25}],
    width: 50,
    height: 50,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  // --- SPLIT ROW STYLES ---
  splitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  halfCard: {
    backgroundColor: '#FFF',
    width: COLUMN_WIDTH,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#6B4C9A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    paddingBottom: 12,
  },
  halfCardImage: {
    width: '100%',
    height: 140,
    backgroundColor: '#F0F0F0',
  },
  halfCardContent: {
    padding: 10,
  },
  userInfoMini: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatarMini: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EEE',
  },
  usernameMini: {
    fontSize: 11,
    fontWeight: '700',
    color: '#333',
  },
  badgeMini: {
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 2,
    alignSelf: 'flex-start',
  },
  cardTitleMini: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
    color: '#222',
    marginBottom: 8,
  },
  interactionRowMini: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniStats: {
    fontSize: 11,
    color: '#888',
    marginLeft: 4,
  },
  // --- POLL STYLES ---
  pollContainer: {
    marginTop: 5,
    marginBottom: 5,
  },
  pollRow: {
    marginBottom: 10,
    justifyContent: 'center',
    height: 38,
  },
  pollBar: {
    position: 'absolute',
    top: 0, bottom: 0, left: 0,
    backgroundColor: '#F3E5F5',
    borderRadius: 8,
  },
  pollLabel: {
    marginLeft: 10,
    fontSize: 13,
    fontWeight: '600',
    color: '#444',
  },
  pollPercent: {
    position: 'absolute',
    right: 12,
    fontSize: 13,
    fontWeight: '700',
    color: '#8A2BE2',
  },
  // --- TEXT & EXCERPT ---
  textContent: {
    fontSize: 15,
    color: '#444',
    lineHeight: 22,
  },
  // --- GALLERY ---
  galleryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5,
  },
  galleryImg: {
    width: (width - 64) / 3, 
    height: 90,
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
  },
  // --- FOOTER ---
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
  },
  interactionRow: {
    flexDirection: 'row',
  },
  iconGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  iconText: {
    marginLeft: 4,
    color: '#666',
    fontSize: 13,
    fontWeight: '500',
  },
  timestamp: {
    color: '#999',
    fontSize: 11,
  },
  // --- BOTTOM NAV ---
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 10,
    paddingBottom: Platform.OS === 'ios' ? 25 : 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  navItem: {
    padding: 10,
  },
  navAddButton: {
    backgroundColor: '#A855F7',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
    shadowColor: '#A855F7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  }
});