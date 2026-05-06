import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Appbar, List, Avatar, Button, Card, Text } from 'react-native-paper';
import { removeItem, TOKEN } from '../../Utility/AsyncStorage';
import { NAVIGATION_NAME } from '../../AppData/NavigationName';
import { logout } from '../../Redux/AuthSlice/AuthSlice';
import { useDispatch } from 'react-redux';
import { persistor } from '../../Redux/Store';

const Setting = ({ navigation }) => {
  const dispatch = useDispatch();
  const handleLogOut = () => {
    dispatch(logout());
    persistor.purge();
  }
  return (
    <View style={styles.container}>
      {/* Appbar */}
      <Appbar.Header style={styles.header}>
        {/* <Appbar.BackAction onPress={() => {}} /> */}
        <Appbar.Content title="Settings" titleStyle={styles.title} />
      </Appbar.Header>

      {/* Body */}
      <ScrollView contentContainerStyle={styles.body}>
        {/* Upgrade Banner */}
        <Card style={styles.banner}>
          <Card.Content style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Avatar.Icon icon="star" size={40} color="#fff" style={styles.bannerIcon} />
            <View style={{ flex: 1, paddingLeft: 10 }}>
              <Text variant="titleSmall" style={{ color: '#fff', fontWeight: 'bold' }}>
                Upgrade Plan to Unlock More!
              </Text>
              <Text style={{ color: '#fff' }}>Enjoy all the benefits and explore more</Text>
            </View>
          </Card.Content>
        </Card>

        {/* Settings List */}
        <List.Section>
          <List.Item
            title="Personal Info"
            left={() => <List.Icon icon="account" color="#007BFF" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => navigation.navigate('Profile')}
          />
          <List.Item
            title="Help & Support"
            left={() => <List.Icon icon="help-circle-outline" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => navigation.navigate('Helpsupport')}
          />
          <List.Item
            title="Travel Preferences"
            left={() => <List.Icon icon="car" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => { }}
          />
          <List.Item
            title="Billing & Subscriptions"
            left={() => <List.Icon icon="credit-card-outline" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => { }}
          />
          <List.Item
            title="Account & Security’s"
            left={() => <List.Icon icon="shield-lock-outline" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={() => { }}
          />
          <List.Item
            title="Logout"
            left={() => <List.Icon icon="logout" />}
            right={() => <List.Icon icon="chevron-right" />}
            onPress={handleLogOut}
          />
        </List.Section>
      </ScrollView>
    </View>
  );
};

export default Setting;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: 'white',
    elevation: 0,
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
    color: '#000',
  },
  body: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  banner: {
    backgroundColor: '#007BFF',
    borderRadius: 12,
    marginBottom: 24,
  },
  bannerIcon: {
    backgroundColor: 'transparent',
  },
});
