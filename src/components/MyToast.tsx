// ToastConfig.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Toast from 'react-native-toast-message';

const MyToast = {
    success: ({ text1, text2, ...rest }) => (
        <View style={[styles.container, styles.success]}>
            <Text style={styles.title}>{text1}</Text>
            {text2 ? <Text style={styles.message}>{text2}</Text> : null}
        </View>
    ),
    error: ({ text1, text2, ...rest }) => (
        <View style={[styles.container, styles.error]}>
            <Text style={styles.title}>{text1}</Text>
            {text2 ? <Text style={styles.message}>{text2}</Text> : null}
        </View>
    ),
    info: ({ text1, text2, ...rest }) => (
        <View style={[styles.container, styles.info]}>
            <Text style={styles.title}>{text1}</Text>
            {text2 ? <Text style={styles.message}>{text2}</Text> : null}
        </View>
    ),
};

const styles = StyleSheet.create({
    container: {
        width: '90%',
        padding: 10,
        borderRadius: 8,
        marginTop: 10,
        elevation: 4,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
    },
    title: {
        fontWeight: 'bold',
        fontSize: 16,
        color: '#fff',
    },
    message: {
        fontSize: 14,
        color: '#fff',
    },
    success: { backgroundColor: '#4CAF50' },
    error: { backgroundColor: '#F44336' },
    info: { backgroundColor: '#2196F3' },
});

export default MyToast;
