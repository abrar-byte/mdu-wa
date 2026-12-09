export const EXAMPLE_NUMBERS = '628976322935\n62895412960994\n6289672035808';
export function parseNumbers(value) {
  return value.split(/[,\n\r]+/).map(number => number.trim()).filter(Boolean);
}
export function formatNumbers(numbers) {
  if (numbers.length < 2) return numbers[0] || '…';
  return `${numbers.slice(0, -1).join(', ')}, dan ${numbers.at(-1)}`;
}
export function validateNumbers(numbers) {
  if (!numbers.length) return 'Masukkan minimal 1 nomor untuk mengunduh gambar.';
  if (numbers.length > 10) return 'Maksimal 10 nomor. Hapus nomor tambahan untuk mengunduh.';
  if (numbers.some(number => !/^\+?\d+$/.test(number))) return 'Gunakan angka saja, dengan tanda + di awal jika diperlukan.';
  return '';
}
