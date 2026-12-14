import dayjs from 'dayjs';

export const today = () => dayjs().format('YYYY-MM-DD');
export const formatChatDate = value => value ? dayjs(value).format('DD/MM/YYYY') : '…';

export function normalizeTelkomselNumber(value) {
  const number = value.trim();
  if (!number || !/^\d+$/.test(number)) return number;
  return /^(0|62)/.test(number) ? number : `0${number}`;
}

export function validateTelkomselNumber(value) {
  if (!value.trim()) return 'Masukkan nomor untuk mengunduh gambar.';
  if (!/^\d+$/.test(value.trim())) return 'Gunakan angka saja untuk nomor.';
  return '';
}
