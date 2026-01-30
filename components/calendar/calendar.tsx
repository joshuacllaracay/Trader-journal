"use client";

import { useState } from "react";
import {
  eachDayOfInterval,
  startOfMonth,
  endOfMonth,
  format,
  addMonths,
  subMonths,
  isSameMonth,
  getDay,
} from "date-fns";
import { DayCell } from "./day-cell";
import { Button } from "@/components/ui/button";

export function Calendar() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(today));

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const startDayIndex = getDay(monthStart);

  const leadingEmptyDays = Array.from(
    { length: startDayIndex },
    (_, i) => `empty-${i}`
  );

  const days = eachDayOfInterval({
    start: monthStart,
    end: monthEnd,
  });

  const isCurrentMonth = isSameMonth(currentMonth, today);

  return (
    <div className="space-y-4">
      {/* Month Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
        >
          ← Previous
        </Button>

        <h2 className="text-lg font-semibold">
          {format(currentMonth, "MMMM yyyy")}
        </h2>

        <Button
          variant="outline"
          size="sm"
          disabled={isCurrentMonth}
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
        >
          Next →
        </Button>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 text-xs text-muted-foreground">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-center">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2 auto-rows-[96px]">
        {/* Empty offset cells */}
        {leadingEmptyDays.map((key) => (
          <div
            key={key}
            className="rounded-lg border border-border bg-background/40"
          />
        ))}

        {/* Actual days */}
        {days.map((day) => (
          <DayCell key={day.toISOString()} date={day} />
        ))}
      </div>
    </div>
  );
}
