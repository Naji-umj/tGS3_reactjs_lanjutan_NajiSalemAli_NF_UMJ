import React, { useEffect, useState } from 'react'
import { api, getNama, getId } from '../api'

export default function Author() {
  const [list, setList] = useState([])
  const [nama, setNama] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await api.get('/authors')
      const data = Array.isArray(res.data) ? res.data : (res.data?.data ?? [])
      setList(data)
    } catch (err) {
      setError('Gagal memuat data penulis. Periksa koneksi atau endpoint /authors.')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!nama.trim()) return alert('Nama penulis tidak boleh kosong.')
    try {
      setLoading(true)
      setError(null)
      await api.post('/authors', { name: nama })
      setNama('')
      await fetchData()
      alert('Berhasil menambah penulis!')
    } catch (err) {
      setError('Gagal menambah penulis. Pastikan endpoint POST /authors tersedia.')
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
            <h5 className="card-title mb-3">Manajemen Penulis</h5>
            {loading && <div className="alert alert-info">Memuat...</div>}
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="table-responsive">
              <table className="table table-striped align-middle">
                <thead>
                  <tr>
                    <th style={{width: '80px'}}>ID</th>
                    <th>Nama Penulis</th>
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
            <h6 className="card-title mb-3">Tambah Penulis</h6>
            <form onSubmit={handleSubmit} className="row gy-3">
              <div className="col-12">
                <label className="form-label">Nama Penulis</label>
                <input className="form-control" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="contoh: Andrea Hirata" />
              </div>
              <div className="col-12">
                <button className="btn btn-primary" disabled={loading}>Tambah</button>
              </div>
            </form>
            <p className="small-muted mt-3">Endpoint: GET /authors, POST /authors</p>
          </div>
        </div>
      </div>
    </div>
  )
}
