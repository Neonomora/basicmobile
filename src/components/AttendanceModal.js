import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal } from 'react-native';
import { COURSES } from '../constants/attendanceData';

export default function AttendanceModal({
  visible,
  selectedCourse,
  selectedStatus,
  noteInput,
  onSelectCourse,
  onSelectStatus,
  onChangeNote,
  onSave,
  onClose,
}) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 bg-slate-900/45 justify-end">
        <View className="bg-white rounded-t-[20px] p-5">
          <Text className="text-lg font-bold text-slate-900">Catat Presensi Baru</Text>
          <Text className="text-[13px] font-semibold text-slate-700 mt-3 mb-1.5">Mata Kuliah</Text>
          <View className="flex-row flex-wrap gap-2">
            {COURSES.map((course) => {
              const active = selectedCourse === course;
              return (
                <TouchableOpacity
                  key={course}
                  className={`px-3 py-2 rounded-[10px] border ${active ? 'bg-indigo-50 border-indigo-600' : 'bg-slate-100 border-slate-200'}`}
                  onPress={() => onSelectCourse(course)}
                >
                  <Text className={`text-[13px] ${active ? 'text-indigo-600 font-bold' : 'text-slate-700 font-semibold'}`}>
                    {course}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <Text className="text-[13px] font-semibold text-slate-700 mt-3 mb-1.5">Status Kehadiran</Text>
          <View className="flex-row flex-wrap gap-2">
            {['Hadir', 'Izin'].map((status) => {
              const active = selectedStatus === status;
              return (
                <TouchableOpacity
                  key={status}
                  className={`px-3 py-2 rounded-[10px] border ${active ? 'bg-indigo-50 border-indigo-600' : 'bg-slate-100 border-slate-200'}`}
                  onPress={() => onSelectStatus(status)}
                >
                  <Text className={`text-[13px] ${active ? 'text-indigo-600 font-bold' : 'text-slate-700 font-semibold'}`}>
                    {status}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <Text className="text-[13px] font-semibold text-slate-700 mt-3 mb-1.5">Catatan / Lokasi</Text>
          <TextInput
            className="border border-slate-300 rounded-[10px] px-3 py-2.5 text-sm text-slate-900 bg-white"
            placeholder="Contoh: Ruang Kelas A atau Izin Acara"
            value={noteInput}
            onChangeText={onChangeNote}
          />
          <TouchableOpacity
            className="bg-indigo-600 rounded-xl py-[13px] items-center mt-[18px]"
            onPress={onSave}
          >
            <Text className="text-white text-[15px] font-bold">Simpan Presensi</Text>
          </TouchableOpacity>
          <TouchableOpacity className="py-3 items-center mt-2" onPress={onClose}>
            <Text className="text-slate-500 text-sm font-semibold">Batal</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
