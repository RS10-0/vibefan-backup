import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Image,
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// --- THEME & COLORS ---
const COLORS = {
  bg: '#F3F0FF',
  white: '#FFFFFF',
  dark: '#1A1B25',
  grey: '#6E727E',
  purple: '#6C5DD3',
  purpleLight: '#ECEAF9',
  orange: '#FF8F3F',
  orangeLight: '#FFF4EC',
  green: '#4CAF50',
  greenLight: '#E8F5E9',
  blue: '#3F8CFF',
  blueLight: '#E6F0FF',
  red: '#FF4757',
  pink: '#FF4081',
  yellow: '#FFC107',
  twPurple: '#A855F7',
  twPink: '#EC4899',
  twTeal: '#14B8A6',
};

// --- MOCK DATA ---
const MOMENTS = [
  {
    id: 1,
    title: 'Gaming Night Vibes',
    icon: 'game-controller',
    sub: 'Epic gaming sessions & late-night streams',
    members: '1.2k members',
    accent: COLORS.purple,
    layout: 'grid',
    mainImg: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80',
    thumbs: [
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=300&q=80'
    ],
    badge: 'Hot',
    extraCount: '+23 posts',
    btnGradient: ['#8E2DE2', '#4A00E0']
  },
  {
    id: 2,
    title: 'Foodie Adventures',
    icon: 'restaurant',
    sub: 'Delicious recipes & restaurant discoveries',
    members: '3.1k members',
    accent: COLORS.orange,
    bgAccent: COLORS.orangeLight,
    layout: 'grid',
    mainImg: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    thumbs: [
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=300&q=80'
    ],
    extraCount: '+92',
    btnGradient: ['#FF9966', '#FF5E62']
  },
  {
    id: 3,
    title: 'Cinema Club',
    icon: 'videocam',
    sub: 'Discussing the latest blockbusters',
    members: '5.6k members',
    accent: '#333',
    layout: 'cinema', 
    mainImg: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    nowWatching: {
      title: 'Oppenheimer Discussion Thread',
      watching: '456 watching'
    },
    thumbs: [
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=300&q=80',
      'https://images.unsplash.com/photo-1478720568477-152d9b164e63?auto=format&fit=crop&w=300&q=80'
    ],
    rating: 'Top Rated This Week',
    btnGradient: ['#434343', '#000000']
  },
  {
    id: 4,
    title: 'Live Music Drops',
    icon: 'musical-notes',
    sub: 'Live from the best music festivals worldwide',
    members: '2.4k members',
    accent: '#D500F9',
    layout: 'cinema',
    mainImg: 'https://images.unsplash.com/photo-1459749411177-287ce379c339?auto=format&fit=crop&w=800&q=80',
    thumbs: [
        'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&w=300&q=80',
        'https://images.unsplash.com/photo-1514525253440-b393452e3383?auto=format&fit=crop&w=300&q=80'
    ],
    status: 'Trending',
    extraCount: '+156',
    isLive: true,
    btnGradient: ['#DA22FF', '#9733EE']
  }
];

