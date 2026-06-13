import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Image,
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

// --- RELIABLE MOCK DATA ---

const HIGHLIGHTS = [
  { id: '1', label: 'New',    img: 'https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=200&q=80' },
  { id: '2', label: 'Concert',img: 'https://images.unsplash.com/photo-1459749411177-0473ef7161cf?auto=format&fit=crop&w=200&q=80' },
  { id: '3', label: 'Art Day',img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=200&q=80' },
  { id: '4', label: 'Coffee', img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=200&q=80' },
  { id: '5', label: 'Books',  img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=200&q=80' },
];

const HUBS = [
  { id: '1', title: 'Indie Music', fans: '24K fans', img: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80' },
  { id: '2', title: 'Modern Art',  fans: '18K fans', img: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=400&q=80' },
  { id: '3', title: 'Book Club',   fans: '12K fans', img: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=400&q=80' },
];

const POSTS = [
  {
    id: '1',
    type: 'photo',
    badge: 'Photo',
    badgeColor: '#E0B0FF',
    badgeText: '#6A1B9A',
    time: '2h ago',
    hub: 'in Indie Music',
    caption: 'Found this hidden gem of a record store today! The vinyl collection is absolutely incredible 🎵✨',
    media: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&w=800&q=80', 
    likes: 342, comments: 28, shares: 12
  },
  {
    id: '2',
    type: 'poll',
    badge: 'Poll',
    badgeColor: '#D1C4E9',
    badgeText: '#4527A0',
    time: '5h ago',
    hub: 'in Modern Art',
    caption: 'Which art movement inspires you the most? 🎨',
    pollData: [
      { label: 'Abstract Expressionism', percent: 45, isSelected: false },
      { label: 'Pop Art', percent: 32, isSelected: false },
      { label: 'Surrealism', percent: 23, isSelected: false },
    ],
    votes: '156 votes • Poll ends in 2 days',
    likes: 89, comments: 12, shares: 4
  },
  {
    id: '3',
    type: 'thread',
    badge: 'Thread',
    badgeColor: '#E1BEE7',
    badgeText: '#6A1B9A',
    time: '1d ago',
    hub: 'in Book Club',
    caption: 'Just finished reading "The Midnight Library" and I\'m absolutely blown away! Here\'s why everyone should read it 📚💜',
    threadTitle: 'Thread (1/4)',
    threadBody: 'The concept of exploring infinite parallel lives is so beautifully executed. It makes you think about the choices we make and how they shape our reality...',
    likes: 521, comments: 67, shares: 45
  },
  {
    id: '4',
    type: 'moodboard',
    badge: 'Moodboard',
    badgeColor: '#CE93D8',
    badgeText: '#4A148C',
    time: '2d ago',
    hub: 'in Travel',
    caption: 'Dream destinations for 2024 ✈️ Where should I go first?',
    images: [
      'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=400&q=80', 
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80', 
      'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=400&q=80', 
      'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=400&q=80', 
    ],
    likes: 734, comments: 92, shares: 55
  },
  {
    id: '5',
    type: 'video',
    badge: 'Video',
    badgeColor: '#B39DDB',
    badgeText: '#512DA8',
    time: '3d ago',
    hub: 'in Indie Music',
    caption: "Live session from last night's acoustic set 🎸 Turn up the volume!",
    media: 'https://images.unsplash.com/photo-1510915361408-d5a56d90fa6d?auto=format&fit=crop&w=800&q=80',
    duration: '3:42',
    likes: '1.2k', comments: 145, shares: 89
  }
];

export default function ProfileScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('All Posts');

  // Navigation Handlers
  const goToHome = () => router.push('/home');
  const goToExplore = () => router.push('/explore');

  const renderContent = (post) => {
    switch(post.type) {
      case 'photo':
        return <Image source={{ uri: post.media }} style={styles.postImage} />;
      
      case 'video':
        return (
          <View style={styles.videoContainer}>
            <Image source={{ uri: post.media }} style={styles.postImage} />
            <View style={styles.playButton}>
              <Ionicons name="play" size={30} color="#A855F7" style={{marginLeft:4}} />
            </View>
            <View style={styles.durationBadge}>
              <Text style={styles.durationText}>{post.duration}</Text>
            </View>
          </View>
        );
      
      case 'poll':
        return (
          <View style={styles.pollContainer}>
            {post.pollData.map((opt, i) => (
              <View key={i} style={styles.pollRow}>
                <View style={[styles.pollBar, { width: `${opt.percent}%` }]} />
                <Text style={styles.pollLabel}>{opt.label}</Text>
                <Text style={styles.pollPercent}>{opt.percent}%</Text>
              </View>
            ))}
            <Text style={styles.pollFooter}>{post.votes}</Text>
          </View>
        );

      case 'thread':
        return (
          <View style={styles.threadContainer}>
             <Text style={styles.threadTitle}>{post.threadTitle}</Text>
             <Text style={styles.threadBody}>{post.threadBody}</Text>
             <Text style={styles.readMore}>Read more</Text>
          </View>
        );

      case 'moodboard':
        return (
          <View style={styles.moodGrid}>
            <View style={styles.moodColumn}>
              <Image source={{ uri: post.images[0] }} style={styles.moodImageTop} />
              <Image source={{ uri: post.images[2] }} style={styles.moodImageBottom} />
            </View>
            <View style={styles.moodColumn}>
              <Image source={{ uri: post.images[1] }} style={styles.moodImageTop} />
              <Image source={{ uri: post.images[3] }} style={styles.moodImageBottom} />
            </View>
          </View>
        );
        
      default: return null;
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* HEADER NAV */}
      <View style={styles.headerNav}>
        <TouchableOpacity onPress={goToHome}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-vertical" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom: 100}}>
        
        {/* PROFILE INFO */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80' }} 
              style={styles.avatar} 
            />
            <View style={styles.cameraIcon}>
              <Ionicons name="camera" size={14} color="white" />
            </View>
          </View>
          
          <Text style={styles.name}>Emma Wilson</Text>
          <Text style={styles.handle}>@emmawilson</Text>
          
          <Text style={styles.bio}>
            Passionate about music, art & good vibes ✨{'\n'}
            Creating content that inspires 💜
          </Text>

          {/* STATS */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>2.4K</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNum}>892</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNum}>12</Text>
              <Text style={styles.statLabel}>Hubs</Text>
            </View>
          </View>

          {/* BUTTONS */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.editBtn}>
              <Text style={styles.editBtnText}>Edit Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingsBtn}>
              <Ionicons name="settings-outline" size={20} color="#A855F7" />
            </TouchableOpacity>
          </View>
        </View>

        {/* HIGHLIGHTS */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.highlightsContainer}
        >
          <View style={styles.highlightItem}>
            <View style={[styles.highlightCircle, {backgroundColor: '#D8B4FE', borderColor: 'transparent'}]}>
               <Ionicons name="add" size={28} color="white" />
            </View>
            <Text style={styles.highlightText}>New</Text>
          </View>
          {HIGHLIGHTS.map(h => (
            <View key={h.id} style={styles.highlightItem}>
              <Image source={{ uri: h.img }} style={styles.highlightImg} />
              <Text style={styles.highlightText}>{h.label}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.sectionDivider} />

        {/* FOLLOWING HUBS */}
        <View style={styles.hubsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Following Hubs</Text>
            <Text style={styles.viewAll}>View All</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{paddingLeft: 16}}>
            {HUBS.map(hub => (
              <View key={hub.id} style={styles.hubCard}>
                <Image source={{ uri: hub.img }} style={styles.hubImg} />
                <Text style={styles.hubTitle}>{hub.title}</Text>
                <Text style={styles.hubFans}>{hub.fans}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* TABS */}
        <View style={styles.tabsContainer}>
          {['All Posts', 'Videos', 'Photos', 'Moodboards'].map((tab) => (
             <TouchableOpacity 
               key={tab} 
               style={[styles.tabItem, activeTab === tab && styles.activeTab]}
               onPress={() => setActiveTab(tab)}
             >
               <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
             </TouchableOpacity>
          ))}
        </View>

        {/* FEED */}
        <View style={styles.feedContainer}>
          {POSTS.map(post => (
            <View key={post.id} style={styles.postCard}>
              {/* Post Header */}
              <View style={styles.postHeader}>
                <Image 
                  source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' }} 
                  style={styles.smallAvatar} 
                />
                <View style={{flex:1}}>
                  <View style={{flexDirection:'row', alignItems:'center'}}>
                    <Text style={styles.postUser}>Emma Wilson</Text>
                    <Text style={styles.dot}>•</Text>
                    <Text style={styles.postTime}>{post.time}</Text>
                  </View>
                  <Text style={styles.postHub}>{post.hub}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: post.badgeColor + '30' }]}>
                  <MaterialCommunityIcons 
                    name={post.type === 'thread' ? 'text' : post.type === 'moodboard' ? 'view-grid' : post.type === 'poll' ? 'poll' : post.type === 'video' ? 'video' : 'image'} 
                    size={14} 
                    color={post.badgeText} 
                  />
                  <Text style={[styles.badgeText, {color: post.badgeText}]}> {post.badge}</Text>
                </View>
              </View>

              {/* Caption */}
              <Text style={styles.postCaption}>{post.caption}</Text>

              {/* Content */}
              {renderContent(post)}

              {/* Footer */}
              <View style={styles.postFooter}>
                <View style={styles.footerAction}>
                  <Ionicons name="heart" size={20} color="#A855F7" />
                  <Text style={styles.footerCount}>{post.likes}</Text>
                </View>
                <View style={styles.footerAction}>
                  <Ionicons name="chatbubble-outline" size={19} color="#666" />
                  <Text style={styles.footerCount}>{post.comments}</Text>
                </View>
                <View style={{flex:1}}/>
                <Ionicons name="share-social-outline" size={20} color="#666" />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* BOTTOM NAV */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={goToHome}>
          <Ionicons name="home-outline" size={26} color="#CCC" />
          <Text style={styles.navLabel}>Home</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem} onPress={goToExplore}>
          <Ionicons name="compass-outline" size={26} color="#CCC" />
          <Text style={styles.navLabel}>Explore</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navCenterBtn}>
          <Ionicons name="add" size={32} color="white" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="file-tray-outline" size={26} color="#CCC" />
          <Text style={styles.navLabel}>Inbox</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person" size={26} color="#A855F7" />
          <Text style={[styles.navLabel, {color: '#A855F7'}]}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  headerNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#A855F7', 
  },
  // PROFILE SECTION
  profileSection: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: '#D8B4FE',
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#A855F7',
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
  },
  handle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 8,
  },
  bio: {
    textAlign: 'center',
    fontSize: 14,
    color: '#444',
    lineHeight: 20,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  statItem: {
    alignItems: 'center',
    width: 80,
  },
  statNum: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#E0E0E0',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editBtn: {
    backgroundColor: '#9C27B0',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginRight: 10,
    width: 200,
    alignItems: 'center',
  },
  editBtnText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  settingsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3E5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // HIGHLIGHTS
  highlightsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  highlightItem: {
    alignItems: 'center',
    marginRight: 16,
  },
  highlightImg: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    marginBottom: 4,
  },
  highlightCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  highlightText: {
    fontSize: 12,
    color: '#555',
  },
  
  sectionDivider: {
    height: 8,
    backgroundColor: '#F9F9F9',
  },

  // HUBS
  hubsSection: {
    paddingVertical: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
  },
  viewAll: {
    fontSize: 12,
    color: '#9C27B0',
  },
  hubCard: {
    width: 120,
    marginRight: 12,
  },
  hubImg: {
    width: 120,
    height: 120,
    borderRadius: 12,
    marginBottom: 6,
    backgroundColor: '#EEE',
  },
  hubTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#222',
  },
  hubFans: {
    fontSize: 11,
    color: '#888',
  },

  // TABS
  tabsContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    marginTop: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#9C27B0',
  },
  tabText: {
    fontSize: 13,
    color: '#888',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#9C27B0',
    fontWeight: '700',
  },

  // POSTS
  feedContainer: {
    backgroundColor: '#F2F0F9',
    paddingVertical: 10,
  },
  postCard: {
    backgroundColor: 'white',
    marginHorizontal: 12,
    marginBottom: 12,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  smallAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  postUser: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222',
  },
  dot: {
    marginHorizontal: 4,
    color: '#888',
  },
  postTime: {
    fontSize: 12,
    color: '#888',
  },
  postHub: {
    fontSize: 11,
    color: '#9C27B0',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 2,
  },
  postCaption: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 10,
  },
  
  // CONTENT TYPES
  postImage: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    backgroundColor: '#EEE',
  },
  videoContainer: {
    position: 'relative',
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginTop: -25,
    marginLeft: -25,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  durationBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  durationText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
  pollContainer: {
    marginTop: 5,
  },
  pollRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    height: 40,
    backgroundColor: '#FAFAFA',
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  pollBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#E1BEE7',
  },
  pollLabel: {
    position: 'absolute',
    left: 12,
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
  },
  pollPercent: {
    position: 'absolute',
    right: 12,
    fontSize: 13,
    color: '#7B1FA2',
    fontWeight: '700',
  },
  pollFooter: {
    fontSize: 11,
    color: '#999',
    marginTop: 4,
  },
  threadContainer: {
    backgroundColor: '#F3E5F5',
    padding: 16,
    borderRadius: 12,
  },
  threadTitle: {
    fontSize: 12,
    color: '#7B1FA2',
    fontWeight: '600',
    marginBottom: 6,
  },
  threadBody: {
    fontSize: 14,
    color: '#4A148C',
    lineHeight: 20,
    marginBottom: 8,
  },
  readMore: {
    fontSize: 12,
    color: '#9C27B0',
    fontWeight: '600',
  },
  moodGrid: {
    flexDirection: 'row',
    height: 250,
    borderRadius: 12,
    overflow: 'hidden',
  },
  moodColumn: {
    flex: 1,
  },
  moodImageTop: {
    width: '100%',
    flex: 1,
    marginBottom: 2,
    marginRight: 2,
  },
  moodImageBottom: {
    width: '100%',
    flex: 1,
    marginRight: 2,
  },

  // FOOTER
  postFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
  },
  footerAction: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  footerCount: {
    fontSize: 13,
    color: '#555',
    marginLeft: 6,
  },

  // BOTTOM NAV
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    paddingBottom: Platform.OS === 'ios' ? 24 : 12,
    paddingTop: 8,
    height: Platform.OS === 'ios' ? 85 : 70,
  },
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  navLabel: {
    fontSize: 10,
    marginTop: 4,
    color: '#CCC',
  },
  navCenterBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#D8B4FE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#D8B4FE',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  }
});