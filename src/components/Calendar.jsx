import { useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Calendar = ({
  currentDate: externalCurrentDate,
  selectedDate: externalSelectedDate,
  onDateSelect,
  onMonthChange,
}) => {
  const [internalCurrentDate, setInternalCurrentDate] = useState(new Date());
  const [internalSelectedDate, setInternalSelectedDate] = useState(new Date());

  // Use external props if provided, otherwise use internal state
  const currentDate = externalCurrentDate || internalCurrentDate;
  const selectedDate = externalSelectedDate || internalSelectedDate;

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const goToPreviousMonth = () => {
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() - 1,
      1
    );
    if (externalCurrentDate) {
      // If externally controlled, call the parent's month change handler
      onMonthChange && onMonthChange(newDate);
    } else {
      setInternalCurrentDate(newDate);
    }
  };

  const goToNextMonth = () => {
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + 1,
      1
    );
    if (externalCurrentDate) {
      // If externally controlled, call the parent's month change handler
      onMonthChange && onMonthChange(newDate);
    } else {
      setInternalCurrentDate(newDate);
    }
  };

  const getCalendarDates = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    // Get the first day of the week (Monday = 0, Sunday = 6)
    const firstDayOfWeek = (firstDay.getDay() + 6) % 7;

    const dates = [];

    // Add previous month's dates
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      const date = new Date(year, month, -i);
      dates.push({ date, isCurrentMonth: false });
    }

    // Add current month's dates
    for (let day = 1; day <= lastDay.getDate(); day++) {
      const date = new Date(year, month, day);
      dates.push({ date, isCurrentMonth: true });
    }

    // Add next month's dates to fill the grid
    const remainingDays = 42 - dates.length;
    for (let day = 1; day <= remainingDays; day++) {
      const date = new Date(year, month + 1, day);
      dates.push({ date, isCurrentMonth: false });
    }

    return dates;
  };

  const isToday = (date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (date) => {
    if (!selectedDate) return false;
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    );
  };

  const handleDateClick = (date) => {
    if (onDateSelect) {
      // If externally controlled, call the parent's date selection handler
      onDateSelect(date);
    } else {
      // Internal state management
      setInternalSelectedDate(date);
      console.log("Selected Date is: ", date);
    }
  };

  const calendarDates = getCalendarDates();

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 h-auto lg:h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between m-3 mb-2">
        <h2 className="font-semibold text-gray-800 text-sm lg:text-base">
          {months[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        <div className="flex gap-1">
          <button
            onClick={goToPreviousMonth}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <FiChevronLeft className="w-4 h-4 text-gray-600" />
          </button>
          <button
            onClick={goToNextMonth}
            className="p-1 hover:bg-gray-100 rounded transition-colors"
          >
            <FiChevronRight className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 gap-0.5 mx-3 mb-2">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => (
          <div
            key={day}
            className="text-center text-xs font-medium text-gray-500"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-0.5 mx-3 mb-2 flex-1">
        {calendarDates.map(({ date, isCurrentMonth }, index) => (
          <button
            key={index}
            onClick={() => handleDateClick(date)}
            className={`min-h-[16px] lg:min-h-[18px] flex items-center justify-center rounded transition-all duration-200 ${
              isSelected(date)
                ? "bg-yellow-400 text-black font-semibold"
                : isToday(date)
                ? "bg-blue-100 text-blue-600 font-semibold"
                : isCurrentMonth
                ? "text-gray-900 hover:bg-gray-100"
                : "text-gray-400"
            }`}
          >
            <span className="text-xs">{date.getDate()}</span>
          </button>
        ))}
      </div>

      {/* Selected Date Display - Only show if not externally controlled */}
      {selectedDate && !onDateSelect && (
        <div className="mx-3 mb-3 p-2 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600 text-center">
            Selected: {selectedDate.toLocaleDateString()}
          </p>
        </div>
      )}
    </div>
  );
};

export default Calendar;
