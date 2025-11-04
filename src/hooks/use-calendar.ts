"use client";

import { useMemo } from "react";
import { generateDays } from "@/libs/utils";

export function useCalendar() {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const { prevDays, currentDays } = useMemo(() => {
    return {
      prevDays: generateDays(prevMonthYear, prevMonth),
      currentDays: generateDays(currentYear, currentMonth),
    };
  }, [prevMonthYear, prevMonth, currentYear, currentMonth]);

  const monthNames = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember",
  ];

  // 🔁 Return semua data yang dibutuhkan di page
  return {
    today,
    currentMonth,
    currentYear,
    prevMonth,
    prevMonthYear,
    prevDays,
    currentDays,
    monthNames,
  };
}
