import { AfterViewInit, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { environment } from '../../../environment';

interface CalendarDay {
  date: number | null;
  isAvailable: boolean;
  isCurrentMonth: boolean;
  fullDate: Date | null;
}

@Component({
  selector: 'app-bookdemo',
  imports: [CommonModule, FormsModule],
  templateUrl: './bookdemo.html',
  styleUrl: './bookdemo.scss',
})
export class Bookdemo implements OnInit, AfterViewInit {
  [x: string]: any;

  // ── Calendar state ──
  currentDate: Date = new Date();
  currentMonth: Date = new Date();
  calendarDays: CalendarDay[] = [];
  selectedDate: Date | null = null;
  currentTimezone: string = '';
  currentTime: string = '';
  selectedTimezone: string = '';
  showTimezoneDropdown: boolean = false;
  canGoToPreviousMonth: boolean = true;

  // ── Form fields ──
  formData = {
    fullName: '',
    email: '',
    phone: '',
    company: '',
    designation: '',
    message: ''
  };

  // ── Submission state ──
  isSubmitting: boolean = false;
  submitSuccess: boolean = false;
  submitError: string = '';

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

  constructor(
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.generateCalendar();
    this.initializeTimezone();
    this.updateCurrentTime();
    setInterval(() => this.updateCurrentTime(), 60000);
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

  // ── Calendar methods ──────────────────────────────────────────

  generateCalendar() {
    const year = this.currentMonth.getFullYear();
    const month = this.currentMonth.getMonth();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const currentMonthStart = new Date(year, month, 1);
    const todayMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    this.canGoToPreviousMonth = currentMonthStart > todayMonthStart;

    const firstDay = new Date(year, month, 1);
    const startDay = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;

    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    const prevMonth = new Date(year, month, 0);
    const daysInPrevMonth = prevMonth.getDate();

    this.calendarDays = [];

    for (let i = startDay - 1; i >= 0; i--) {
      const date = daysInPrevMonth - i;
      const fullDate = new Date(year, month - 1, date);
      this.calendarDays.push({ date, isAvailable: false, isCurrentMonth: false, fullDate });
    }

    for (let date = 1; date <= daysInMonth; date++) {
      const fullDate = new Date(year, month, date);
      const isPast = fullDate.getTime() < today.getTime();
      const isAvailable = !isPast && this.isDateAvailable(fullDate);
      this.calendarDays.push({ date, isAvailable, isCurrentMonth: true, fullDate });
    }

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

  // FIX: Removed Math.random() — weekdays are available, weekends are not.
  // Availability is now deterministic and stable across re-renders.
  isDateAvailable(date: Date): boolean {
    const dayOfWeek = date.getDay();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const isFuture = date >= today;
    // 0 = Sunday, 6 = Saturday
    return isFuture && dayOfWeek >= 1 && dayOfWeek <= 5;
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
    }
  }

  getSelectedDateDisplay(): string {
    if (!this.selectedDate) return '';
    return this.selectedDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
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

  getMonthYearDisplay(): string {
    return `${this.monthNames[this.currentMonth.getMonth()]} ${this.currentMonth.getFullYear()}`;
  }

  // ── Timezone methods ──────────────────────────────────────────

  initializeTimezone() {
    try {
      this.selectedTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      this.selectedTimezone = 'UTC';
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
    const tz = this.commonTimezones.find(t => t.value === this.selectedTimezone);
    return tz ? tz.label : this.selectedTimezone;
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
      this.currentTime = `${this.getTimezoneLabel()} (${timeString})`;
    } catch {
      this.currentTime = `${this.selectedTimezone} (${timeString})`;
    }
  }

  updateTimezone() {
    try {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
      this.currentTimezone = `${timezone.replace(/_/g, ' ')} (${timeString})`;
    } catch {
      this.currentTimezone = 'Local Time';
    }
  }

  // ── Form submit ───────────────────────────────────────────────

  onSubmit(form?: NgForm) {
    this.submitError = '';

    if (form) {
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
      if (form.invalid) return;
    }

    if (!this.formData.fullName.trim() || !this.formData.email.trim() ||
        !this.formData.company.trim() || !this.formData.designation.trim() ||
        !this.formData.message.trim()) {
      this.submitError = 'Please fill in all required fields.';
      return;
    }

    this.isSubmitting = true;

    const payload = {
      name: this.formData.fullName.trim(),
      email: this.formData.email.trim(),
      phone: this.formData.phone.trim(),
      company: this.formData.company.trim(),
      designation: this.formData.designation.trim(),
      message: this.formData.message.trim(),
      selectedDate: this.selectedDate ? this.getSelectedDateDisplay() : ''
    };

    window.open('https://calendly.com/amitbiyani', '_blank');

    this.http.post<{ success: boolean; message: string }>(
      `${environment.apiUrl}/book-demo`,
      payload
    ).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        if (response.success) {
          // FIX: Set state before reloading so it's visible if reload is removed later.
          // Removed the erroneous `this.isSubmitting = true` that followed immediately after.
          this.submitSuccess = true;
          this.formData = { fullName: '', email: '', phone: '', company: '', designation: '', message: '' };
          this.selectedDate = null;
          window.location.reload();
        } else {
          this.submitError = 'Something went wrong. Please try again.';
        }
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('Book demo error:', err);
        this.submitError = 'Failed to send. Please try again later.';
      }
    });
  }
}