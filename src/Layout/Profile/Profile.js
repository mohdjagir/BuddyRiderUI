import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Appbar, Avatar, Button, Text, List, Divider } from 'react-native-paper';

const Profile = ({navigation}) => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Appbar.Header style={styles.header} mode="center-aligned">
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Profile" titleStyle={styles.title} />
      </Appbar.Header>

      {/* Profile Info */}
      <View style={styles.profileSection}>
        <Avatar.Image
          source={require('../../Assets/upcoming-ride/amit.png')} // Replace with your avatar image
          size={90}
          style={styles.avatar}
        />
        <Text variant="titleMedium" style={styles.name}>Cameron Williamson</Text>
        <Text variant="bodyMedium" style={styles.email}>cameron@example.com</Text>

        <Button mode="contained" onPress={() => {}} style={styles.editButton}>
          Edit Profile
        </Button>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text variant="titleMedium" style={styles.statValue}>12</Text>
            <Text variant="bodySmall">Rides</Text>
          </View>
          <View style={styles.statBox}>
            <Text variant="titleMedium" style={styles.statValue}>4.8</Text>
            <View style={{ flexDirection: 'row' }}>
              {Array(5).fill(0).map((_, i) => (
                <Text key={i}>⭐</Text>
              ))}
            </View>
          </View>
        </View>
      </View>

      {/* Options */}
      <View style={styles.menu}>
        <List.Item
          title="Personal Info"
          left={() => <List.Icon icon="account-outline" />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {}}
        />
        <Divider />
        <List.Item
          title="Ride Preferences"
          left={() => <List.Icon icon="check-circle-outline" />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {}}
        />
        <Divider />
        <List.Item
          title="Payment Methods"
          left={() => <List.Icon icon="credit-card-outline" />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {}}
        />
        <Divider />
        <List.Item
          title="Notification Settings"
          left={() => <List.Icon icon="bell-outline" />}
          right={() => <List.Icon icon="chevron-right" />}
          onPress={() => {}}
        />
      </View>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#fff',
    elevation: 0,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#000',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatar: {
    marginBottom: 12,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: 4,
    color: '#000',
  },
  email: {
    color: '#6C6C6C',
    marginBottom: 12,
  },
  editButton: {
    backgroundColor: '#007BFF',
    borderRadius: 8,
    paddingHorizontal: 20,
    marginTop: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    gap: 40,
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#000',
  },
  menu: {
    marginTop: 20,
    paddingHorizontal: 10,
  },
});
