import React from 'react';
import { View, Text } from 'react-native';
import { COURSES } from '../constants/attendanceData';

export default function RecapTab({ records }) {
  return (
    <>
      <Text className="text-base font-bold text-slate-900 mb-2.5 mt-1">Rekap Mata Kuliah</Text>
      {COURSES.map((courseName) => {
        const courseItems = records.filter((r) => r.course === courseName);
        const courseHadir = courseItems.filter((r) => r.status === 'Hadir').length;
        const pct =
          courseItems.length > 0 ? Math.round((courseHadir / courseItems.length) * 100) : 100;

        return (
          <View
            key={courseName}
            className="bg-white rounded-[14px] p-3.5 mb-3 border border-slate-200"
          >
            <View className="flex-row items-center justify-between gap-2">
              <Text className="text-base font-bold text-slate-900">{courseName}</Text>
              <Text className="bg-indigo-50 text-indigo-600 font-bold text-xs px-2 py-1 rounded-lg">
                {pct}%
              </Text>
            </View>
            <Text className="text-[13px] text-slate-600 mt-1.5">
              Hadir {courseHadir} dari {courseItems.length || 0} sesi tercatat
            </Text>
            <View className="h-2.5 bg-slate-200 rounded-full overflow-hidden mt-2.5">
              <View className="h-full bg-indigo-600 rounded-full" style={{ width: `${pct}%` }} />
            </View>
          </View>
        );
      })}
    </>
  );
}