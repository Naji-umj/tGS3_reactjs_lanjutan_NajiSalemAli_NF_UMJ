import axios from 'axios'

// Gunakan baseURL dari tugas (Public API)
export const api = axios.create({
baseURL: 'https://akmal-bc.karyakreasi.id/api',
  headers: { 'Content-Type': 'application/json' }
})

// Util: bantu temukan nama field yang mungkin berbeda di API
export const getNama = (obj) => obj?.name ?? obj?.nama ?? obj?.title ?? ''
export const getId = (obj) => obj?.id ?? obj?._id ?? obj?.uuid ?? obj?.ID ?? obj?.Id ?? null