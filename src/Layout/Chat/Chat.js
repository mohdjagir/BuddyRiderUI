import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Avatar, Text, Searchbar, IconButton } from 'react-native-paper';
import { REGULAR,BOLD } from '../../Utility/FontFamilies';
const chatData = [
  {
    id: '1',
    name: 'Joshua',
    message: 'Can’t wait for the ride!',
    time: '11:21 AM',
    avatar: 'https://i.pravatar.cc/150?img=5',
  },
  {
    id: '2',
    name: 'Alex',
    message: 'Yes, I’m nearby',
    time: '10:45 AM',
    avatar: 'https://i.pravatar.cc/150?img=6',
  },
  {
    id: '3',
    name: 'Freddie',
    message: 'I’ll meet you at 9.00',
    time: 'Sat',
    avatar: 'https://i.pravatar.cc/150?img=7',
  },
  {
    id: '4',
    name: 'Group Ride',
    message: 'Alex: Let’s plan the stop',
    time: 'Sat',
    avatar: 'https://i.pravatar.cc/150?img=8',
  },
];

const Chat = () => {
  const renderItem = ({ item }) => (
    <View style={styles.chatItem}>
      <Avatar.Image size={48} source={{ uri: item.avatar }} />
      <View style={styles.messageContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.message}>{item.message}</Text>
      </View>
      <Text style={styles.time}>{item.time}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Chats</Text>
        <IconButton icon="plus" size={20} onPress={() => {}} />
      </View>
      <Searchbar
        placeholder="Search"
        style={styles.searchbar}
        inputStyle={{ fontFamily: REGULAR }}
      />
      <FlatList
        data={chatData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.chatList}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 6,
  },
  title: {
    fontSize: 26,
    fontFamily: BOLD,
    color: '#000',
  },
  searchbar: {
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 12,
    backgroundColor: '#F2F2F2',
  },
  chatList: {
    paddingHorizontal: 16,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomColor: '#EDEDED',
    borderBottomWidth: 1,
  },
  messageContainer: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontFamily: REGULAR,
    color: '#000',
  },
  message: {
    fontSize: 14,
    color: '#6C6C6C',
    fontFamily: REGULAR,
  },
  time: {
    fontSize: 12,
    color: '#6C6C6C',
    fontFamily: REGULAR,
  },
});

export default Chat;
