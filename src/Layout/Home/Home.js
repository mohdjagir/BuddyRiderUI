import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Image,
  FlatList,
  TouchableOpacity,
  Dimensions,
  StyleSheet
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar, Icon } from 'react-native-paper';
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { REGULAR, BOLD } from '../../Utility/FontFamilies';
import { StatusBar } from 'react-native';
import { useSelector } from 'react-redux';
import CommonMultiFAB from '../../Shared/FAB/CommonMultiFAB';
import * as colorCode from '../../Utility/Color';
const { width } = Dimensions.get('window');

const rides = [
  {
    id: '1',
    title: 'Delhi to Spiti',
    date: 'Aug 10 – Aug 14',
    distance: '300 km',
    spots: '2 spots left',
    image: require('../../Assets/dashboard/Best-weekend-getaways-7.png')
  },
  {
    id: '2',
    title: 'Manali to Ladakh',
    date: 'Sep 5 – Sep 10',
    distance: '450 km',
    spots: '5 spots left',
    image: require('../../Assets/dashboard/ladakh.jpg')
  },
  {
    id: '3',
    title: 'Delhi to Kashmir',
    date: 'Sep 5 – Sep 10',
    distance: '450 km',
    spots: '5 spots left',
    image: require('../../Assets/dashboard/kashmir.jpg')
  },
  {
    id: '4',
    title: 'Delhi to Rishikesh',
    date: 'Sep 5 – Sep 10',
    distance: '450 km',
    spots: '5 spots left',
    image: require('../../Assets/dashboard/rishikesh.jpg')
  },
];

const Stories = [
  {
    id: '1',
    title: 'Delhi to Spiti',
    date: 'Aug 10 – Aug 14',
    distance: '300 km',
    spots: '2 spots left',
    image: require('../../Assets/dashboard/Best-weekend-getaways-7.png')
  },
  {
    id: '2',
    title: 'Manali to Ladakh',
    date: 'Sep 5 – Sep 10',
    distance: '450 km',
    spots: '5 spots left',
    image: require('../../Assets/dashboard/ladakh.jpg')
  },
  {
    id: '3',
    title: 'Delhi to Kashmir',
    date: 'Sep 5 – Sep 10',
    distance: '450 km',
    spots: '5 spots left',
    image: require('../../Assets/dashboard/kashmir.jpg')
  },
  {
    id: '4',
    title: 'Delhi to Rishikesh',
    date: 'Sep 5 – Sep 10',
    distance: '450 km',
    spots: '5 spots left',
    image: require('../../Assets/dashboard/rishikesh.jpg')
  },
];

const groupRides = [
  require('../../Assets/upcoming-destination/ladakh.jpg'),
  require('../../Assets/upcoming-destination/kaza-spiti-valley.jpg'),
  require('../../Assets/upcoming-destination/shimla.jpg'),
  require('../../Assets/upcoming-destination/manali.jpg'),
];
const ourActivities = [
  require('../../Assets/Events/paraglading.jpg'),
  require('../../Assets/Events/riverrafting.jpg'),
  require('../../Assets/Events/ice-scating.png'),
  require('../../Assets/Events/hiking-mountain.jpg'),
];

const avatars = [
  { id: '1', name: 'Arnab', location: 'Udaipur', image: require('../../Assets/upcoming-ride/arnab.jpg') },
  { id: '2', name: 'Mohd Jagir', location: 'Manali', image: require('../../Assets/upcoming-ride/jagir.png') },
  { id: '3', name: 'Amit Kumar', location: 'Goa', image: require('../../Assets/upcoming-ride/amit.png') },
  { id: '4', name: 'Pooja', location: 'Shimla', image: require('../../Assets/upcoming-ride/pooja.jpg') },
  { id: '5', name: 'Neha', location: 'Nanital', image: require('../../Assets/upcoming-ride/neha.png') },
  { id: '6', name: 'Sekhar', location: 'Rishikesh', image: require('../../Assets/upcoming-ride/amit.png') },
  { id: '7', name: 'Narendra', location: 'Mumbai', image: require('../../Assets/upcoming-ride/amit.png') },
];

// common fab
export const rideFABActions = (navigation) => [
  {
    key: 'createRide',
    icon: 'motorbike',
    label: 'Create Ride',
    styles:{backgroundColor:colorCode.SKYBLUE},
    onPress: () => navigation.navigate('CreateRide'),
  },
  {
    key: 'joinRide',
    icon: 'account-group',
    label: 'Join Ride',
    
    onPress: () => navigation.navigate('ExploreRides'),
  },
 
  {
    key: 'help',
    icon: 'help-circle',
    label: 'Help & Support',
    onPress: () => navigation.navigate('HelpSupport'),
  },
];

