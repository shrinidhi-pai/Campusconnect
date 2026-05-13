// Format a Date object or ISO string to a readable format
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

// Truncate text to a specific length and add ellipsis
export const truncateText = (text, maxLength) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
};

// Default placeholder SVG as a data URI (no external file needed)
const DEFAULT_AVATAR = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#334155"/><circle cx="100" cy="75" r="35" fill="#94A3B8"/><ellipse cx="100" cy="170" rx="55" ry="45" fill="#94A3B8"/></svg>')}`;

const DEFAULT_ITEM_IMAGE = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#1E293B"/><rect x="150" y="90" width="100" height="80" rx="8" fill="#334155"/><circle cx="200" cy="120" r="15" fill="#64748B"/><polygon points="155,165 185,135 215,155 245,125 245,165" fill="#64748B" opacity="0.7"/><text x="200" y="210" text-anchor="middle" fill="#64748B" font-family="sans-serif" font-size="14">No Image</text></svg>')}`;

// Helper to get image URL handling both absolute and relative paths
export const getImageUrl = (imagePath, type = 'avatar') => {
  const placeholder = type === 'item' ? DEFAULT_ITEM_IMAGE : DEFAULT_AVATAR;
  if (!imagePath) return placeholder;
  if (imagePath.startsWith('http')) return imagePath;
  if (imagePath.startsWith('data:')) return imagePath;
  return `${import.meta.env.VITE_API_URL || ''}${imagePath}`;
};

// List of all categories
export const itemCategories = [
  'Electronics',
  'ID Cards',
  'Wallets',
  'Bags',
  'Books',
  'Keys',
  'Accessories',
  'Documents',
  'Other',
];
