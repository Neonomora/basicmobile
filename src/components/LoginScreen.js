import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DEMO_ACCOUNT } from '../constants/attendanceData';
import { testServerConnection } from '../services/basicApi';

export default function LoginScreen({
  loginNim,
  loginPass,
  loginError,
  onChangeNim,
  onChangePass,
  onFillDemo,
  onLogin,
}) {
  const [serverStatus, setServerStatus] = useState(null);
  const [testing, setTesting] = useState(false);

  const handleTestServer = async () => {
    setTesting(true);
    const result = await testServerConnection();
    setServerStatus(result);
    setTesting(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="w-14 h-14 rounded-2xl bg-indigo-50 items-center justify-center self-center mb-3.5">
            <Ionicons name="checkmark-done-circle" size={32} color="#4F46E5" />
          </View>
          <Text className="text-2xl font-bold text-slate-900 text-center">BASIC</Text>
          <Text className="text-[13px] text-slate-500 text-center mt-1 mb-5">
            Sistem Presensi Mahasiswa • Mode Pameran
          </Text>

          <View className="bg-white rounded-2xl p-[18px] border border-slate-200">
            <View className="flex-row items-center justify-between gap-2">
              <Text className="text-base font-bold text-slate-900">Masuk Akun</Text>
              <TouchableOpacity
                className="bg-indigo-50 px-2.5 py-1.5 rounded-lg"
                onPress={onFillDemo}
              >
                <Text className="text-xs font-semibold text-indigo-600">Isi Akun Demo</Text>
              </TouchableOpacity>
            </View>

            <Text className="text-[13px] font-semibold text-slate-700 mt-3 mb-1.5">NIM</Text>
            <TextInput
              className="border border-slate-300 rounded-[10px] px-3 py-2.5 text-sm text-slate-900 bg-white"
              placeholder="Contoh: 2301001"
              value={loginNim}
              onChangeText={onChangeNim}
              autoCapitalize="none"
            />

            <Text className="text-[13px] font-semibold text-slate-700 mt-3 mb-1.5">
              Kata Sandi
            </Text>
            <TextInput
              className="border border-slate-300 rounded-[10px] px-3 py-2.5 text-sm text-slate-900 bg-white"
              placeholder="Masukkan kata sandi"
              value={loginPass}
              onChangeText={onChangePass}
              secureTextEntry
            />

            {loginError ? (
              <Text className="text-red-700 text-[13px] mt-2.5 font-medium">{loginError}</Text>
            ) : null}

            <TouchableOpacity
              className="bg-indigo-600 rounded-xl py-[13px] items-center mt-[18px]"
              onPress={onLogin}
            >
              <Text className="text-white text-[15px] font-bold">Masuk ke BASIC</Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="border border-slate-300 bg-slate-50 rounded-xl py-2.5 items-center mt-2.5"
              onPress={handleTestServer}
              disabled={testing}
            >
              <Text className="text-slate-700 text-[13px] font-semibold">
                {testing ? 'Menghubungkan...' : 'Test Connection'}
              </Text>
            </TouchableOpacity>

            {serverStatus ? (
              <Text
                className={`text-xs mt-2 font-medium ${
                  serverStatus.ok ? 'text-green-700' : 'text-red-700'
                }`}
              >
                {serverStatus.message}
              </Text>
            ) : null}

            <Text className="text-xs text-slate-500 mt-2.5">
              Akun demo: NIM {DEMO_ACCOUNT.nim} • Sandi {DEMO_ACCOUNT.password}
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}