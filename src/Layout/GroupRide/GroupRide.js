import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Appbar, Avatar, Text, Chip, Divider } from 'react-native-paper';

const riders = [
  {
    id: '1',
    name: 'John Doe',
    rating: 4.8,
    distance: '2 mi',
    avatar: require('../../Assets/upcoming-ride/arnab.jpg'),
    tags: ['Free Wi-Fi', 'Electric vehicle'],
  },
  {
    id: '2',
    name: 'Mohd jagir',
    rating: 4.6,
    distance: '3.4 mi',
    avatar: require('../../Assets/upcoming-ride/jagir.png'),
    tags: ['Non-smoking'],
  },
  {
    id: '3',
    name: 'Amit kumar',
    rating: 4.9,
    distance: '4.0 mi',
    avatar: require('../../Assets/upcoming-ride/amit.png'),
    tags: ['Eco-friendly', 'Bike rack'],
  },
  {
    id: '4',
    name: 'Pooja',
    rating: 4.7,
    distance: '5.3 mi',
    avatar: require('../../Assets/upcoming-ride/pooja.jpg'),
    tags: ['Child seat'],
  },
  {
    id: '5',
    name: 'Neha',
    rating: 4.7,
    distance: '5.3 mi',
    avatar: require('../../Assets/upcoming-ride/neha.png'),
    tags: [],
  },
  {
    id: '5',
    name: 'Sumit',
    rating: 4.7,
    distance: '5.3 mi',
    avatar: require('../../Assets/upcoming-ride/amit.png'),
    tags: [],
  },
  {
    id: '6',
    name: 'Rubina',
    rating: 4.7,
    distance: '5.3 mi',
    avatar: require('../../Assets/upcoming-ride/neha.png'),
    tags: [],
  },
];

const GroupRide = () => {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Avatar.Image size={56} source={item.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <View style={styles.subInfo}>
          <Text style={styles.rating}>{item.rating} ⭐</Text>
          <Text style={styles.distance}>  {item.distance}</Text>
        </View>
        <View style={styles.tags}>
          {item.tags.map((tag, index) => (
            <Chip key={index} style={styles.chip} textStyle={styles.chipText}>
              {tag}
            </Chip>
          ))}
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Appbar.Header style={styles.header}>
        <Appbar.BackAction onPress={() => {}} />
        <Appbar.Content title="Rider List" titleStyle={styles.headerTitle} />
      </Appbar.Header>

      <FlatList
        data={riders}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <>
            {renderItem({ item })}
            {index < riders.length - 1 && <Divider />}
          </>
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

export default GroupRide;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#fff',
    elevation: 0,
  },
  headerTitle: {
    fontWeight: 'bold',
    fontSize: 20,
    color: '#000',
  },
  listContent: {
    paddingBottom: 16,
  },
  item: {
    flexDirection: 'row',
    padding: 16,
    gap: 16,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#000',
  },
  subInfo: {
    flexDirection: 'row',
    marginVertical: 4,
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    color: '#000',
  },
  distance: {
    fontSize: 14,
    color: '#6C6C6C',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  chip: {
    backgroundColor: '#F5F5F5',
    borderRadius: 16,
    paddingHorizontal: 4,
    height: 28,
  },
  chipText: {
    fontSize: 12,
    color: '#000',
  },
});