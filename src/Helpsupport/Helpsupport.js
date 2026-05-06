import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Appbar,Text, List, Button, Avatar } from 'react-native-paper';
import { REGULAR,BOLD } from '../Utility/FontFamilies';
const Helpsupport = ({navigation}) => {
    return (
        
        <ScrollView contentContainerStyle={styles.container}>
         <Appbar.Header style={styles.header} mode="center-aligned">
                <Appbar.BackAction onPress={() => navigation.goBack()} />
                <Appbar.Content title="Help & Support" titleStyle={styles.title} />
            </Appbar.Header>
            <Text style={styles.sectionTitle}>Help Topics</Text>

            <List.Item
                title="Account Help"
                left={() => <Avatar.Icon icon="account-outline" size={36} style={styles.icon} />}
                right={() => <List.Icon icon="chevron-right" />}
            />
            <List.Item
                title="Payment Issues"
                left={() => <Avatar.Icon icon="credit-card-outline" size={36} style={styles.icon} />}
                right={() => <List.Icon icon="chevron-right" />}
            />
            <List.Item
                title="Ride Assistance"
                left={() => <Avatar.Icon icon="bike" size={36} style={styles.icon} />}
                right={() => <List.Icon icon="chevron-right" />}
            />
            <List.Item
                title="Safety"
                left={() => <Avatar.Icon icon="shield-check-outline" size={36} style={styles.icon} />}
                right={() => <List.Icon icon="chevron-right" />}
            />

            <Text style={styles.sectionTitle}>FAQs</Text>
            <List.Item
                title="How do I create a new ride?"
                right={() => <List.Icon icon="chevron-right" />}
            />
            <List.Item
                title="What should I bring on a ride?"
                right={() => <List.Icon icon="chevron-right" />}
            />
            <List.Item
                title="How do I find a riding buddy?"
                right={() => <List.Icon icon="chevron-right" />}
            />

            <Text style={styles.sectionTitle}>Contact Us</Text>
            <View style={styles.chatSection}>
                <Avatar.Icon icon="message-text-outline" size={60} style={styles.chatIcon} />
                <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.chatTitle}>Need more help?</Text>
                    <Button
                        mode="contained"
                        style={styles.chatButton}
                        labelStyle={{ fontFamily: BOLD }}
                        onPress={() => { }}
                    >
                        Chat with us
                    </Button>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#FFFFFF',
    },
    sectionTitle: {
        fontSize: 20,
        fontFamily: BOLD,
        marginBottom: 10,
        marginTop: 20,
        color: '#000000',
    },
    icon: {
        backgroundColor: '#E6F0FF',
    },
    chatSection: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 12,
    },
    chatIcon: {
        backgroundColor: '#007BFF',
    },
    chatTitle: {
        fontSize: 16,
        fontFamily: REGULAR,
        marginBottom: 6,
        color: '#000000',
    },
    chatButton: {
        borderRadius: 12,
        backgroundColor: '#007BFF',
        width: 140,
    },
    header: {
    backgroundColor: '#fff',
    elevation: 0,
  },
});

export default Helpsupport;
