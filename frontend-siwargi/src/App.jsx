import { useEffect, useState } from 'react';
import Chatbot from './components/Chatbot'; // <-- TAMBAHAN IMPORT CHATBOT

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggedInUserId, setLoggedInUserId] = useState(null);
  const [isLoginLoading, setIsLoginLoading] = useState(false);

  const [activeTab, setActiveTab] = useState('berita');
  const [adminFilter, setAdminFilter] = useState('MENUNGGU');
  
  // STATE UNTUK POPUP TIKET & BERITA
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [selectedBerita, setSelectedBerita] = useState(null); // STATE BARU

  const [isRejecting, setIsRejecting] = useState(false);
  const [alasanTolak, setAlasanTolak] = useState('');
  const [printData, setPrintData] = useState(null);

  const [beritas, setBeritas] = useState([]);
  const [judulBerita, setJudulBerita] = useState('');
  const [captionBerita, setCaptionBerita] = useState('');
  const [selectedImageFile, setSelectedImageFile] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const [isSubmittingBerita, setIsSubmittingBerita] = useState(false);

  const [pengaduans, setPengaduans] = useState([]);
  const [kategori, setKategori] = useState('Infrastruktur');
  const [deskripsi, setDeskripsi] = useState('');
  const [lokasi, setLokasi] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [administrasis, setAdministrasis] = useState([]);
  const [jenisSurat, setJenisSurat] = useState('Surat Pengantar RT/RW');
  const [keperluan, setKeperluan] = useState('');
  const [isSubmittingAdmin, setIsSubmittingAdmin] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoginLoading(true);
    fetch('http://localhost:8080/api/warga/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    })
      .then(async (res) => {
        if (res.ok) {
          const dataWarga = await res.json();
          setIsLoggedIn(true);
          setLoggedInUserId(dataWarga.id);
          setUsername(dataWarga.namaLengkap || dataWarga.username);
          setUserRole(dataWarga.role);
        } else {
          alert('Gagal Login: Username atau password salah!');
        }
      })
      .catch((err) => {
        console.error('Error login:', err);
        alert('Error: Tidak terhubung ke server.');
      })
      .finally(() => setIsLoginLoading(false));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername('');
    setPassword('');
    setLoggedInUserId(null);
    setUserRole('');
    setActiveTab('berita');
    setAdminFilter('MENUNGGU');
    closeModal();
  };

  const closeModal = () => {
    setSelectedTicket(null);
    setSelectedBerita(null); // TUTUP POPUP BERITA
    setIsRejecting(false);
    setAlasanTolak('');
  };

  const handleUpdateStatus = (endpoint, id, newStatus, alasan = '') => {
    const url = `http://localhost:8080/api/permohonan/${endpoint}/${id}/status?status=${newStatus}&alasan=${encodeURIComponent(
      alasan
    )}`;
    fetch(url, { method: 'PUT' })
      .then((res) => {
        if (res.ok) {
          alert(`Berhasil! Tiket di-update menjadi: ${newStatus}`);
          closeModal();
          fetchData();
        } else {
          alert('Gagal memperbarui status.');
        }
      })
      .catch((err) => console.error('Error updating status:', err));
  };

  const submitPenolakan = () => {
    if (!alasanTolak.trim()) {
      alert('Alasan penolakan tidak boleh kosong!');
      return;
    }
    handleUpdateStatus(selectedTicket.type, selectedTicket.id, 'DITOLAK', alasanTolak);
  };

  const fetchData = () => {
    fetch('http://localhost:8080/api/berita')
      .then((res) => res.json())
      .then((data) => setBeritas(data.reverse()));
    
    fetch('http://localhost:8080/api/permohonan/pengaduan')
      .then((res) => res.json())
      .then((data) => setPengaduans(data));
    
    fetch('http://localhost:8080/api/permohonan/administrasi')
      .then((res) => res.json())
      .then((data) => setAdministrasis(data));
  };

  useEffect(() => {
    if (isLoggedIn) fetchData();
  }, [isLoggedIn]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('Ukuran gambar terlalu besar! Maksimal 2MB ya.');
        e.target.value = null; 
        return;
      }
      setSelectedImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviewUrl(reader.result); 
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitBerita = (e) => {
    e.preventDefault();
    setIsSubmittingBerita(true);

    const dataBeritaBaru = {
      judul: judulBerita,
      caption: captionBerita,
      gambarBase64: imagePreviewUrl, 
    };

    fetch('http://localhost:8080/api/berita', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataBeritaBaru),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Server menolak data');
        return res.json();
      })
      .then(() => {
        fetchData();
        setJudulBerita('');
        setCaptionBerita('');
        setSelectedImageFile(null);
        setImagePreviewUrl(null);
        setIsSubmittingBerita(false);
      })
      .catch((err) => {
        console.error('Error submit berita:', err);
        alert('Gagal memposting! Pastikan server menyala dan ukuran gambar tidak kebesaran.');
        setIsSubmittingBerita(false); 
      });
  };

  const handleDeleteBerita = (id) => {
    if (window.confirm('Yakin ingin menghapus postingan ini?')) {
      fetch(`http://localhost:8080/api/berita/${id}`, { method: 'DELETE' })
        .then(() => fetchData())
        .catch((err) => console.error('Error menghapus berita:', err));
    }
  };

  const handleSubmitPengaduan = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const dataBaru = {
      kategori,
      deskripsiKeluhan: deskripsi,
      lokasiKejadian: lokasi,
      pelapor: { id: loggedInUserId },
    };
    fetch('http://localhost:8080/api/permohonan/pengaduan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...dataBaru, status: 'MENUNGGU' }),
    })
      .then(() => {
        fetchData();
        setDeskripsi('');
        setLokasi('');
        setIsSubmitting(false);
      })
      .catch(() => setIsSubmitting(false));
  };

  const handleSubmitAdministrasi = (e) => {
    e.preventDefault();
    setIsSubmittingAdmin(true);
    const dataBaru = {
      jenisSurat,
      keperluan,
      pemohon: { id: loggedInUserId },
    };
    fetch('http://localhost:8080/api/permohonan/administrasi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...dataBaru, status: 'MENUNGGU' }),
    })
      .then(() => {
        fetchData();
        setKeperluan('');
        setIsSubmittingAdmin(false);
      })
      .catch(() => setIsSubmittingAdmin(false));
  };

  const pengaduanSaya = pengaduans.filter((item) => item.pelapor?.id === loggedInUserId);
  const pengaduanPublik = pengaduans.filter((item) => item.pelapor?.id !== loggedInUserId);
  const filteredPengaduansAdmin = pengaduans.filter((item) => item.status === adminFilter);
  const filteredAdministrasis =
    userRole === 'ADMIN'
      ? administrasis.filter((item) => item.status === adminFilter)
      : administrasis.filter((item) => item.pemohon?.id === loggedInUserId);

  const renderKartuPengaduan = (item, isMilikSendiri = false) => (
    <div
      key={item.id}
      onClick={() =>
        userRole === 'ADMIN' && setSelectedTicket({ ...item, type: 'pengaduan' })
      }
      className={`bg-[#fffdf7]/95 p-5 rounded-xl shadow-sm border border-[#e8dcb8] flex flex-col gap-2 transition-all ${
        userRole === 'ADMIN' ? 'cursor-pointer hover:border-[#b92b27] hover:shadow-md' : ''
      }`}
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <span className="bg-[#f0e6ce] text-[#8a5b3a] text-xs font-bold px-3 py-1 rounded-full">
            {item.kategori}
          </span>
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full ${
              item.status === 'MENUNGGU'
                ? 'bg-amber-100 text-amber-700'
                : item.status === 'DITERIMA'
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {item.status}
          </span>
          {isMilikSendiri && (
            <span className="text-xs font-bold px-2 py-1 bg-[#a31f1f]/10 text-[#a31f1f] rounded-md">
              Laporan Anda
            </span>
          )}
        </div>
      </div>
      <p className="text-[#4a3320] font-medium text-lg mt-1">"{item.deskripsiKeluhan}"</p>
      <div className="text-xs text-[#8a684f] mt-1">📍 Lokasi: {item.lokasiKejadian}</div>
      <p className="text-xs text-[#a38c7a]">
        Pelapor: {item.pelapor?.namaLengkap || 'Warga'} | ID: #{item.id}
      </p>
      {item.status === 'DITOLAK' && item.alasan && (
        <div className="mt-2 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
          <strong>Alasan Ditolak:</strong> {item.alasan}
        </div>
      )}
    </div>
  );

  if (printData) {
    return (
      <div className="min-h-screen bg-white text-black font-serif p-10 relative z-50">
        <div className="max-w-3xl mx-auto">
          <div className="border-b-4 border-black pb-4 mb-8 text-center flex flex-col items-center">
            <h1 className="text-2xl font-bold uppercase tracking-wider">
              Pemerintah Daerah Kota Bandung
            </h1>
            <h2 className="text-xl font-bold uppercase tracking-wider">
              Kecamatan Cibeunying Kidul
            </h2>
            <h3 className="text-lg font-bold uppercase">Kelurahan Cikutra</h3>
            <p className="text-sm mt-2">
              Jl. Cikutra Barat No. 102, Bandung, Kode Pos: 40124
            </p>
          </div>
          <div className="text-center mb-8">
            <h4 className="text-xl font-bold underline uppercase">{printData.jenisSurat}</h4>
            <p>Nomor: 474 / {printData.id} / KEL-CIK / 2026</p>
          </div>
          <div className="text-justify leading-loose">
            <p>
              Yang bertanda tangan di bawah ini, Lurah Cikutra, menerangkan dengan sesungguhnya
              bahwa:
            </p>
            <table className="mt-4 mb-4 ml-8">
              <tbody>
                <tr>
                  <td className="w-48">Nama Lengkap</td>
                  <td>
                    : <strong>{printData.pemohon?.namaLengkap || '................................'}</strong>
                  </td>
                </tr>
                <tr>
                  <td>ID Warga / NIK</td>
                  <td>: {printData.pemohon?.nik || '................................'}</td>
                </tr>
                <tr>
                  <td>Nomor Telepon</td>
                  <td>
                    : {printData.pemohon?.nomorTelepon || '................................'}
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              Bahwa nama tersebut di atas adalah benar-benar warga yang berdomisili di wilayah
              Kelurahan Cikutra. Surat keterangan ini dibuat untuk keperluan:{' '}
              <strong>"{printData.keperluan}"</strong>.
            </p>
            <p className="mt-4">
              Demikian surat keterangan ini kami buat dengan sebenarnya agar dapat dipergunakan
              sebagaimana mestinya.
            </p>
          </div>
          <div className="flex justify-end mt-16 text-center">
            <div>
              <p>
                Bandung,{' '}
                {new Date().toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
              <p className="mb-20">Lurah Cikutra,</p>
              <p className="font-bold underline">ADMINISTRATOR SIWARGI</p>
              <p>NIP. 19800101 201001 1 001</p>
            </div>
          </div>
          <div className="mt-20 flex gap-4 justify-center print:hidden">
            <button
              onClick={() => window.print()}
              className="bg-[#b92b27] text-white px-8 py-3 rounded-lg font-bold shadow-lg hover:bg-[#a31f1f]"
            >
              Cetak Dokumen
            </button>
            <button
              onClick={() => setPrintData(null)}
              className="bg-[#e8dcb8] text-[#5c4028] px-8 py-3 rounded-lg font-bold hover:bg-[#d4c39c]"
            >
              Kembali ke Aplikasi
            </button>
          </div>
        </div>
      </div>
    );
  }

  const GlobalBackground = () => (
    <div
      className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/batik.jpg')" }}
    ></div>
  );

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen font-sans relative flex items-center justify-center p-4">
        <GlobalBackground />
        <div className="relative z-10 max-w-md w-full bg-[#fffdf7]/95 p-8 rounded-2xl shadow-xl border border-[#e8dcb8]">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-[#b92b27] mb-2">SIWARGI</h1>
            <p className="text-[#8a684f]">Sistem Informasi Warga Terintegrasi</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#5c4028] mb-1">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 border border-[#d4c39c] rounded-lg outline-none bg-white focus:border-[#b92b27] focus:ring-1 focus:ring-[#b92b27]"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#5c4028] mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border border-[#d4c39c] rounded-lg outline-none bg-white focus:border-[#b92b27] focus:ring-1 focus:ring-[#b92b27]"
                required
              />
            </div>
            <button
              type="submit"
              disabled={isLoginLoading}
              className={`w-full text-white font-bold py-3 rounded-lg transition-colors shadow-md ${
                isLoginLoading ? 'bg-[#e07b78]' : 'bg-[#b92b27] hover:bg-[#a31f1f]'
              }`}
            >
              {isLoginLoading ? 'Memeriksa...' : 'Masuk ke Sistem'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans relative overflow-x-hidden">
      <GlobalBackground />

      <div className="relative z-10">
        <nav
          className={`${
            userRole === 'ADMIN' ? 'bg-[#5c3a21]' : 'bg-[#a31f1f]'
          } text-white shadow-lg transition-colors`}
        >
          <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-extrabold tracking-wider flex items-center gap-2">
                SIWARGI
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm">
                Halo, <strong>{username}</strong>
              </span>
              <button
                onClick={handleLogout}
                className={`${
                  userRole === 'ADMIN'
                    ? 'bg-[#3d2615] hover:bg-[#2e1d0f]'
                    : 'bg-[#7a1515] hover:bg-[#5c0f0f]'
                } px-4 py-2 rounded-lg text-sm font-semibold transition-colors`}
              >
                Logout
              </button>
            </div>
          </div>
        </nav>

        <div className="max-w-5xl mx-auto p-6 mt-4">
          <div className="flex justify-center gap-2 mb-6 bg-[#e8dcb8]/80 backdrop-blur-sm p-1.5 rounded-xl w-fit mx-auto shadow-sm">
            <button
              onClick={() => {
                setActiveTab('berita');
                setAdminFilter('MENUNGGU');
              }}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                activeTab === 'berita'
                  ? 'bg-white text-[#b92b27] shadow-sm'
                  : 'text-[#6b4c3a] hover:text-[#3d2b20]'
              }`}
            >
              Papan Informasi
            </button>
            <button
              onClick={() => setActiveTab('pengaduan')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                activeTab === 'pengaduan'
                  ? 'bg-white text-[#b92b27] shadow-sm'
                  : 'text-[#6b4c3a] hover:text-[#3d2b20]'
              }`}
            >
              Layanan Pengaduan
            </button>
            <button
              onClick={() => setActiveTab('administrasi')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                activeTab === 'administrasi'
                  ? 'bg-white text-[#b92b27] shadow-sm'
                  : 'text-[#6b4c3a] hover:text-[#3d2b20]'
              }`}
            >
              Layanan Administrasi
            </button>
          </div>

          {userRole === 'ADMIN' && activeTab !== 'berita' && (
            <div className="flex justify-center gap-4 mb-6 border-b border-[#d4c39c] pb-3">
              <button
                onClick={() => setAdminFilter('MENUNGGU')}
                className={`pb-2 px-2 font-bold text-sm transition-all relative ${
                  adminFilter === 'MENUNGGU'
                    ? 'text-amber-700 border-b-2 border-amber-600'
                    : 'text-[#8a684f] hover:text-amber-700'
                }`}
              >
                Belum Diproses ({activeTab === 'pengaduan' ? pengaduans.filter((i) => i.status === 'MENUNGGU').length : administrasis.filter((i) => i.status === 'MENUNGGU').length})
              </button>
              <button
                onClick={() => setAdminFilter('DITERIMA')}
                className={`pb-2 px-2 font-bold text-sm transition-all relative ${
                  adminFilter === 'DITERIMA'
                    ? 'text-emerald-700 border-b-2 border-emerald-600'
                    : 'text-[#8a684f] hover:text-emerald-700'
                }`}
              >
                Diterima ({activeTab === 'pengaduan' ? pengaduans.filter((i) => i.status === 'DITERIMA').length : administrasis.filter((i) => i.status === 'DITERIMA').length})
              </button>
              <button
                onClick={() => setAdminFilter('DITOLAK')}
                className={`pb-2 px-2 font-bold text-sm transition-all relative ${
                  adminFilter === 'DITOLAK'
                    ? 'text-red-700 border-b-2 border-red-600'
                    : 'text-[#8a684f] hover:text-red-700'
                }`}
              >
                Ditolak ({activeTab === 'pengaduan' ? pengaduans.filter((i) => i.status === 'DITOLAK').length : administrasis.filter((i) => i.status === 'DITOLAK').length})
              </button>
            </div>
          )}

          {/* --- KONTEN BERITA / PAPAN INFORMASI --- */}
          {activeTab === 'berita' && (
            <div className="flex flex-col items-center gap-8">
              {userRole === 'ADMIN' && (
                <div className="bg-[#fffdf7]/95 p-6 rounded-3xl shadow-lg border border-[#e8dcb8] w-full max-w-xl">
                  <h2 className="text-xl font-bold text-[#4a3320] mb-4 flex items-center gap-2">
                    Posting Berita Baru
                  </h2>
                  <form onSubmit={handleSubmitBerita} className="flex flex-col gap-4">
                    <input
                      type="text"
                      value={judulBerita}
                      onChange={(e) => setJudulBerita(e.target.value)}
                      required
                      className="w-full p-3 border border-[#d4c39c] rounded-xl outline-none font-bold text-lg bg-white focus:ring-2 focus:ring-[#b92b27]"
                      placeholder="Judul Berita/Pengumuman..."
                    />
                    <textarea
                      value={captionBerita}
                      onChange={(e) => setCaptionBerita(e.target.value)}
                      required
                      rows="4"
                      className="w-full p-3 border border-[#d4c39c] rounded-xl outline-none text-base bg-white focus:ring-2 focus:ring-[#b92b27]"
                      placeholder="Tulis isi berita atau caption di sini..."
                    ></textarea>

                    <div className="p-4 border-2 border-dashed border-[#d4c39c] rounded-xl bg-[#fbf7eb] flex flex-col items-center gap-3">
                      <label className="text-sm font-semibold text-[#6b4c3a]">
                        Unggah Gambar Postingan
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#e8dcb8] file:text-[#5c4028] hover:file:bg-[#d4c39c]"
                      />

                      {imagePreviewUrl && (
                        <img
                          src={imagePreviewUrl}
                          alt="Preview"
                          className="w-full h-auto max-h-60 rounded-xl object-cover mt-3 shadow-md"
                        />
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmittingBerita}
                      className="py-3 px-8 rounded-xl font-bold text-white bg-[#5c3a21] hover:bg-[#3d2615] transition-colors self-center w-full max-w-xs shadow-md mt-2"
                    >
                      Kirim Postingan
                    </button>
                  </form>
                </div>
              )}

              {beritas.length === 0 ? (
                <div className="p-10 text-center text-[#8a684f] bg-[#fffdf7]/95 rounded-2xl border border-dashed border-[#d4c39c] w-full max-w-xl">
                  Belum ada berita atau pengumuman dari Desa.
                </div>
              ) : (
                beritas.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedBerita(item)}
                    className="bg-[#fffdf7]/95 rounded-3xl shadow-lg border border-[#e8dcb8] overflow-hidden w-full max-w-xl flex flex-col transform transition hover:scale-[1.01] hover:shadow-xl cursor-pointer"
                  >
                    {item.gambarBase64 ? (
                        <img
                        src={item.gambarBase64}
                        alt={item.judul}
                        className="w-full h-auto max-h-125 object-cover"
                      />
                    ) : (
                      <div className="w-full h-2 bg-linear-to-r from-[#b92b27] to-[#e8dcb8]"></div>
                    )}

                    <div className="p-6">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="text-xl font-extrabold text-[#4a3320] leading-tight line-clamp-1">
                          {item.judul}
                        </h3>
                        <div className="text-xs text-[#8a684f] font-medium tracking-wide whitespace-nowrap ml-4">
                          {new Date(item.tanggalPosting).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </div>
                      </div>
                      {/* INI KITA BATASIN JADI 3 BARIS SAJA DI FEED (line-clamp-3) */}
                      <p className="text-[#5c4028] text-base mb-5 leading-relaxed whitespace-pre-wrap line-clamp-3">
                        {item.caption}
                      </p>

                      <div className="flex justify-between items-center mt-2">
                        <span className="text-sm text-[#b92b27] font-semibold">Baca selengkapnya...</span>
                        
                        {userRole === 'ADMIN' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation(); // MENCEGAH KLIK TOMBOL HAPUS NGEBUKA POPUP
                              handleDeleteBerita(item.id);
                            }}
                            className="py-2 px-4 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg text-sm font-bold transition-colors border border-red-200"
                          >
                            Hapus Berita
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* --- KONTEN PENGADUAN --- */}
          {activeTab === 'pengaduan' && (
            <>
              {userRole === 'WARGA' && (
                <div className="bg-[#fffdf7]/95 p-6 rounded-2xl shadow-sm border border-[#e8dcb8] mb-8">
                  <h2 className="text-xl font-bold text-[#4a3320] mb-4 flex items-center gap-2">
                    Buat Pengaduan Baru
                  </h2>
                  <form onSubmit={handleSubmitPengaduan} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-1">
                        <select
                          value={kategori}
                          onChange={(e) => setKategori(e.target.value)}
                          className="w-full p-2.5 border border-[#d4c39c] rounded-lg bg-white font-medium text-[#b92b27] outline-none focus:border-[#b92b27] focus:ring-1 focus:ring-[#b92b27]"
                        >
                          <option value="Infrastruktur">Infrastruktur</option>
                          <option value="Keamanan">Keamanan</option>
                          <option value="Kebersihan">Kebersihan</option>
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <input
                          type="text"
                          value={lokasi}
                          onChange={(e) => setLokasi(e.target.value)}
                          required
                          className="w-full p-2.5 border border-[#d4c39c] rounded-lg bg-white outline-none focus:border-[#b92b27] focus:ring-1 focus:ring-[#b92b27]"
                          placeholder="Titik lokasi masalah..."
                        />
                      </div>
                    </div>
                    <div>
                      <textarea
                        value={deskripsi}
                        onChange={(e) => setDeskripsi(e.target.value)}
                        required
                        rows="3"
                        className="w-full p-2.5 border border-[#d4c39c] rounded-lg bg-white outline-none focus:border-[#b92b27] focus:ring-1 focus:ring-[#b92b27]"
                        placeholder="Jelaskan detail masalahnya di sini..."
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="py-2.5 px-6 rounded-lg font-bold text-white bg-[#b92b27] hover:bg-[#a31f1f] transition-colors self-end shadow-sm"
                    >
                      Kirim Laporan
                    </button>
                  </form>
                </div>
              )}
              {userRole === 'ADMIN' ? (
                <div>
                  <h2 className="text-xl font-bold text-[#4a3320] mb-4">
                    Daftar Pengaduan ({adminFilter})
                  </h2>
                  <div className="grid grid-cols-1 gap-4">
                    {filteredPengaduansAdmin.length === 0 ? (
                      <div className="p-8 text-center text-[#8a684f] bg-[#fffdf7]/95 rounded-xl border border-dashed border-[#d4c39c]">
                        Tidak ada data.
                      </div>
                    ) : (
                      filteredPengaduansAdmin.map((item) => renderKartuPengaduan(item))
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h2 className="text-xl font-bold text-[#a31f1f] mb-4 flex items-center gap-2">
                      Riwayat Laporan Anda
                    </h2>
                    <div className="grid grid-cols-1 gap-4">
                      {pengaduanSaya.length === 0 ? (
                        <div className="p-6 text-center text-[#8a684f] bg-[#fffdf7]/95 rounded-xl border border-[#e8dcb8] border-dashed text-sm">
                          Anda belum pernah membuat laporan.
                        </div>
                      ) : (
                        pengaduanSaya.map((item) => renderKartuPengaduan(item, true))
                      )}
                    </div>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-[#4a3320] mb-4 flex items-center gap-2">
                      Papan Laporan Publik
                    </h2>
                    <div className="grid grid-cols-1 gap-4">
                      {pengaduanPublik.length === 0 ? (
                        <div className="p-6 text-center text-[#8a684f] bg-[#fffdf7]/95 rounded-xl border border-[#e8dcb8] border-dashed text-sm">
                          Belum ada laporan dari warga lain.
                        </div>
                      ) : (
                        pengaduanPublik.map((item) => renderKartuPengaduan(item, false))
                      )}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          {/* --- KONTEN ADMINISTRASI --- */}
          {activeTab === 'administrasi' && (
            <>
              {userRole === 'WARGA' && (
                <div className="bg-[#fffdf7]/95 p-6 rounded-2xl shadow-sm border border-[#e8dcb8] mb-8">
                  <h2 className="text-xl font-bold text-[#4a3320] mb-4 flex items-center gap-2">
                    Pengajuan Surat Privat
                  </h2>
                  <form onSubmit={handleSubmitAdministrasi} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-1">
                        <select
                          value={jenisSurat}
                          onChange={(e) => setJenisSurat(e.target.value)}
                          className="w-full p-2.5 border border-[#d4c39c] rounded-lg bg-white outline-none focus:border-[#b92b27] focus:ring-1 focus:ring-[#b92b27]"
                        >
                          <option value="Surat Pengantar RT/RW">Surat Pengantar RT/RW</option>
                          <option value="Surat Keterangan Domisili">
                            Surat Keterangan Domisili
                          </option>
                        </select>
                      </div>
                      <div className="md:col-span-2">
                        <input
                          type="text"
                          value={keperluan}
                          onChange={(e) => setKeperluan(e.target.value)}
                          required
                          className="w-full p-2.5 border border-[#d4c39c] rounded-lg bg-white outline-none focus:border-[#b92b27] focus:ring-1 focus:ring-[#b92b27]"
                          placeholder="Keperluan pembuatan surat..."
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={isSubmittingAdmin}
                      className="py-2.5 px-6 rounded-lg font-bold text-white bg-[#b92b27] hover:bg-[#a31f1f] transition-colors self-end shadow-sm"
                    >
                      Ajukan Surat
                    </button>
                  </form>
                </div>
              )}
              <div>
                <h2 className="text-xl font-bold text-[#4a3320] mb-4">
                  {userRole === 'ADMIN' ? `Daftar Administrasi (${adminFilter})` : 'Riwayat Surat Anda'}
                </h2>
                <div className="grid grid-cols-1 gap-4">
                  {filteredAdministrasis.length === 0 ? (
                    <div className="p-8 text-center text-[#8a684f] bg-[#fffdf7]/95 rounded-xl border border-[#e8dcb8] border-dashed">
                      Belum ada pengajuan surat.
                    </div>
                  ) : (
                    filteredAdministrasis.map((item) => (
                      <div
                        key={item.id}
                        onClick={() =>
                          userRole === 'ADMIN' && setSelectedTicket({ ...item, type: 'administrasi' })
                        }
                        className={`bg-[#fffdf7]/95 p-5 rounded-xl shadow-sm border border-[#e8dcb8] flex flex-col md:flex-row md:justify-between md:items-center gap-4 transition-all ${
                          userRole === 'ADMIN' ? 'cursor-pointer hover:border-[#b92b27] hover:shadow-md' : ''
                        }`}
                      >
                        <div className="flex-1">
                          <span className="bg-[#f0e6ce] text-[#8a5b3a] text-xs font-bold px-3 py-1 rounded-full mr-2">
                            {item.jenisSurat}
                          </span>
                          <span
                            className={`text-xs font-bold px-3 py-1 rounded-full ${
                              item.status === 'MENUNGGU'
                                ? 'bg-amber-100 text-amber-700'
                                : 'status' === 'DITERIMA'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {item.status}
                          </span>
                          <p className="text-[#4a3320] font-medium text-lg mt-3">
                            Keperluan: "{item.keperluan}"
                          </p>
                          <p className="text-xs text-[#a38c7a] mt-1">
                            Pemohon: {item.pemohon?.namaLengkap || 'Warga'} | ID: #{item.id}
                          </p>
                          {item.status === 'DITOLAK' && item.alasan && (
                            <div className="mt-2 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
                              <strong>Alasan Ditolak:</strong> {item.alasan}
                            </div>
                          )}
                        </div>
                        {item.status === 'DITERIMA' && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setPrintData(item);
                            }}
                            className="bg-[#b92b27] hover:bg-[#a31f1f] text-white font-bold py-2 px-6 rounded-lg shadow-md transition-colors w-full md:w-auto"
                          >
                            Cetak Surat
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* MODAL POP-UP ADMIN UNTUK TIKET PENGADUAN/ADMINISTRASI */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2e1d0f]/60 backdrop-blur-sm transition-all duration-300">
          <div className="bg-[#fffdf7] rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#d4c39c]">
            <div className="flex justify-between items-center border-b border-[#e8dcb8] pb-3 mb-4">
              <h3 className="text-xl font-extrabold text-[#4a3320] uppercase">
                Detail {selectedTicket.type === 'pengaduan' ? 'Pengaduan' : 'Administrasi'}
              </h3>
              <button
                onClick={closeModal}
                className="text-[#a38c7a] hover:text-[#b92b27] text-2xl font-bold transition-colors"
              >
                &times;
              </button>
            </div>
            <div className="space-y-4 text-[#5c4028]">
              <div>
                <span className="text-xs font-bold uppercase text-[#8a684f] block">
                  Identitas Pemohon
                </span>
                <p className="font-semibold text-[#4a3320]">
                  {selectedTicket.pelapor?.namaLengkap ||
                    selectedTicket.pemohon?.namaLengkap ||
                    'Warga'}
                </p>
                <p className="text-xs text-[#8a684f]">
                  Nomor Telepon:{' '}
                  {selectedTicket.pelapor?.nomorTelepon ||
                    selectedTicket.pemohon?.nomorTelepon ||
                    '-'}
                </p>
              </div>
              {selectedTicket.type === 'pengaduan' ? (
                <>
                  <div>
                    <span className="text-xs font-bold uppercase text-[#8a684f] block">
                      Kategori & Lokasi
                    </span>
                    <p className="font-semibold text-[#b92b27]">
                      Kategori: {selectedTicket.kategori}
                    </p>
                    <p className="bg-[#fbf7eb] border border-[#d4c39c] p-2 rounded text-sm mt-1 border-l-4 border-l-[#b92b27] font-medium">
                      📍 {selectedTicket.lokasiKejadian}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-[#8a684f] block">
                      Isi Keluhan
                    </span>
                    <p className="text-[#4a3320] bg-[#fbf7eb] border border-[#d4c39c] p-3 rounded font-medium">
                      "{selectedTicket.deskripsiKeluhan}"
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <span className="text-xs font-bold uppercase text-[#8a684f] block">
                      Jenis Layanan Surat
                    </span>
                    <p className="font-semibold text-[#8a5b3a]">{selectedTicket.jenisSurat}</p>
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase text-[#8a684f] block">
                      Keperluan
                    </span>
                    <p className="text-[#4a3320] bg-[#fbf7eb] border border-[#d4c39c] p-3 rounded font-medium">
                      "{selectedTicket.keperluan}"
                    </p>
                  </div>
                </>
              )}
            </div>
            <div className="mt-6 pt-4 border-t border-[#e8dcb8]">
              {selectedTicket.status === 'MENUNGGU' ? (
                isRejecting ? (
                  <div className="w-full animate-fade-in">
                    <label className="block text-sm font-bold text-red-700 mb-2">
                      Alasan Penolakan:
                    </label>
                    <textarea
                      className="w-full p-3 border border-red-300 rounded-lg outline-none focus:ring-2 focus:ring-red-500 bg-red-50 mb-3 text-sm text-red-900"
                      rows="3"
                      placeholder="Contoh: Dokumen tidak lengkap..."
                      value={alasanTolak}
                      onChange={(e) => setAlasanTolak(e.target.value)}
                    ></textarea>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setIsRejecting(false)}
                        className="flex-1 bg-[#e8dcb8] hover:bg-[#d4c39c] text-[#5c4028] font-bold py-2.5 rounded-lg text-sm transition-colors"
                      >
                        Batal
                      </button>
                      <button
                        onClick={submitPenolakan}
                        className="flex-1 bg-[#b92b27] hover:bg-[#a31f1f] text-white font-bold py-2.5 rounded-lg text-sm transition-colors"
                      >
                        Konfirmasi Tolak
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-3">
                    <button
                      onClick={() => setIsRejecting(true)}
                      className="flex-1 border-2 border-[#b92b27] text-[#b92b27] hover:bg-[#fbf7eb] font-bold py-2.5 rounded-lg text-sm transition-colors"
                    >
                      Tolak
                    </button>
                    <button
                      onClick={() =>
                        handleUpdateStatus(selectedTicket.type, selectedTicket.id, 'DITERIMA')
                      }
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-lg text-sm transition-colors"
                    >
                      Terima
                    </button>
                  </div>
                )
              ) : (
                <button
                  onClick={closeModal}
                  className="w-full bg-[#e8dcb8] hover:bg-[#d4c39c] text-[#5c4028] font-bold py-2.5 rounded-lg text-sm transition-colors"
                >
                  Tutup Tampilan
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL POP-UP BERITA (FULL SCREEN BACA POSTINGAN) */}
      {selectedBerita && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2e1d0f]/80 backdrop-blur-sm transition-all duration-300">
          <div className="bg-[#fffdf7] rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-[#d4c39c] overflow-hidden">
            
            {/* Header / Tombol Close */}
            <div className="flex justify-between items-center p-5 border-b border-[#e8dcb8] bg-[#fbf7eb]">
              <h3 className="text-xl font-extrabold text-[#4a3320] truncate pr-4">{selectedBerita.judul}</h3>
              <button
                onClick={closeModal}
                className="text-[#a38c7a] hover:text-[#b92b27] text-3xl font-bold transition-colors leading-none"
              >
                &times;
              </button>
            </div>

            {/* Konten Scrollable */}
            <div className="overflow-y-auto p-6">
              {selectedBerita.gambarBase64 && (
                <img
                  src={selectedBerita.gambarBase64}
                  alt={selectedBerita.judul}
                  className="w-full h-auto rounded-xl mb-6 object-contain max-h-[60vh] bg-[#f8f4e6]"
                />
              )}
              
              <div className="text-sm text-[#8a684f] font-medium tracking-wide mb-4">
                Diposting pada: {new Date(selectedBerita.tanggalPosting).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </div>
              
              <p className="text-[#5c4028] text-lg leading-relaxed whitespace-pre-wrap">
                {selectedBerita.caption}
              </p>
            </div>

          </div>
        </div>
      )}

      {/* <-- TAMBAHAN KOMPONEN CHATBOT DI SINI --> */}
      <Chatbot />

    </div>
  );
}

export default App;