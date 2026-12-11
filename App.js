import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const DEFAULT_AKUN = {
  email: 'nadia.putri@kampus.ac.id',
  nama: 'Nadia Putri',
  nim: '230101088',
  prodi: 'Teknik Informatika',
  semester: 'Semester Genap',
};

const INITIAL_MATKUL = [
  {
    id: 'mk-1',
    nama: 'Pemrograman Mobile',
    dosen: 'Dr. Hendra Wijaya',
    ruang: 'Lab RPL 2',
    jam: '08:00 - 10:30',
    hadir: 13,
    total: 14,
  },
  {
    id: 'mk-2',
    nama: 'Basis Data Lanjut',
    dosen: 'Rina Kusuma, M.Kom.',
    ruang: 'Gedung B.302',
    jam: '10:45 - 12:25',
    hadir: 12,
    total: 14,
  },
  {
    id: 'mk-3',
    nama: 'Manajemen Proyek TI',
    dosen: 'Budi Santoso, M.T.',
    ruang: 'Gedung A.201',
    jam: '13:30 - 15:10',
    hadir: 14,
    total: 14,
  },
];

const INITIAL_RIWAYAT = [
  { id: 'r-1', matkul: 'Pemrograman Mobile', status: 'Hadir', waktu: 'Hari ini, 08:04 WIB' },
  { id: 'r-2', matkul: 'Basis Data Lanjut', status: 'Hadir', waktu: 'Kemarin, 10:48 WIB' },
  { id: 'r-3', matkul: 'Manajemen Proyek TI', status: 'Izin', waktu: '07 Des, 13:35 WIB' },
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // State form Login
  const [loginEmail, setLoginEmail] = useState(DEFAULT_AKUN.email);
  const [loginPassword, setLoginPassword] = useState('123456');
  const [loginNama, setLoginNama] = useState(DEFAULT_AKUN.nama);
  const [loginNim, setLoginNim] = useState(DEFAULT_AKUN.nim);
  const [loginProdi, setLoginProdi] = useState(DEFAULT_AKUN.prodi);
  const [loginSemester, setLoginSemester] = useState(DEFAULT_AKUN.semester);
  const [loginError, setLoginError] = useState('');

  // State profil & aplikasi setelah Login
  const [activeTab, setActiveTab] = useState('home');
  const [profil, setProfil] = useState(DEFAULT_AKUN);
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [draftProfil, setDraftProfil] = useState(DEFAULT_AKUN);

  const [matkulList, setMatkulList] = useState(INITIAL_MATKUL);
  const [riwayat, setRiwayat] = useState(INITIAL_RIWAYAT);
  const [selectedMkId, setSelectedMkId] = useState('mk-1');
  const [modalVisible, setModalVisible] = useState(false);

  const totalHadir = matkulList.reduce((sum, item) => sum + item.hadir, 0);
  const totalPertemuan = matkulList.reduce((sum, item) => sum + item.total, 0);
  const totalAbsenLain = Math.max(0, totalPertemuan - totalHadir);
  const persentase = totalPertemuan > 0 ? ((totalHadir / totalPertemuan) * 100).toFixed(1) : '0.0';
  const amanUAS = parseFloat(persentase) >= 75;

  const isiAkunDemoCepat = () => {
    setLoginEmail(DEFAULT_AKUN.email);
    setLoginPassword('123456');
    setLoginNama(DEFAULT_AKUN.nama);
    setLoginNim(DEFAULT_AKUN.nim);
    setLoginProdi(DEFAULT_AKUN.prodi);
    setLoginSemester(DEFAULT_AKUN.semester);
    setLoginError('');
  };

  const handleLogin = () => {
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError('Email/NIM dan password wajib diisi.');
      return;
    }

    const dataMasuk = {
      email: loginEmail.trim(),
      nama: loginNama.trim() || 'Mahasiswa Tamu',
      nim: loginNim.trim() || '230101000',
      prodi: loginProdi.trim() || 'Teknik Informatika',
      semester: loginSemester.trim() || 'Semester Genap',
    };

    setProfil(dataMasuk);
    setDraftProfil(dataMasuk);
    setLoginError('');
    setActiveTab('home');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setEditModalVisible(false);
    setModalVisible(false);
    setIsLoggedIn(false);
  };

  const bukaEditProfil = () => {
    setDraftProfil(profil);
    setEditModalVisible(true);
  };

  const simpanProfil = () => {
    setProfil({
      email: draftProfil.email?.trim() || profil.email,
      nama: draftProfil.nama.trim() || DEFAULT_AKUN.nama,
      nim: draftProfil.nim.trim() || DEFAULT_AKUN.nim,
      prodi: draftProfil.prodi.trim() || DEFAULT_AKUN.prodi,
      semester: draftProfil.semester.trim() || DEFAULT_AKUN.semester,
    });
    setEditModalVisible(false);
  };

  const handleCatatPresensi = (statusBaru) => {
    const targetMatkul = matkulList.find((m) => m.id === selectedMkId) || matkulList[0];

    setMatkulList((prev) =>
      prev.map((mk) =>
        mk.id === targetMatkul.id
          ? {
              ...mk,
              hadir: statusBaru === 'Hadir' ? mk.hadir + 1 : mk.hadir,
              total: mk.total + 1,
            }
          : mk
      )
    );

    setRiwayat((prev) => [
      {
        id: `r-${Date.now()}`,
        matkul: targetMatkul.nama,
        status: statusBaru,
        waktu: 'Baru saja (Demo)',
      },
      ...prev,
    ]);

    setModalVisible(false);
  };

  const handleResetDemo = () => {
    setProfil(DEFAULT_AKUN);
    setDraftProfil(DEFAULT_AKUN);
    setMatkulList(INITIAL_MATKUL);
    setRiwayat(INITIAL_RIWAYAT);
    setSelectedMkId('mk-1');
  };

  const kodeKtm = `KTM-${profil.nim.replace(/\s+/g, '')}-BASIC`;

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.loginContainer}
        >
          <ScrollView contentContainerStyle={styles.loginScroll} showsVerticalScrollIndicator={false}>
            <View style={styles.brandBadge}>
              <Ionicons name="school" size={28} color="#4F46E5" />
            </View>
            <Text style={styles.loginTitle}>Masuk ke BASIC</Text>
            <Text style={styles.loginSubtitle}>
              Sistem Presensi & KTM Digital Mahasiswa • Demo Pameran Kampus
            </Text>

            <View style={styles.loginCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.cardTitle}>Data Akun Mahasiswa</Text>
                <TouchableOpacity style={styles.demoFillBtn} onPress={isiAkunDemoCepat}>
                  <Text style={styles.demoFillText}>Isi Akun Demo</Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.inputLabel}>Email Kampus</Text>
              <TextInput
                style={styles.inputField}
                value={loginEmail}
                onChangeText={(text) => {
                  setLoginEmail(text);
                  setLoginError('');
                }}
                placeholder="nama@kampus.ac.id"
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Text style={styles.inputLabel}>Password</Text>
              <TextInput
                style={styles.inputField}
                value={loginPassword}
                onChangeText={(text) => {
                  setLoginPassword(text);
                  setLoginError('');
                }}
                placeholder="Masukkan password"
                secureTextEntry
              />

              <Text style={styles.inputLabel}>Nama Lengkap</Text>
              <TextInput
                style={styles.inputField}
                value={loginNama}
                onChangeText={setLoginNama}
                placeholder="Masukkan nama lengkap"
              />

              <Text style={styles.inputLabel}>NIM</Text>
              <TextInput
                style={styles.inputField}
                value={loginNim}
                onChangeText={setLoginNim}
                placeholder="Masukkan NIM"
                keyboardType="numeric"
              />

              <Text style={styles.inputLabel}>Program Studi</Text>
              <TextInput
                style={styles.inputField}
                value={loginProdi}
                onChangeText={setLoginProdi}
                placeholder="Contoh: Teknik Informatika"
              />

              <Text style={styles.inputLabel}>Semester</Text>
              <TextInput
                style={styles.inputField}
                value={loginSemester}
                onChangeText={setLoginSemester}
                placeholder="Contoh: Semester Genap"
              />

              {loginError ? <Text style={styles.errorText}>{loginError}</Text> : null}

              <TouchableOpacity style={styles.btnPrimary} onPress={handleLogin}>
                <Text style={styles.btnPrimaryText}>Masuk Aplikasi</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }



  return (
    <SafeAreaView style={styles.safeArea    }>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />

      {/* Header Atas */}
      <View style={styles.topHeader}>
        <TouchableOpacity style={styles.profileHeaderBtn} onPress={bukaEditProfil}>
          <View>
            <View style={styles.rowLeftGap}>
              <Text style={styles.helloText}>Halo, {profil.nama}</Text>
              <Ionicons name="create-outline" size={16} color="#4F46E5" />
            </View>
            <Text style={styles.subHeaderText}>
              NIM {profil.nim} • {profil.prodi}
            </Text>
          </View>
        </TouchableOpacity>

        <View style={styles.headerActionGroup}>
          <TouchableOpacity style={styles.resetChip} onPress={handleResetDemo}>
            <Ionicons name="refresh-outline" size={14} color="#4F46E5" />
            <Text style={styles.resetChipText}>Reset</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutChip} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={15} color="#B91C1C" />
            <Text style={styles.logoutChipText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Konten Utama */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {activeTab === 'home' && (
          <>
            {/* Kartu Kehadiran Utama */}
            <View style={styles.heroCard}>
              <View style={styles.heroTopRow}>
                <Text style={styles.heroCaption}>Persentase Kehadiran</Text>
                <View style={[styles.statusPill, amanUAS ? styles.pillAman : styles.pillWarning]}>
                  <Text style={[styles.pillText, amanUAS ? styles.pillAmanText : styles.pillWarningText]}>
                    {amanUAS ? 'Aman UAS (≥75%)' : 'Perlu Perhatian'}
                  </Text>
                </View>
              </View>

              <Text style={styles.heroBigNumber}>{persentase}%</Text>

              <View style={styles.heroDivider} />

              <View style={styles.heroBottomRow}>
                <View>
                  <Text style={styles.heroMiniLabel}>Total Hadir</Text>
                  <Text style={styles.heroMiniValue}>{totalHadir} Sesi</Text>
                </View>
                <View>
                  <Text style={styles.heroMiniLabel}>Izin / Alpa</Text>
                  <Text style={styles.heroMiniValue}>{totalAbsenLain} Sesi</Text>
                </View>
                <TouchableOpacity style={styles.quickScanBtn} onPress={() => setModalVisible(true)}>
                  <Ionicons name="qr-code" size={16} color="#4F46E5" />
                  <Text style={styles.quickScanText}>Absen</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Jadwal Kuliah Hari Ini */}
            <Text style={styles.sectionHeading}>Jadwal Kuliah Hari Ini</Text>
            {matkulList.map((mk) => {
              const pct = mk.total > 0 ? Math.round((mk.hadir / mk.total) * 100) : 0;
              return (
                <View key={mk.id} style={styles.card}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.cardTitle}>{mk.nama}</Text>
                    <Text style={styles.badgeIndigo}>{pct}%</Text>
                  </View>
                  <Text style={styles.cardSub}>
                    {mk.jam} • {mk.ruang}
                  </Text>
                  <Text style={styles.cardMuted}>Dosen: {mk.dosen}</Text>
                </View>
              );
            })}

            {/* Riwayat Presensi */}
            <Text style={styles.sectionHeading}>Riwayat Presensi Terbaru</Text>
            {riwayat.slice(0, 5).map((item) => {
              const isHadir = item.status === 'Hadir';
              return (
                <View key={item.id} style={styles.historyCard}>
                  <View style={styles.rowLeftGap}>
                    <View style={[styles.iconCircle, isHadir ? styles.circleGreen : styles.circleAmber]}>
                      <Ionicons
                        name={isHadir ? 'checkmark' : 'document-text-outline'}
                        size={16}
                        color={isHadir ? '#15803D' : '#B45309'}
                      />
                    </View>
                    <View>
                      <Text style={styles.historyTitle}>{item.matkul}</Text>
                      <Text style={styles.historyTime}>{item.waktu}</Text>
                    </View>
                  </View>
                  <Text style={[styles.statusBadge, isHadir ? styles.badgeGreen : styles.badgeAmber]}>
                    {item.status}
                  </Text>
                </View>
              );
            })}
          </>
        )}

        {activeTab === 'stats' && (
          <>
            <Text style={styles.sectionHeading}>Ringkasan Statistik Semester</Text>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Komposisi Kehadiran</Text>
              <Text style={styles.cardSub}>
                Hadir: {totalHadir} pertemuan • Tidak Hadir / Izin: {totalAbsenLain} pertemuan
              </Text>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${Math.min(100, parseFloat(persentase))}%` }]} />
              </View>
              <Text style={styles.cardMuted}>Batas minimum kelulusan presensi UAS: 75%</Text>
            </View>

            {matkulList.map((mk) => {
              const pct = mk.total > 0 ? ((mk.hadir / mk.total) * 100).toFixed(1) : '0.0';
              return (
                <View key={mk.id} style={styles.card}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.cardTitle}>{mk.nama}</Text>
                    <Text style={styles.badgeIndigo}>{pct}%</Text>
                  </View>
                  <Text style={styles.cardSub}>
                    Tercatat hadir {mk.hadir} dari {mk.total} pertemuan
                  </Text>
                </View>
              );
            })}
          </>
        )}

        {activeTab === 'ktm' && (
          <View style={styles.ktmBox}>
            <Text style={styles.ktmHeader}>KARTU TANDA MAHASISWA DIGITAL</Text>
            <Text style={styles.ktmName}>{profil.nama}</Text>
            <Text style={styles.ktmDetail}>NIM: {profil.nim}</Text>
            <Text style={styles.ktmDetail}>Email: {profil.email}</Text>
            <Text style={styles.ktmDetail}>Program Studi: {profil.prodi}</Text>
            <Text style={styles.ktmDetail}>Status: Aktif • {profil.semester}</Text>

            <View style={styles.ktmActionRow}>
              <TouchableOpacity style={styles.editKtmBtn} onPress={bukaEditProfil}>
                <Ionicons name="pencil-outline" size={15} color="#FFFFFF" />
                <Text style={styles.editKtmBtnText}>Ubah Profil</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.logoutKtmBtn} onPress={handleLogout}>
                <Ionicons name="log-out-outline" size={15} color="#FCA5A5" />
                <Text style={styles.logoutKtmBtnText}>Logout</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.qrCard}>
              <Ionicons name="qr-code-outline" size={104} color="#0F172A" />
              <Text style={styles.qrCodeLabel}>{kodeKtm}</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Tombol Aksi Cepat QR */}
      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Ionicons name="qr-code" size={24} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Navigasi Bawah */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navBtn} onPress={() => setActiveTab('home')}>
          <Ionicons
            name={activeTab === 'home' ? 'home' : 'home-outline'}
            size={20}
            color={activeTab === 'home' ? '#4F46E5' : '#64748B'}
          />
          <Text style={[styles.navLabel, activeTab === 'home' && styles.navLabelActive]}>Beranda</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navBtn} onPress={() => setActiveTab('stats')}>
          <Ionicons
            name={activeTab === 'stats' ? 'bar-chart' : 'bar-chart-outline'}
            size={20}
            color={activeTab === 'stats' ? '#4F46E5' : '#64748B'}
          />
          <Text style={[styles.navLabel, activeTab === 'stats' && styles.navLabelActive]}>Statistik</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navBtn} onPress={() => setActiveTab('ktm')}>
          <Ionicons
            name={activeTab === 'ktm' ? 'card' : 'card-outline'}
            size={20}
            color={activeTab === 'ktm' ? '#4F46E5' : '#64748B'}
          />
          <Text style={[styles.navLabel, activeTab === 'ktm' && styles.navLabelActive]}>KTM</Text>
        </TouchableOpacity>
      </View>

      {/* Modal Ubah Profil */}
      <Modal visible={editModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>Ubah Profil Mahasiswa</Text>
            <Text style={styles.cardSub}>Perbarui data profil yang tampil di aplikasi dan KTM.</Text>

            <Text style={styles.inputLabel}>Nama Lengkap</Text>
            <TextInput
              style={styles.inputField}
              value={draftProfil.nama}
              onChangeText={(text) => setDraftProfil((prev) => ({ ...prev, nama: text }))}
              placeholder="Masukkan nama lengkap"
            />

            <Text style={styles.inputLabel}>NIM</Text>
            <TextInput
              style={styles.inputField}
              value={draftProfil.nim}
              onChangeText={(text) => setDraftProfil((prev) => ({ ...prev, nim: text }))}
              placeholder="Masukkan NIM"
              keyboardType="numeric"
            />

            <Text style={styles.inputLabel}>Program Studi</Text>
            <TextInput
              style={styles.inputField}
              value={draftProfil.prodi}
              onChangeText={(text) => setDraftProfil((prev) => ({ ...prev, prodi: text }))}
              placeholder="Contoh: Teknik Informatika"
            />

            <Text style={styles.inputLabel}>Semester</Text>
            <TextInput
              style={styles.inputField}
              value={draftProfil.semester}
              onChangeText={(text) => setDraftProfil((prev) => ({ ...prev, semester: text }))}
              placeholder="Contoh: Semester Genap"
            />

            <TouchableOpacity style={styles.btnPrimary} onPress={simpanProfil}>
              <Text style={styles.btnPrimaryText}>Simpan Profil</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnClose} onPress={() => setEditModalVisible(false)}>
              <Text style={styles.btnCloseText}>Batal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Modal Presensi */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <Text style={styles.modalTitle}>Presensi Kelas Demo</Text>
            <Text style={styles.cardSub}>Pilih mata kuliah lalu catat kehadiran:</Text>

            <View style={styles.chipWrap}>
              {matkulList.map((mk) => {
                const isSelected = mk.id === selectedMkId;
                return (
                  <TouchableOpacity
                    key={mk.id}
                    style={[styles.selectChip, isSelected && styles.selectChipActive]}
                    onPress={() => setSelectedMkId(mk.id)}
                  >
                    <Text style={[styles.selectChipText, isSelected && styles.selectChipTextActive]}>
                      {mk.nama}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity style={styles.btnPrimary} onPress={() => handleCatatPresensi('Hadir')}>
              <Text style={styles.btnPrimaryText}>Check-in Hadir (QR / GPS)</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnSecondary} onPress={() => handleCatatPresensi('Izin')}>
              <Text style={styles.btnSecondaryText}>Ajukan Izin / Sakit</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.btnClose} onPress={() => setModalVisible(false)}>
              <Text style={styles.btnCloseText}>Batal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  loginContainer: {
    flex: 1,
  },
  loginScroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  brandBadge: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 14,
  },
  loginTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'center',
  },
  loginSubtitle: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 20,
  },
  loginCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  rowLeftGap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  demoFillBtn: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  demoFillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4F46E5',
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
    marginTop: 12,
    marginBottom: 6,
  },
  inputField: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F172A',
    backgroundColor: '#FFFFFF',
  },
  errorText: {
    color: '#B91C1C',
    fontSize: 13,
    marginTop: 10,
    fontWeight: '500',
  },
  btnPrimary: {
    backgroundColor: '#4F46E5',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 18,
  },
  btnPrimaryText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  btnSecondary: {
    backgroundColor: '#EEF2FF',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 10,
  },
  btnSecondaryText: {
    color: '#4F46E5',
    fontSize: 15,
    fontWeight: '700',
  },
  btnClose: {
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  btnCloseText: {
    color: '#64748B',
    fontSize: 14,
    fontWeight: '600',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    gap: 8,
  },
  profileHeaderBtn: {
    flex: 1,
  },
  helloText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  subHeaderText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  headerActionGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  resetChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  resetChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4F46E5',
  },
  logoutChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEF2F2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  logoutChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#B91C1C',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 96,
  },
  heroCard: {
    backgroundColor: '#4F46E5',
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  heroCaption: {
    color: '#E0E7FF',
    fontSize: 13,
    fontWeight: '600',
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  pillAman: {
    backgroundColor: '#DCFCE7',
  },
  pillWarning: {
    backgroundColor: '#FEF3C7',
  },
  pillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  pillAmanText: {
    color: '#15803D',
  },
  pillWarningText: {
    color: '#B45309',
  },
  heroBigNumber: {
    fontSize: 38,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 8,
  },
  heroDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginVertical: 14,
  },
  heroBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  heroMiniLabel: {
    color: '#C7D2FE',
    fontSize: 12,
  },
  heroMiniValue: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginTop: 2,
  },
  quickScanBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  quickScanText: {
    color: '#4F46E5',
    fontWeight: '700',
    fontSize: 13,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 10,
    marginTop: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  badgeIndigo: {
    backgroundColor: '#EEF2FF',
    color: '#4F46E5',
    fontWeight: '700',
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  cardSub: {
    fontSize: 13,
    color: '#475569',
    marginTop: 6,
  },
  cardMuted: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 6,
  },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 8,
  },
  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleGreen: {
    backgroundColor: '#DCFCE7',
  },
  circleAmber: {
    backgroundColor: '#FEF3C7',
  },
  historyTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  historyTime: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  statusBadge: {
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeGreen: {
    backgroundColor: '#DCFCE7',
    color: '#15803D',
  },
  badgeAmber: {
    backgroundColor: '#FEF3C7',
    color: '#B45309',
  },
  progressTrack: {
    height: 10,
    backgroundColor: '#E2E8F0',
    borderRadius: 999,
    overflow: 'hidden',
    marginTop: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4F46E5',
    borderRadius: 999,
  },
  ktmBox: {
    backgroundColor: '#0F172A',
    borderRadius: 18,
    padding: 20,
  },
  ktmHeader: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#93C5FD',
    marginBottom: 10,
  },
  ktmName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  ktmDetail: {
    fontSize: 13,
    color: '#E2E8F0',
    marginBottom: 4,
  },
  ktmActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 14,
  },
  editKtmBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#4F46E5',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  editKtmBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  logoutKtmBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(248, 113, 113, 0.15)',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  logoutKtmBtnText: {
    color: '#FCA5A5',
    fontWeight: '700',
    fontSize: 13,
  },
  qrCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginTop: 18,
  },
  qrCodeLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 8,
  },
  fab: {
    position: 'absolute',
    right: 18,
    bottom: 76,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingVertical: 8,
  },
  navBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    gap: 2,
  },
  navLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '500',
  },
  navLabelActive: {
    color: '#4F46E5',
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
    marginBottom: 4,
  },
  selectChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  selectChipActive: {
    backgroundColor: '#EEF2FF',
    borderColor: '#4F46E5',
  },
  selectChipText: {
    fontSize: 13,
    color: '#334155',
    fontWeight: '600',
  },
  selectChipTextActive: {
    color: '#4F46E5',
    fontWeight: '700',
  },
});