export default function Home() {
  const router = useRouter(); 

  // --- SHIMMER ANIMATION LOGIC ---
  const shimmerValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmerValue, {
        toValue: 1,
        duration: 2500,
        easing: Easing.bezier(0.4, 0, 0.6, 1),
        useNativeDriver: true,
      })
    ).start();
  }, [shimmerValue]);

  const translateX = shimmerValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-400, 400],
  });

  const handleJoinMoment = (item) => {
    router.push({
        pathname: "/moment/[id]", 
        params: { id: item.id, item: JSON.stringify(item) } 
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* --- HEADER --- */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <LinearGradient colors={['#6C5DD3', '#8E2DE2']} style={styles.logoIcon}>
            <Ionicons name="star" size={14} color="white" />
          </LinearGradient>
          <Text style={styles.logoText}>VibeFan</Text>
        </View>

        {/* FIXED: Changed <div> to <View> */}
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconBtn}>
            <Feather name="search" size={20} color="#4A4A6A" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/create')}>
            <Feather name="plus" size={20} color="#4A4A6A" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <View style={styles.notifDot} />
            <Feather name="bell" size={20} color="#4A4A6A" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* --- TRENDING BANNER --- */}
        <LinearGradient
          colors={[COLORS.twPurple, COLORS.twPink, COLORS.twTeal]} 
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.trendingCard}
        >
          <Animated.View style={[styles.shimmerBox, { transform: [{ translateX }] }]}>
            <LinearGradient
              colors={['transparent', 'rgba(255, 255, 255, 0.25)', 'transparent']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
          </Animated.View>

          <View style={styles.blurCircle1} />
          <View style={styles.blurCircle2} />

          <View style={styles.trendingBadge}>
            <MaterialCommunityIcons name="fire" size={14} color="#FFD700" />
            <Text style={styles.trendingLabel}>TRENDING NOW</Text>
          </View>
          <Text style={styles.trendingTitle}>Discover Hot Moments</Text>
          <Text style={styles.trendingSub}>Join the conversations everyone's talking about</Text>
        </LinearGradient>

        {/* --- CARDS --- */}
        {MOMENTS.map((item) => (
            <View key={item.id} style={styles.card}>
                <View style={styles.cardHeader}>
                    <View style={{flex:1}}>
                        <View style={styles.titleRow}>
                            <Text style={styles.cardTitle}>{item.title}</Text>
                            <Ionicons name={item.icon} size={20} color={item.accent} style={{marginLeft: 8}} />
                            {item.badge && (
                                <View style={[styles.smallBadge, {backgroundColor: item.accent + '20'}]}>
                                    <Text style={[styles.smallBadgeText, {color: item.accent}]}>{item.badge}</Text>
                                </View>
                            )}
                        </View>
                        <Text style={styles.cardSub}>{item.sub}</Text>
                    </View>
                </View>

                {item.layout === 'cinema' ? (
                      <View style={styles.darkMediaContainer}>
                         <ImageBackground source={{uri: item.mainImg}} style={styles.darkBgImage} imageStyle={{borderRadius: 16}}>
                             <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)']} style={styles.darkGradientOverlay} />
                             {item.nowWatching && (
                                 <View style={styles.glassContainer}>
                                     <Text style={styles.glassLabel}>Now Watching:</Text>
                                     <Text style={styles.glassTitle}>{item.nowWatching.title}</Text>
                                     <View style={styles.watcherRow}>
                                          <View style={styles.avatarsMini}>
                                              <Image source={{uri: 'https://randomuser.me/api/portraits/women/44.jpg'}} style={styles.avMini} />
                                              <Image source={{uri: 'https://randomuser.me/api/portraits/men/32.jpg'}} style={[styles.avMini, {marginLeft:-8}]} />
                                          </View>
                                          <Text style={styles.glassSub}>{item.nowWatching.watching}</Text>
                                     </View>
                                 </View>
                             )}
                             {item.isLive && (
                                  <View style={styles.liveBadge}>
                                      <View style={styles.liveDot} />
                                      <Text style={styles.liveText}>LIVE</Text>
                                  </View>
                             )}
                         </ImageBackground>
                      </View>
                ) : (
                    <View style={styles.gridContainer}>
                        <Image source={{uri: item.mainImg}} style={styles.gridMainImg} />
                        {item.thumbs && item.thumbs.length > 0 && (
                            <View style={styles.gridRightCol}>
                                {item.thumbs.map((thumb, idx) => (
                                    <Image key={idx} source={{uri: thumb}} style={styles.gridThumb} />
                                ))}
                                {item.extraCount && (
                                    <View style={[styles.moreOverlay, {bottom: 0, height: 85}]}>
                                        <Text style={styles.moreText}>{item.extraCount}</Text>
                                    </View>
                                )}
                            </View>
                        )}
                    </View>
                )}

                <View style={{marginTop: 12}}>
                    <View style={styles.metaRow}>
                        <View style={styles.avatarsRow}>
                        {[1,2,3].map((_, i) => (
                            <Image key={i} source={{uri: `https://randomuser.me/api/portraits/men/${20+i}.jpg`}} style={[styles.avatarOverlap, {zIndex: 3-i, marginLeft: i === 0 ? 0 : -10}]} />
                        ))}
                        </View>
                        <Text style={styles.memberCount}>{item.members}</Text>
                    </View>
                    
                    <TouchableOpacity activeOpacity={0.8} onPress={() => handleJoinMoment(item)}>
                        <LinearGradient 
                            colors={item.btnGradient} 
                            start={{x: 0, y: 0}}
                            end={{x: 1, y: 0}} 
                            style={[styles.gradientBtn, { shadowColor: item.btnGradient[0] }]}
                        >
                            <Text style={styles.joinBtnText}>Join Moment</Text>
                            <Feather name="arrow-right" size={18} color="white" />
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>
        ))}

        <View style={{height: 100}} /> 
      </ScrollView>

      {/* --- NAV BAR --- */}
      <View style={styles.bottomNav}>
         <TouchableOpacity style={styles.navItem} onPress={() => router.push('/')}> 
             <Ionicons name="home" size={24} color={COLORS.purple} />
             <Text style={[styles.navText, {color: COLORS.purple}]}>Home</Text>
         </TouchableOpacity>

         <TouchableOpacity style={styles.navItem} onPress={() => router.push('/explore')}>
             <Ionicons name="compass-outline" size={24} color={COLORS.grey} />
             <Text style={styles.navText}>Explore</Text>
         </TouchableOpacity>
         
         <TouchableOpacity 
            activeOpacity={0.7} 
            style={styles.fabContainer} 
            onPress={() => router.push('/create')}
         >
             <LinearGradient colors={['#6C5DD3', '#4A00E0']} style={styles.fab}>
                 <Feather name="plus" size={32} color="white" />
             </LinearGradient>
         </TouchableOpacity>

         <TouchableOpacity style={styles.navItem}>
             <Ionicons name="notifications-outline" size={24} color={COLORS.grey} />
             <Text style={styles.navText}>Alerts</Text>
         </TouchableOpacity>

         <TouchableOpacity style={styles.navItem} onPress={() => router.push('/profile')}>
             <Ionicons name="person-outline" size={24} color={COLORS.grey} />
             <Text style={styles.navText}>Profile</Text>
         </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scrollContent: { padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  logoIcon: { width: 28, height: 28, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  logoText: { fontSize: 22, fontWeight: '800', color: COLORS.purple, letterSpacing: -0.5 },
  headerIcons: { flexDirection: 'row', gap: 12 },
  iconBtn: { width: 40, height: 40, backgroundColor: 'white', borderRadius: 20, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 5 },
  notifDot: { position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.red, zIndex: 1, borderWidth: 1.5, borderColor: 'white' },
  trendingCard: { borderRadius: 24, padding: 24, marginBottom: 24, height: 190, justifyContent: 'center', overflow: 'hidden', position: 'relative' },
  shimmerBox: { position: 'absolute', top: 0, bottom: 0, width: 250, opacity: 0.6 },
  blurCircle1: { position: 'absolute', top: -20, left: -20, width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.15)' },
  blurCircle2: { position: 'absolute', bottom: -40, right: -10, width: 150, height: 150, borderRadius: 75, backgroundColor: 'rgba(255,255,255,0.1)' },
  trendingBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12, alignSelf: 'flex-start', marginBottom: 12 },
  trendingLabel: { color: 'white', fontWeight: '800', fontSize: 11, marginLeft: 4, letterSpacing: 0.5 },
  trendingTitle: { color: 'white', fontSize: 26, fontWeight: '800', marginBottom: 6, lineHeight: 32 },
  trendingSub: { color: 'rgba(255,255,255,0.9)', fontSize: 15, lineHeight: 22, maxWidth: '85%' },
  card: { backgroundColor: COLORS.white, borderRadius: 24, padding: 16, marginBottom: 20, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 4 },
  cardHeader: { marginBottom: 14 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  cardTitle: { fontSize: 20, fontWeight: '800', color: '#1A1B25' },
  cardSub: { fontSize: 14, color: COLORS.grey, lineHeight: 20 },
  smallBadge: { marginLeft: 8, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  smallBadgeText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  gridContainer: { flexDirection: 'row', gap: 10, height: 180, marginBottom: 16 },
  gridMainImg: { flex: 2, height: '100%', borderRadius: 16 },
  gridRightCol: { flex: 1, gap: 10 },
  gridThumb: { width: '100%', flex: 1, borderRadius: 16 },
  moreOverlay: { position: 'absolute', right: 0, width: '100%', borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.85)', justifyContent: 'center', alignItems: 'center' },
  moreText: { fontWeight: '800', fontSize: 16, color: '#333' },
  darkMediaContainer: { height: 220, borderRadius: 16, overflow: 'hidden', marginBottom: 16, backgroundColor: '#000' },
  darkBgImage: { width: '100%', height: '100%', justifyContent: 'flex-end', padding: 16 },
  darkGradientOverlay: { ...StyleSheet.absoluteFillObject },
  glassContainer: { backgroundColor: 'rgba(30,30,30,0.6)', padding: 12, borderRadius: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  glassLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: '600', marginBottom: 4 },
  glassTitle: { color: 'white', fontWeight: '700', fontSize: 15, marginBottom: 8 },
  watcherRow: { flexDirection: 'row', alignItems: 'center' },
  avatarsMini: { flexDirection: 'row', marginRight: 8 },
  avMini: { width: 18, height: 18, borderRadius: 9, borderWidth: 1, borderColor: 'white' },
  glassSub: { color: 'rgba(255,255,255,0.6)', fontSize: 12 },
  liveBadge: { position: 'absolute', top: 12, right: 12, backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#D500F9' },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#D500F9', marginRight: 6 },
  liveText: { color: 'white', fontWeight: '800', fontSize: 10 },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, gap: 10 },
  avatarsRow: { flexDirection: 'row' },
  avatarOverlap: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: COLORS.white },
  memberCount: { fontSize: 13, color: COLORS.grey, fontWeight: '600' },
  gradientBtn: { paddingVertical: 14, borderRadius: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  joinBtnText: { color: 'white', fontWeight: '700', fontSize: 16 },
  bottomNav: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: COLORS.white, height: 90, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingBottom: 25, borderTopLeftRadius: 30, borderTopRightRadius: 30, shadowColor: "#000", shadowOffset: { width: 0, height: -10 }, shadowOpacity: 0.08, shadowRadius: 20, elevation: 20 },
  navItem: { alignItems: 'center', justifyContent: 'center', top: 5 },
  navText: { fontSize: 10, marginTop: 5, color: COLORS.grey, fontWeight: '600' },
  fabContainer: { top: -35, shadowColor: COLORS.purple, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.4, shadowRadius: 15, elevation: 10 },
  fab: { width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', borderWidth: 4, borderColor: '#F3F0FF' },
});