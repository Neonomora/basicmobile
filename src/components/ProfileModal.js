import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal } from 'react-native';

export default function ProfileModal({
  visible,
  editName,
  editNim,
  editMajor,
  editSemester,
  onChangeName,
  onChangeNim,
  onChangeMajor,
  onChangeSemester,
  onSave,
  onClose,
}) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 bg-slate-900/45 justify-end">
        <View className="bg-white rounded-t-[20px] p-5">
          <Text className="text-lg font-bold text-slate-900">Ubah Profil Mahasiswa</Text>
          <Text className="text-[13px] font-semibold text-slate-700 mt-3 mb-1.5">Nama Lengkap</Text>
          <TextInput
            className="border border-slate-300 rounded-[10px] px-3 py-2.5 text-sm text-slate-900 bg-white"
            value={editName}
            onChangeText={onChangeName}
            placeholder="Nama mahasiswa"
          />
          <Text className="text-[13px] font-semibold text-slate-700 mt-3 mb-1.5">NIM</Text>
          <TextInput
            className="border border-slate-300 rounded-[10px] px-3 py-2.5 text-sm text-slate-900 bg-white"
            value={editNim}
            onChangeText={onChangeNim}
            placeholder="NIM"
          />
          <Text className="text-[13px] font-semibold text-slate-700 mt-3 mb-1.5">Program Studi</Text>
          <TextInput
            className="border border-slate-300 rounded-[10px] px-3 py-2.5 text-sm text-slate-900 bg-white"
            value={editMajor}
            onChangeText={onChangeMajor}
            placeholder="Program studi"
          />
          <Text className="text-[13px] font-semibold text-slate-700 mt-3 mb-1.5">Semester</Text>
          <TextInput
            className="border border-slate-300 rounded-[10px] px-3 py-2.5 text-sm text-slate-900 bg-white"
            value={editSemester}
            onChangeText={onChangeSemester}
            placeholder="Semester"
          />
          <TouchableOpacity
            className="bg-indigo-600 rounded-xl py-[13px] items-center mt-[18px]"
            onPress={onSave}
          >
            <Text className="text-white text-[15px] font-bold">Simpan Profil</Text>
          </TouchableOpacity>
          <TouchableOpacity className="py-3 items-center mt-2" onPress={onClose}>
            <Text className="text-slate-500 text-sm font-semibold">Batal</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
