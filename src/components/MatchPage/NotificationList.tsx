import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

const NotificationList = ({ notificationData }) => {

    console.log("=============================");
    console.log("=============================");
    console.log(notificationData);
    console.log("=============================");
    console.log("=============================");
  // Function to render notification items grouped by title
  const renderGroup = (title, data) => {
    if (!data) return null;

    return (
      <View style={styles.groupContainer}>
        { title!="This Week" &&
            <>
            <View className="my-1">
                <View className="h-px bg-gray-300 w-full" />
            </View>
            <Text style={styles.heading}>{title}</Text>
            </>
        }
        {Object.values(data).map((item, index) => (
          <View key={index} style={styles.notificationItem}>
            <Image
              source={item.image} // Assuming the image value is a number that represents an image URL
              style={styles.image}
            />
            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.date}>
                {new Date(item.date * 1000).toLocaleString()} {/* Formatting the date */}
              </Text>
            </View>
          </View>
        ))}
      </View>
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {renderGroup('This Week', notificationData.thisWeek)}
      {renderGroup('Last Week', notificationData.lastWeek)}
      {renderGroup('Last Month', notificationData.lastMonth)}
      {renderGroup('Other', notificationData.other)}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 10,
  },
  groupContainer: {
    marginBottom: 20,
  },
  heading: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  notificationItem: {
    flexDirection: 'row',
    marginBottom: 16,
    marginTop: 16,
    alignItems: 'center',
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    color: '#333',
  },
  date: {
    fontSize: 12,
    color: '#777',
  },
});

export default NotificationList;
