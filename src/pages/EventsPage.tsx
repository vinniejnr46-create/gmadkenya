import { useMemo, useState } from 'react';
import { Calendar as CalendarIcon, Check, ChevronLeft, ChevronRight, Clock, List, MapPin, Users } from 'lucide-react';
import { COMMUNITY_EVENTS } from '../data/gmadData';
import { CommunityEvent, EventCategory } from '../types';

const EVENT_CATEGORIES: ('All' | EventCategory)[] = [
  'All',
  'Volunteer Build',
  'Youth Workshop',
  'Food Drive',
  'Town Hall',
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const MONTHS = [
  { year: 2026, monthIndex: 11, label: 'December 2026' },
  { year: 2027, monthIndex: 0, label: 'January 2027' },
];

function formatDateKey(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function formatReadableDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function EventsPage() {
  const [monthCursor, setMonthCursor] = useState(0); // 0 = Dec 2026, 1 = Jan 2027
  const [viewMode, setViewMode] = useState<'calendar' | 'agenda'>('calendar');
  const [categoryFilter, setCategoryFilter] = useState<'All' | EventCategory>('All');
  const [selectedDate, setSelectedDate] = useState<string>('2026-12-19');
  const [rsvpIds, setRsvpIds] = useState<string[]>([]);

  const activeMonth = MONTHS[monthCursor];

  const filteredEvents = useMemo(() => {
    return COMMUNITY_EVENTS.filter(
      (evt) => categoryFilter === 'All' || evt.category === categoryFilter
    );
  }, [categoryFilter]);

  const eventsByDate = useMemo(() => {
    const map: Record<string, CommunityEvent[]> = {};
    for (const evt of filteredEvents) {
      if (!map[evt.date]) map[evt.date] = [];
      map[evt.date].push(evt);
    }
    return map;
  }, [filteredEvents]);

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(activeMonth.year, activeMonth.monthIndex, 1).getDay();
    const daysInMonth = new Date(activeMonth.year, activeMonth.monthIndex + 1, 0).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(day);
    }
    return cells;
  }, [activeMonth]);

  const monthEvents = useMemo(() => {
    const prefix = `${activeMonth.year}-${String(activeMonth.monthIndex + 1).padStart(2, '0')}`;
    return filteredEvents.filter((evt) => evt.date.startsWith(prefix));
  }, [activeMonth, filteredEvents]);

  const selectedDayEvents = eventsByDate[selectedDate] || [];

  const toggleRsvp = (eventId: string) => {
    setRsvpIds((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  };

  const handleMonthSwitch = (nextCursor: number) => {
    setMonthCursor(nextCursor);
    const targetMonth = MONTHS[nextCursor];
    const prefix = `${targetMonth.year}-${String(targetMonth.monthIndex + 1).padStart(2, '0')}`;
    const firstEvtInMonth = filteredEvents.find((e) => e.date.startsWith(prefix));
    if (firstEvtInMonth) {
      setSelectedDate(firstEvtInMonth.date);
    } else {
      setSelectedDate(`${prefix}-01`);
    }
  };

  return (
    <div className="bg-[#fafaf8] text-[#07130d] min-h-[75vh]">
      {/* Header */}
      <section className="bg-white border-b border-[#07130d]/10 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold text-[#07130d]/60">
                Schedule · Volunteer Shifts · Town Halls
              </p>
              <h1
                className="font-display font-extrabold tracking-tight text-[#07130d]"
                style={{
                  fontSize: 'clamp(2rem, 3.8vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                Events Calendar
              </h1>
              <p className="text-base text-[#07130d]/75 leading-relaxed">
                Select any highlighted date to view shift details and reserve your spot. All tools,
                supplies, and orientations are provided on site.
              </p>
            </div>

            {/* View Toggle */}
            <div
              role="group"
              aria-label="Calendar display mode"
              className="inline-flex items-center gap-1 p-1 bg-[#eef2ef] rounded-lg self-start"
            >
              <button
                type="button"
                onClick={() => setViewMode('calendar')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'calendar'
                    ? 'bg-white text-[#07130d] shadow-xs font-semibold'
                    : 'text-[#07130d]/70 hover:text-[#07130d]'
                }`}
              >
                <CalendarIcon className="w-3.5 h-3.5" />
                <span>Calendar Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('agenda')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'agenda'
                    ? 'bg-white text-[#07130d] shadow-xs font-semibold'
                    : 'text-[#07130d]/70 hover:text-[#07130d]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Agenda List</span>
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <div
            role="group"
            aria-label="Filter events by type"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#eef2ef] rounded-lg w-fit"
          >
            {EVENT_CATEGORIES.map((category) => {
              const isSelected = categoryFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setCategoryFilter(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#07130d] text-white'
                      : 'text-[#07130d]/75 hover:text-[#07130d]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {viewMode === 'calendar' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Interactive Month Grid */}
            <div className="lg:col-span-7 bg-white rounded-lg border border-[#07130d]/10 p-5 sm:p-7">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl font-bold text-[#07130d]">
                  {activeMonth.label}
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={monthCursor === 0}
                    onClick={() => handleMonthSwitch(monthCursor - 1)}
                    aria-label="Previous month"
                    className="w-9 h-9 rounded-md border border-[#07130d]/15 flex items-center justify-center text-[#07130d] hover:bg-[#eef2ef] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={monthCursor === MONTHS.length - 1}
                    onClick={() => handleMonthSwitch(monthCursor + 1)}
                    aria-label="Next month"
                    className="w-9 h-9 rounded-md border border-[#07130d]/15 flex items-center justify-center text-[#07130d] hover:bg-[#eef2ef] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-2 text-center">
                {WEEKDAYS.map((day) => (
                  <div
                    key={day}
                    className="py-2 text-xs font-semibold text-[#07130d]/55"
                  >
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {calendarDays.map((day, idx) => {
                  if (day === null) {
                    return <div key={`empty-${idx}`} className="h-16 sm:h-20" />;
                  }
                  const dateKey = formatDateKey(
                    activeMonth.year,
                    activeMonth.monthIndex,
                    day
                  );
                  const dayEvents = eventsByDate[dateKey] || [];
                  const hasEvent = dayEvents.length > 0;
                  const isSelected = selectedDate === dateKey;
                  const hasRsvp = dayEvents.some((e) => rsvpIds.includes(e.id));

                  return (
                    <button
                      key={dateKey}
                      type="button"
                      onClick={() => setSelectedDate(dateKey)}
                      className={`h-16 sm:h-20 p-2 rounded-md border text-left flex flex-col justify-between transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#07130d] text-white border-[#07130d]'
                          : hasEvent
                          ? 'bg-[#f3cb09]/20 border-[#f3cb09] text-[#07130d] hover:bg-[#f3cb09]/35'
                          : 'bg-[#fafaf8] border-[#07130d]/10 text-[#07130d]/80 hover:border-[#07130d]/25'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-xs font-semibold tabular-nums">{day}</span>
                        {hasRsvp && (
                          <Check
                            className={`w-3.5 h-3.5 ${
                              isSelected ? 'text-[#f3cb09]' : 'text-[#07130d]'
                            }`}
                          />
                        )}
                      </div>
                      {hasEvent && (
                        <span
                          className={`text-[11px] font-medium leading-tight line-clamp-2 ${
                            isSelected ? 'text-[#f3cb09]' : 'text-[#07130d]'
                          }`}
                        >
                          {dayEvents[0].title}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Day / Upcoming Events Detail Panel */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-lg border border-[#07130d]/10 p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#07130d]/10 pb-3">
                  <div>
                    <p className="text-xs text-[#07130d]/60">Selected Date</p>
                    <h3 className="font-display text-lg font-bold text-[#07130d]">
                      {formatReadableDate(selectedDate)}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-[#07130d]/60 tabular-nums">
                    {selectedDayEvents.length}{' '}
                    {selectedDayEvents.length === 1 ? 'event' : 'events'}
                  </span>
                </div>

                {selectedDayEvents.length === 0 ? (
                  <div className="py-6 space-y-2 text-sm text-[#07130d]/70">
                    <p>No scheduled GMAD events on this date.</p>
                    <p className="text-xs text-[#07130d]/55">
                      Select any gold-highlighted day on the calendar to inspect volunteer shifts
                      and RSVP.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {selectedDayEvents.map((evt) => {
                      const isRsvped = rsvpIds.includes(evt.id);
                      const spotsRemaining = evt.spotsTotal - evt.spotsTaken - (isRsvped ? 1 : 0);

                      return (
                        <div key={evt.id} className="space-y-4">
                          <div className="space-y-1.5">
                            <div className="text-xs font-medium text-[#07130d]/60">
                              {evt.category} · {evt.district}
                            </div>
                            <h4 className="font-display text-xl font-bold text-[#07130d]">
                              {evt.title}
                            </h4>
                          </div>

                          <p className="text-sm text-[#07130d]/80 leading-relaxed">
                            {evt.description}
                          </p>

                          <div className="space-y-2 text-xs text-[#07130d]/75 pt-1">
                            <div className="flex items-center gap-2">
                              <Clock className="w-3.5 h-3.5 text-[#07130d]" />
                              <span className="tabular-nums">
                                {evt.startTime} – {evt.endTime}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-3.5 h-3.5 text-[#07130d]" />
                              <span>{evt.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-3.5 h-3.5 text-[#07130d]" />
                              <span className="tabular-nums">
                                Host: {evt.host} · {Math.max(0, spotsRemaining)} spots remaining
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleRsvp(evt.id)}
                            className={`w-full py-2.5 px-4 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                              isRsvped
                                ? 'bg-[#07130d] text-[#f3cb09] hover:bg-[#07130d]/90'
                                : 'bg-[#f3cb09] text-[#07130d] hover:bg-[#e0bb07]'
                            }`}
                          >
                            {isRsvped ? 'Spot Reserved (Click to Cancel)' : 'RSVP for This Event'}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Quick List of Month Events */}
              <div className="bg-white rounded-lg border border-[#07130d]/10 p-6 space-y-4">
                <h3 className="font-display text-sm font-bold text-[#07130d]">
                  All Events in {activeMonth.label}
                </h3>
                <div className="divide-y divide-[#07130d]/10">
                  {monthEvents.map((evt) => {
                    const isActive = evt.date === selectedDate;
                    return (
                      <button
                        key={evt.id}
                        type="button"
                        onClick={() => setSelectedDate(evt.date)}
                        className={`w-full py-3 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                          isActive ? 'text-[#07130d] font-semibold' : 'text-[#07130d]/80 hover:text-[#07130d]'
                        }`}
                      >
                        <div className="space-y-0.5 min-w-0">
                          <div className="text-xs text-[#07130d]/55 tabular-nums">
                            {formatReadableDate(evt.date)} · {evt.startTime}
                          </div>
                          <div className="text-sm truncate">{evt.title}</div>
                        </div>
                        {rsvpIds.includes(evt.id) && (
                          <span className="text-xs font-semibold text-[#07130d] shrink-0">
                            Going
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Agenda List View */
          <div className="space-y-4">
            {filteredEvents.map((evt) => {
              const isRsvped = rsvpIds.includes(evt.id);
              const spotsRemaining = evt.spotsTotal - evt.spotsTaken - (isRsvped ? 1 : 0);

              return (
                <article
                  key={evt.id}
                  className="bg-white rounded-lg border border-[#07130d]/10 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#07130d]/60 tabular-nums">
                      <span className="font-semibold text-[#07130d]">
                        {formatReadableDate(evt.date)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {evt.startTime} – {evt.endTime}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{evt.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{evt.location}</span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-[#07130d]">
                      {evt.title}
                    </h2>
                    <p className="text-sm text-[#07130d]/75 leading-relaxed">{evt.description}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end gap-3 shrink-0">
                    <span className="text-xs text-[#07130d]/65 tabular-nums">
                      {Math.max(0, spotsRemaining)} of {evt.spotsTotal} spots left
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleRsvp(evt.id)}
                      className={`px-5 py-2.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        isRsvped
                          ? 'bg-[#07130d] text-[#f3cb09] hover:bg-[#07130d]/90'
                          : 'bg-[#f3cb09] text-[#07130d] hover:bg-[#e0bb07]'
                      }`}
                    >
                      {isRsvped ? 'Spot Reserved' : 'RSVP Now'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
