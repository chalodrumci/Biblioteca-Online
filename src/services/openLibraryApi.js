const BASE_URL = 'https://openlibrary.org';

export const searchBooks = async (query) => {
  const response = await fetch(`${BASE_URL}/search.json?q=${encodeURIComponent(query)}`);
  if (!response.ok) throw new Error('Error fetching books');
  return response.json();
};

export const getBookDetails = async (isbn) => {
  const response = await fetch(`${BASE_URL}/isbn/${isbn}.json`);
  if (!response.ok) throw new Error('Error fetching book details');
  return response.json();
};

export const getBookCoverUrl = (isbn) => {
  return `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;
};
