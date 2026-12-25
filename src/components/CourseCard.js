import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CourseCard({ course }) {
  return (
    <View style={styles.card}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          HỌC LIỆU #{course.id}
        </Text>
      </View>

      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.description}>{course.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 2,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 12,
  },
  badgeText: {
    color: '#1D4ED8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    lineHeight: 25,
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 23,
  },
});