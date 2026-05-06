import React from 'react';
import { View, ScrollView, Image, FlatList, StyleSheet, TextInput } from 'react-native';
import { Text, Searchbar, Chip, Avatar, Card, Button } from 'react-native-paper';
import { REGULAR,BOLD } from '../../Utility/FontFamilies';
const featuredDestinations = [
  {
    id: '1',
    title: 'Leh',
    rating: '4.8',
    reviews: 290,
    image: require('../../Assets/upcoming-destination/ladakh.jpg'),
  },
  {
    id: '2',
    title: 'Shimla',
    rating: '4.7',
    reviews: 1855,
    image: require('../../Assets/upcoming-destination/shimla.jpg'),
  },
  {
    id: '3',
    title: 'Spiti',
    rating: '4.8',
    reviews: 1855,
    image: require('../../Assets/upcoming-destination/kaza-spiti-valley.jpg'),
  },
   {
    id: '4',
    title: 'Rishikesh',
    rating: '4.9',
    reviews: 1855,
    image: require('../../Assets/dashboard/rishikesh.jpg'),
  },
];

const groupRides = [
  {
    id: '1',
    title: 'Leh to Spiti',
    date: 'Aug 10–14',
    image: require('../../Assets/upcoming-destination/kaza-spiti-valley.jpg'),
    rider: require('../../Assets/upcoming-ride/jagir.png'),
  },
  {
    id: '2',
    title: 'Manali',
    date: 'Aug 15–18',
    image: require('../../Assets/upcoming-destination/manali.jpg'),
    rider: require('../../Assets/upcoming-ride/amit.png'),
  },
  {
    id: '3',
    title: 'Shimla',
    date: 'Aug 20–25',
    image: require('../../Assets/upcoming-destination/shimla.jpg'),
    rider: require('../../Assets/upcoming-ride/pooja.jpg'),
  },
   {
    id: '4',
    title: 'Kashmir',
    date: 'Aug 25-30',
    image: require('../../Assets/dashboard/kashmir.jpg'),
    rider: require('../../Assets/upcoming-ride/neha.png'),
  },

];
const ridersData = [
  {
    id: '1',
    name: 'Alex',
    avatar: 'https://i.pravatar.cc/150?img=1',
    destination: 'Jaipur',
    distance: '10mi',
  },
  {
    id: '2',
    name: 'Ravi',
    avatar: 'https://i.pravatar.cc/150?img=2',
    destination: 'Delhi',
    distance: '15mi',
  },
  {
    id: '3',
    name: 'Nikita',
    avatar: 'https://i.pravatar.cc/150?img=3',
    destination: 'Manali',
    distance: '5mi',
  },
  {
    id: '4',
    name: 'Priya',
    avatar: 'https://i.pravatar.cc/150?img=4',
    destination: 'Agra',
    distance: '8mi',
  },
  {
    id: '5',
    name: 'Kabir',
    avatar: 'https://i.pravatar.cc/150?img=5',
    destination: 'Chandigarh',
    distance: '12mi',
  },
];

const RiderSlideCard = ({ rider }) => {
  return (
    <Card style={styles.card} mode="elevated">
      <View style={styles.content}>
        <Avatar.Image size={48} source={{ uri: rider.avatar }} />
        <View style={styles.textContent}>
          <Text style={styles.name}>{rider.name}</Text>
          <Text style={styles.subText}>
            Travelling to {rider.destination} {rider.distance}
          </Text>
        </View>
      </View>
    </Card>
  );
};
const Explore = () => {
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Explore</Text>

      <Searchbar
        placeholder="Search destinations, rides or riders..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        style={styles.searchBar}
        inputStyle={{ fontSize: 14 }}
      />

      <View style={styles.chipContainer}>
        {['Popular', 'Recommended', 'Adventure'].map(label => (
          <Chip key={label} style={styles.chip} textStyle={styles.chipText}>
            {label}
          </Chip>
        ))}
      </View>

      {/* Featured Destinations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Destinations</Text>
        <FlatList
          horizontal
          data={featuredDestinations}
          keyExtractor={item => item.id}
          contentContainerStyle={{ gap: 12, paddingHorizontal: 12 }}
          renderItem={({ item }) => (
            <Card style={styles.destinationCard}>
              <Card.Cover source={item.image} style={styles.cardImage} />
              <Card.Content>
                <Text style={styles.destinationTitle}>{item.title}</Text>
                <Text style={styles.rating}>⭐ {item.rating} {item.reviews} reviews</Text>
              </Card.Content>
            </Card>
          )}
        />
      </View>

      {/* Riders Near You */}
      <View style={styles.section}>
      <Text style={styles.sectionTitle}>Find Riders Going Near You</Text>
      <FlatList
        data={ridersData}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.sliderContainer}
        renderItem={({ item }) => <RiderSlideCard rider={item} />}
      />
    </View>

      {/* Group Rides */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Group Rides</Text>
        <FlatList
          horizontal
          data={groupRides}
          keyExtractor={item => item.id}
          contentContainerStyle={{ gap: 12, paddingHorizontal: 12 }}
          renderItem={({ item }) => (
            <Card style={styles.rideCard}>
              <Card.Cover source={item.image} style={styles.cardImage} />
              <Card.Content>
                <Text style={styles.rideTitle}>{item.title}</Text>
                <Text style={styles.rideDate}>{item.date}</Text>
              </Card.Content>
              <View style={styles.rideFooter}>
                <Avatar.Image size={30} source={item.rider} />
                <Button mode="contained" style={styles.joinButton}>Join</Button>
              </View>
            </Card>
          )}
        />
      </View>
    </ScrollView>
  );
};

export default Explore;

const styles = StyleSheet.create({
 container: {
    backgroundColor: '#fff',
    flex: 1,
    paddingTop: 50,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  searchBar: {
    marginHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#f2f2f2',
    marginBottom: 10,
  },
  chipContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 16,
  },
  chip: {
    backgroundColor: '#f1f1f1',
    borderRadius: 20,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  destinationCard: {
    width: 160,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom:10
  },
  cardImage: {
    height: 100,
  },
  destinationTitle: {
    fontWeight: '600',
    fontSize: 15,
    marginTop: 4,
  },
  rating: {
    fontSize: 13,
    color: '#6c6c6c',
  },
  riderCard: {
    marginHorizontal: 16,
    borderRadius: 12,
  },
  rideCard: {
    width: 180,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom:10
  },
  rideTitle: {
    fontWeight: 'bold',
    fontSize: 15,
    marginTop: 4,
  },
  rideDate: {
    fontSize: 13,
    color: '#6c6c6c',
  },
  rideFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingBottom: 10,
    paddingTop: 6,
  },
  joinButton: {
    borderRadius: 20,
    paddingHorizontal: 10,
    backgroundColor: '#007bff',
  },
  card: {
    width: 260,
    height: 80,
    marginRight: 12,
    borderRadius: 16,
    backgroundColor: '#E6F0FF',
    padding: 10,
    justifyContent: 'center',
    elevation: 2, // for Android
    shadowColor: '#000', // for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textContent: {
    marginLeft: 12,
    flex: 1,
  },
  name: {
    fontFamily: REGULAR,
    fontSize: 16,
    color: '#000000',
  },
  subText: {
    color: '#6C6C6C',
    fontSize: 13,
    fontFamily: REGULAR,
    marginTop: 2,
  },
  title: {
    fontSize: 20,
    fontFamily: BOLD,
    paddingHorizontal: 16,
    marginBottom: 10,
    color: '#000000',
  },
  sliderContainer: {
    paddingLeft: 16,
    paddingRight: 8,
    marginBottom:10
  },
});