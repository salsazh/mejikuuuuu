export function readStorage(key, fallbackValue) {
  if (typeof window === "undefined") return fallbackValue;

  try {
    const rawValue = window.localStorage.getItem(key);
    return rawValue ? JSON.parse(rawValue) : fallbackValue;
  } catch (error) {
    console.warn(`Gagal membaca localStorage: ${key}`, error);
    return fallbackValue;
  }
}

export function writeStorage(key, value) {
  if (typeof window === "undefined") return value;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Gagal menyimpan localStorage: ${key}`, error);
  }

  return value;
}
