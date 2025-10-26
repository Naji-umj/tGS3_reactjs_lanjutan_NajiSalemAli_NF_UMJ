import React, { useEffect, useState } from 'react'
import { api, getNama, getId } from '../api'

export default function Genre() {
  const [list, setList] = useState([])
  const [nama, setNama] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await api.get('/genres')
      const data = Array.isArray(res.data) ? res.data : (res.data?.data ?? [])
      setList(data)
    } catch (err) {
      setError('Gagal memuat data genre. Periksa koneksi atau endpoint /genres.')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!nama.trim()) return alert('Nama genre tidak boleh kosong.')
    try {
      setLoading(true)
      setError(null)
      await api.post('/genres', { name: nama })
      setNama('')
      await fetchData()
      alert('Berhasil menambah genre!')
    } catch (err) {
      setError('Gagal menambah genre. Pastikan endpoint POST /genres tersedia.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  return (
    <div className="row g-4">
      <div className="col-lg-7">
        <div className="card">
          <div className="card-body">
            <h5 className="card-title mb-3">Manajemen Genre</h5>
            {loading && <div className="alert alert-info">Memuat...</div>}
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="table-responsive">
              <table className="table table-striped align-middle">
                <thead>
                  <tr>
                    <th style={{width: '80px'}}>ID</th>
                    <th>Nama Genre</th>
                  </tr>
                </thead>
                <tbody>
                  {list.length === 0 && !loading && (
                    <tr><td colSpan="2" className="text-center text-muted">Belum ada data</td></tr>
                  )}
                  {list.map((item) => (
                    <tr key={getId(item) ?? Math.random()}>
                      <td>{getId(item)}</td>
                      <td>{getNama(item)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="col-lg-5">
        <div className="card">
          <div className="card-body">
            <h6 className="card-title mb-3">Tambah Genre</h6>
            <form onSubmit={handleSubmit} className="row gy-3">
              <div className="col-12">
                <label className="form-label">Nama Genre</label>
                <input className="form-control" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="contoh: Horror" />
              </div>
              <div className="col-12">
                <button className="btn btn-primary" disabled={loading}>Tambah</button>
              </div>
            </form>
            <p className="small-muted mt-3">Endpoint: GET /genres, POST /genres</p>
          </div>
        </div>
      </div>
    </div>
  )
}