export default function Home({ navigation }) {
  const [defaultTab, setSelectedTab] = useState("All")
  const userData = useSelector(state => state.auth.user);
  console.log(userData, '<==userData in home');
  //tab change function
  const tabChangeFuc = (tab_value) => {
    setSelectedTab(tab_value);
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar
        barStyle="light-content"
        translucent={true}
      />
      <View style={styles.statusBarBackground} />
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            {userData?.profilePicture ? (
              <Avatar.Image size={48} source={{ uri: userData?.profilePicture }} />
            ) : (
              <Avatar.Text size={48} label={userData?.firstName?.substring(0, 1).toUpperCase() + userData?.lastName?.substring(0, 1).toUpperCase() || 'U'} />
            )}
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.helloText}>Welcome Back!</Text>
              <Text style={styles.nameText}>{userData?.firstName} {userData?.lastName}</Text>
            </View>
            <Ionicons name="notifications-outline" size={24} color="#007BFF" style={{ marginLeft: 'auto' }} />
          </View>

          <View style={styles.searchBox}>
            <Ionicons name="search" size={20} color="#6C6C6C" style={{ marginRight: 10 }} />
            <TextInput placeholder="Search" style={styles.input} placeholderTextColor="#6C6C6C" />
            {/* <View style={styles.searchIconBox}>
            <Ionicons name="options-outline" size={20} color="#fff" />
          </View> */}
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Rides</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.tabs}>
            {['All', 'Popular', 'Recommended', 'Most Visited'].map((tab, index) => (
              <Text key={index} style={tab === defaultTab ? styles.activeTab : styles.inactiveTab} onPress={() => tabChangeFuc(tab)}>{tab}</Text>
            ))}
          </View>

          <FlatList
            horizontal
            data={rides}
            keyExtractor={item => item.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.rideCard}>
                <Image source={item.image} style={styles.rideImage} />
                <View style={{ padding: 10 }}>
                  <Text style={styles.rideTitle}>{item.title}</Text>
                  <Text style={styles.rideDetail}><Ionicons name="arrow-forward" size={14} color="#007BFF" /> {item.date}</Text>
                  <Text style={styles.rideDetail}><FontAwesome name="car" size={14} color="#007BFF" /> {item.distance}   {item.spots}</Text>
                </View>
              </View>
            )}
          />

          <Text style={styles.sectionTitle}>Upcoming Group Destination</Text>

          <FlatList
            horizontal
            data={groupRides}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <Image source={item} style={styles.groupImage} />
            )}
          />



          <Text style={styles.sectionTitle}>Solo Riders Looking for Buddies</Text>
          <FlatList
            horizontal
            data={avatars}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.avatarContainer}>
                <Avatar.Image size={56} source={item.image} />
                <Text style={styles.avatarName}>{item.name}</Text>
                <Text style={styles.avatarLocation}>{item.location}</Text>
              </View>
            )}
          />
          <Text style={styles.sectionTitle}>Popular Activities</Text>

          <FlatList
            horizontal
            data={ourActivities}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <Image source={item} style={styles.groupImage} />
            )}
          />
          <Text style={styles.sectionTitle}>Our Stories</Text>
          <FlatList
            horizontal
            data={Stories}
            keyExtractor={item => item.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.rideCard}>
                <Image source={item.image} style={styles.rideImage} />
                <View style={{ padding: 10 }}>
                  <Text style={styles.rideTitle}>{item.title}</Text>
                  <Text style={styles.rideDetail}><Ionicons name="arrow-forward" size={14} color="#007BFF" /> {item.date}</Text>
                  {/* <Text style={styles.rideDetail}><FontAwesome name="car" size={14} color="#007BFF" /> {item.distance}   {item.spots}</Text> */}
                </View>
              </View>
            )}
          />
        </ScrollView>

        {/* <TouchableOpacity style={styles.fab}>
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity> */}
        <CommonMultiFAB actions={rideFABActions(navigation)} onActionPress={key => console.log(key)}/>
      </View>
    </SafeAreaView>

  );
}

const styles = StyleSheet.create({
  statusBarBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: StatusBar.currentHeight || 24,
    backgroundColor: '#007BFF',
    zIndex: 1000,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  helloText: {
    fontSize: 16,
    color: '#007BFF',
    fontFamily: BOLD,
  },
  nameText: {
    fontSize: 16,
    fontFamily: REGULAR,
    color: '#000000',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F0FF',
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 48,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontFamily: REGULAR,
  },
  searchIconBox: {
    backgroundColor: '#007BFF',
    padding: 8,
    borderRadius: 10,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 19,
    fontFamily: BOLD,
    color: '#000000',
    marginVertical: 8,
    fontWeight: '800',
    marginTop: 20
  },
  seeAll: {
    color: '#007BFF',
    fontFamily: REGULAR,
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 12,
  },
  activeTab: {
    color: '#007BFF',
    fontFamily: REGULAR,
  },
  inactiveTab: {
    color: '#6C6C6C',
    fontFamily: REGULAR,
  },
  rideCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 16,
    width: width * 0.8,
    elevation: 4,
    marginBottom: 10
  },
  rideImage: {
    width: '100%',
    height: 160,
  },
  rideTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    color: '#000000',
    marginBottom: 4,
    fontWeight: '700'
  },
  rideDetail: {
    fontSize: 12,
    fontFamily: REGULAR,
    color: '#6C6C6C',
    marginBottom: 2,
  },
  groupImage: {
    width: width * 0.5,
    height: 120,
    borderRadius: 16,
    marginRight: 16,
    marginTop: 10
  },
  avatarContainer: {
    alignItems: 'center',
    marginRight: 20,
    marginTop: 10,
  },
  avatarName: {
    fontFamily: REGULAR,
    fontSize: 14,
    color: '#000',
    marginTop: 6,
  },
  avatarLocation: {
    fontFamily: REGULAR,
    fontSize: 12,
    color: '#6C6C6C',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#007BFF',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },
});
