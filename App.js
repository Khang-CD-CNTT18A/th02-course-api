import React, {
  useState,
  useEffect,
  useCallback,
} from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  StatusBar,
  SafeAreaView,
  Keyboard,
  Platform,
} from 'react-native';

import CourseCard from './src/components/CourseCard';
import { fetchCourses } from './src/api/coursesApi';

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [keyword, setKeyword] = useState('');

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchCourses();
      setCourses(data);
    } catch (err) {
      setCourses([]);
      setError(
        'Không thể tải học liệu. Vui lòng kiểm tra kết nối Internet và thử lại.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const search = keyword.trim().toLowerCase();

  const filteredCourses = courses.filter(
    (course) =>
      course.title.toLowerCase().includes(search) ||
      course.body.toLowerCase().includes(search)
  );

  const handleReload = () => {
    if (loading) return;

    Keyboard.dismiss();
    loadCourses();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <Text style={styles.label}>TH02 • REST API</Text>
        <Text style={styles.title}>Danh sách học liệu</Text>
        <Text style={styles.subtitle}>
          Học liệu được tải từ REST API
        </Text>
      </View>

      <View style={styles.searchBox}>
        <TextInput
          style={styles.input}
          placeholder="Tìm theo tiêu đề hoặc nội dung..."
          placeholderTextColor="#64748B"
          value={keyword}
          onChangeText={setKeyword}
          autoCapitalize="none"
          returnKeyType="search"
        />

        {keyword.length > 0 && (
          <Pressable onPress={() => setKeyword('')}>
            <Text style={styles.clearText}>Xóa</Text>
          </Pressable>
        )}
      </View>

      <Pressable
        style={[
          styles.reloadButton,
          loading && styles.disabledButton,
        ]}
        onPress={handleReload}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Đang tải...' : 'Tải lại dữ liệu'}
        </Text>
      </Pressable>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={styles.message}>
            Đang tải danh sách học liệu...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorTitle}>Lỗi kết nối</Text>
          <Text style={styles.message}>{error}</Text>

          <Pressable
            style={styles.retryButton}
            onPress={handleReload}
          >
            <Text style={styles.buttonText}>Thử lại</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.listContainer}>
          <Text style={styles.count}>
            Tìm thấy: {filteredCourses.length} học liệu
          </Text>

          <FlatList
            data={filteredCourses}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <CourseCard course={item} />
            )}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <View style={styles.empty}>
                <Text style={styles.message}>
                  Không có kết quả.
                </Text>
              </View>
            }
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,
    paddingHorizontal: 18,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 18,
  },
  label: {
    color: '#2563EB',
    fontSize: 13,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 8,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 6,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#1E293B',
    paddingVertical: 14,
  },
  clearText: {
    color: '#DC2626',
    fontWeight: '600',
    padding: 8,
  },
  reloadButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContainer: {
    flex: 1,
  },
  count: {
    color: '#475569',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 14,
  },
  listContent: {
    paddingBottom: 24,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  message: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 12,
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#DC2626',
  },
  retryButton: {
    backgroundColor: '#DC2626',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 30,
    marginTop: 20,
  },
  empty: {
    padding: 24,
    alignItems: 'center',
  },
});