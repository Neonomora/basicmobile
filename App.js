import './global.css';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  DEMO_ACCOUNT,
  INITIAL_PROFILE,
  INITIAL_RECORDS,
  COURSES,
} from './src/constants/attendanceData';
import LoginScreen from './src/components/LoginScreen';
import TopHeader from './src/components/TopHeader';
import HomeTab from './src/components/HomeTab';
import RecapTab from './src/components/RecapTab';
import KtmTab from './src/components/KtmTab';
import BottomNav from './src/components/BottomNav';
import AttendanceModal from './src/components/AttendanceModal';
import ProfileModal from './src/components/ProfileModal';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginNim, setLoginNim] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('home');
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [records, setRecords] = useState(INITIAL_RECORDS);

  const [attendModalVisible, setAttendModalVisible] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0]);
  const [selectedStatus, setSelectedStatus] = useState('Hadir');
  const [noteInput, setNoteInput] = useState('');

  const [profileModalVisible, setProfileModalVisible] = useState(false);
  const [editName, setEditName] = useState(INITIAL_PROFILE.name);
  const [editNim, setEditNim] = useState(INITIAL_PROFILE.nim);
  const [editMajor, setEditMajor] = useState(INITIAL_PROFILE.major);
  const [editSemester, setEditSemester] = useState(INITIAL_PROFILE.semester);

  const totalCount = records.length;
  const hadirCount = records.filter((item) => item.status === 'Hadir').length;
  const attendanceRate = totalCount > 0 ? Math.round((hadirCount / totalCount) * 100) : 100;

  const handleFillDemo = () => {
    setLoginNim(DEMO_ACCOUNT.nim);
    setLoginPass(DEMO_ACCOUNT.password);
    setLoginError('');
  };

  const handleLogin = () => {
    const cleanNim = loginNim.trim();
    const cleanPass = loginPass.trim();

    if (!cleanNim || !cleanPass) {
      setLoginError('NIM dan kata sandi wajib diisi.');
      return;
    }

    if (cleanNim === DEMO_ACCOUNT.nim && cleanPass === DEMO_ACCOUNT.password) {
      setLoginError('');
      setIsLoggedIn(true);
      setActiveTab('home');
    } else {
      setLoginError('Gunakan akun demo: NIM 2301001 dan sandi 123.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginNim('');
    setLoginPass('');
    setLoginError('');
    setActiveTab('home');
  };

  const handleResetDemo = () => {
    setProfile(INITIAL_PROFILE);
    setRecords(INITIAL_RECORDS);
    Alert.alert('Data Direset', 'Data presensi dan profil demo dikembalikan ke awal.');
  };

  const handleAddAttendance = () => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    const newItem = {
      id: String(Date.now()),
      course: selectedCourse,
      date: `Hari ini • ${hh}:${mm} WIB`,
      status: selectedStatus,
      note:
        noteInput.trim() || (selectedStatus === 'Hadir' ? 'Check-in pameran' : 'Keterangan izin'),
    };

    setRecords((prev) => [newItem, ...prev]);
    setNoteInput('');
    setAttendModalVisible(false);
  };

  const openEditProfile = () => {
    setEditName(profile.name);
    setEditNim(profile.nim);
    setEditMajor(profile.major);
    setEditSemester(profile.semester);
    setProfileModalVisible(true);
  };

  const handleSaveProfile = () => {
    setProfile({
      name: editName.trim() || INITIAL_PROFILE.name,
      nim: editNim.trim() || INITIAL_PROFILE.nim,
      major: editMajor.trim() || INITIAL_PROFILE.major,
      semester: editSemester.trim() || INITIAL_PROFILE.semester,
    });
    setProfileModalVisible(false);
  };

  if (!isLoggedIn) {
    return (
      <LoginScreen
        loginNim={loginNim}
        loginPass={loginPass}
        loginError={loginError}
        onChangeNim={setLoginNim}
        onChangePass={setLoginPass}
        onFillDemo={handleFillDemo}
        onLogin={handleLogin}
      />
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <TopHeader
        profile={profile}
        onOpenProfile={openEditProfile}
        onResetDemo={handleResetDemo}
        onLogout={handleLogout}
      />

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 96 }}>
        {activeTab === 'home' && (
          <HomeTab
            attendanceRate={attendanceRate}
            hadirCount={hadirCount}
            totalCount={totalCount}
            records={records}
            onOpenAttendModal={() => setAttendModalVisible(true)}
          />
        )}

        {activeTab === 'rekap' && <RecapTab records={records} />}

        {activeTab === 'ktm' && (
          <KtmTab profile={profile} onOpenProfile={openEditProfile} onLogout={handleLogout} />
        )}
      </ScrollView>

      <TouchableOpacity
        className="absolute right-[18px] bottom-[76px] w-[54px] h-[54px] rounded-full bg-indigo-600 items-center justify-center"
        style={{ elevation: 4 }}
        onPress={() => setAttendModalVisible(true)}
        accessibilityLabel="Tambah Presensi"
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </TouchableOpacity>

      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      <AttendanceModal
        visible={attendModalVisible}
        selectedCourse={selectedCourse}
        selectedStatus={selectedStatus}
        noteInput={noteInput}
        onSelectCourse={setSelectedCourse}
        onSelectStatus={setSelectedStatus}
        onChangeNote={setNoteInput}
        onSave={handleAddAttendance}
        onClose={() => setAttendModalVisible(false)}
      />

      <ProfileModal
        visible={profileModalVisible}
        editName={editName}
        editNim={editNim}
        editMajor={editMajor}
        editSemester={editSemester}
        onChangeName={setEditName}
        onChangeNim={setEditNim}
        onChangeMajor={setEditMajor}
        onChangeSemester={setEditSemester}
        onSave={handleSaveProfile}
        onClose={() => setProfileModalVisible(false)}
      />
    </SafeAreaView>
  );
}