const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export async function fetchCourses() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Lỗi HTTP: ${response.status}`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Dữ liệu API không hợp lệ');
  }

  return data.filter(
    (item) =>
      item &&
      typeof item.id === 'number' &&
      typeof item.title === 'string' &&
      typeof item.body === 'string'
  );
}