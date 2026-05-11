import { AfterViewInit, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

interface CalendarDay {
  date: number | null;
  isAvailable: boolean;
  isCurrentMonth: boolean;
  fullDate: Date | null;
}

@Component({
  selector: 'app-bookdemo',
  imports: [CommonModule],
  templateUrl: './bookdemo.html',
  styleUrl: './bookdemo.scss',
})
export class Bookdemo implements OnInit, AfterViewInit{
  [x: string]: any;
  currentDate: Date = new Date();
  currentMonth: Date = new Date();
  calendarDays: CalendarDay[] = [];
  selectedDate: Date | null = null;
  currentTimezone: string = '';
  currentTime: string = '';
  selectedTimezone: string = '';
  showTimezoneDropdown: boolean = false;
  canGoToPreviousMonth: boolean = true;
  
  readonly commonTimezones = [
    { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
    { value: 'America/New_York', label: 'Eastern Time (ET)' },
    { value: 'America/Chicago', label: 'Central Time (CT)' },
    { value: 'America/Denver', label: 'Mountain Time (MT)' },
    { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
    { value: 'Europe/London', label: 'London (GMT/BST)' },
    { value: 'Europe/Paris', label: 'Central European Time (CET)' },
    { value: 'Europe/Berlin', label: 'Berlin (CET/CEST)' },
    { value: 'Asia/Dubai', label: 'Dubai (GST)' },
    { value: 'Asia/Kolkata', label: 'India Standard Time (IST)' },
    { value: 'Asia/Shanghai', label: 'China Standard Time (CST)' },
    { value: 'Asia/Tokyo', label: 'Japan Standard Time (JST)' },
    { value: 'Australia/Sydney', label: 'Australian Eastern Time (AET)' }
  ];

  readonly weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  readonly monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router, private route: ActivatedRoute) { }
  ngOnInit() {
    this.generateCalendar();
    this.initializeTimezone();
    this.updateCurrentTime();
    setInterval(() => this.updateCurrentTime(), 60000); // Update every minute
  }
  ngAfterViewInit(): void {
    this.route.fragment.subscribe((fragment: string | null) => {
      if (fragment) {
        setTimeout(() => {
          const el = document.getElementById(fragment);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    });
  }

  generateCalendar() {
    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Check if we can go to previous month
    const currentMonthStart = new Date(year, month, 1);
    const todayMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    this.canGoToPreviousMonth = currentMonthStart > todayMonthStart;
    
    // Get first day of month and adjust for Monday start
    const firstDay = new Date(year, month, 1);
    const startDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
    
    // Get last day of month
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    
    // Get previous month's last days
    const prevMonth = new Date(year, month, 0);
    const daysInPrevMonth = prevMonth.getDate();
    
    this.calendarDays = [];
    
    // Previous month days
    for (let i = startDay - 1; i >= 0; i--) {
      const date = daysInPrevMonth - i;
      const fullDate = new Date(year, month - 1, date);
      this.calendarDays.push({
        date,
        isAvailable: false,
        isCurrentMonth: false,
        fullDate
      });
    }
    
    // Current month days
    for (let date = 1; date <= daysInMonth; date++) {
      const fullDate = new Date(year, month, date);
      const isPast = fullDate.getTime() < today.getTime();
      const isAvailable = !isPast && this.isDateAvailable(fullDate);
      
      this.calendarDays.push({
        date,
        isAvailable,
        isCurrentMonth: true,
        fullDate
      });
    }
    
    // Next month days to complete the grid
    const totalCells = this.calendarDays.length;
    const remainingCells = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
    
    for (let date = 1; date <= remainingCells; date++) {
      this.calendarDays.push({
        date,
        isAvailable: false,
        isCurrentMonth: false,
        fullDate: new Date(year, month + 1, date)
      });
    }
  }

  isDateAvailable(date: Date): boolean {
    // Simple availability logic - weekdays and some weekends
    const dayOfWeek = date.getDay();
    const today = new Date();
    const isFuture = date > today;
    
    // Make weekdays available, some weekends available
    if (dayOfWeek >= 1 && dayOfWeek <= 5) { // Monday to Friday
      return isFuture;
    } else { // Saturday and Sunday
      // Make some weekends available randomly for demo
      return isFuture && Math.random() > 0.3;
    }
  }

  previousMonth() {
    if (this.canGoToPreviousMonth) {
      this.currentMonth = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() - 1);
      this.generateCalendar();
    }
  }

  nextMonth() {
    this.currentMonth = new Date(this.currentMonth.getFullYear(), this.currentMonth.getMonth() + 1);
    this.generateCalendar();
  }

  selectDate(day: CalendarDay) {
    if (day.isAvailable && day.fullDate) {
      this.selectedDate = day.fullDate;
      console.log('Selected date:', this.selectedDate);
    }
  }

  initializeTimezone() {
    try {
      const browserTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      this.selectedTimezone = browserTimezone;
    } catch (error) {
      this.selectedTimezone = 'UTC';
    }
  }

  updateTimezone() {
    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      });
      
      // Format timezone name
      const timezoneName = timezone.replace(/_/g, ' ');
      this.currentTimezone = `${timezoneName} (${timeString})`;
    } catch (error) {
      this.currentTimezone = 'Local Time';
    }
  }

  toggleTimezoneDropdown() {
    this.showTimezoneDropdown = !this.showTimezoneDropdown;
  }

  selectTimezone(timezone: string) {
    this.selectedTimezone = timezone;
    this.showTimezoneDropdown = false;
    this.updateCurrentTime();
  }

  getTimezoneLabel(): string {
    const timezone = this.commonTimezones.find(tz => tz.value === this.selectedTimezone);
    return timezone ? timezone.label : this.selectedTimezone;
  }

  updateCurrentTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true,
      timeZone: this.selectedTimezone
    });
    
    try {
      const timezoneLabel = this.getTimezoneLabel();
      this.currentTime = `${timezoneLabel} (${timeString})`;
    } catch (error) {
      this.currentTime = `${this.selectedTimezone} (${timeString})`;
    }
  }

  getMonthYearDisplay(): string {
    return `${this.monthNames[this.currentMonth.getMonth()]} ${this.currentMonth.getFullYear()}`;
  }

  isToday(day: CalendarDay): boolean {
    if (!day.fullDate) return false;
    const today = new Date();
    return day.fullDate.toDateString() === today.toDateString();
  }

  isSelected(day: CalendarDay): boolean {
    if (!day.fullDate || !this.selectedDate) return false;
    return day.fullDate.toDateString() === this.selectedDate.toDateString();
  }
}
