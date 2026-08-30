import {
  getDayOfWeekStr,
  isUrgent,
  isExpiredCourse,
  isPaidAndCompleted,
  getCourseStatusMeta,
  getStatusLabel,
  getTodayStr,
} from './formatters';

describe('formatters', () => {
  describe('getDayOfWeekStr', () => {
    it('should return day of week string', () => {
      expect(getDayOfWeekStr('2024-01-01')).toBe('(一)'); // Jan 1, 2024 is Monday
    });

    it('should return empty string for invalid date', () => {
      expect(getDayOfWeekStr(null)).toBe('');
      expect(getDayOfWeekStr('')).toBe('');
    });
  });

  describe('isUrgent', () => {
    it('should return true for urgent courses (within 48 hours)', () => {
      const now = new Date();
      const in24Hours = new Date(now.getTime() + 24 * 60 * 60 * 1000);
      const dateStr = in24Hours.toISOString().split('T')[0];
      const timeStr = in24Hours.toTimeString().substring(0, 5);
      
      expect(isUrgent(dateStr, timeStr)).toBe(true);
    });

    it('should return false for courses beyond 48 hours', () => {
      const now = new Date();
      const in72Hours = new Date(now.getTime() + 72 * 60 * 60 * 1000);
      const dateStr = in72Hours.toISOString().split('T')[0];
      const timeStr = in72Hours.toTimeString().substring(0, 5);
      
      expect(isUrgent(dateStr, timeStr)).toBe(false);
    });

    it('should return false for past courses', () => {
      const now = new Date();
      const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
      const dateStr = yesterday.toISOString().split('T')[0];
      const timeStr = yesterday.toTimeString().substring(0, 5);
      
      expect(isUrgent(dateStr, timeStr)).toBe(false);
    });
  });

  describe('isExpiredCourse', () => {
    it('should return true for courses past end time with status OPEN', () => {
      const pastDate = new Date(new Date().getTime() - 2 * 60 * 60 * 1000);
      const course = {
        class_date: pastDate.toISOString().split('T')[0],
        end_time: pastDate.toTimeString().substring(0, 5),
        status: 'OPEN',
      };
      expect(isExpiredCourse(course)).toBe(true);
    });

    it('should return true for courses past end time with status MATCHED', () => {
      const pastDate = new Date(new Date().getTime() - 2 * 60 * 60 * 1000);
      const course = {
        class_date: pastDate.toISOString().split('T')[0],
        end_time: pastDate.toTimeString().substring(0, 5),
        status: 'MATCHED',
      };
      expect(isExpiredCourse(course)).toBe(true);
    });

    it('should return false for courses past end time with status COMPLETED', () => {
      const pastDate = new Date(new Date().getTime() - 2 * 60 * 60 * 1000);
      const course = {
        class_date: pastDate.toISOString().split('T')[0],
        end_time: pastDate.toTimeString().substring(0, 5),
        status: 'COMPLETED',
      };
      expect(isExpiredCourse(course)).toBe(false);
    });

    it('should return false for future courses', () => {
      const futureDate = new Date(new Date().getTime() + 24 * 60 * 60 * 1000);
      const course = {
        class_date: futureDate.toISOString().split('T')[0],
        end_time: futureDate.toTimeString().substring(0, 5),
        status: 'OPEN',
      };
      expect(isExpiredCourse(course)).toBe(false);
    });

    it('should return false for courses without date/time', () => {
      const course = {
        class_date: null,
        end_time: null,
        status: 'OPEN',
      };
      expect(isExpiredCourse(course)).toBe(false);
    });
  });

  describe('isPaidAndCompleted', () => {
    it('should return true for paid and completed courses with attendance', () => {
      const course = {
        status: 'COMPLETED',
        payment_status: 'PAID',
        attendance_status: 'ATTENDED',
      };
      expect(isPaidAndCompleted(course)).toBe(true);
    });

    it('should return false for courses with NO_SHOW', () => {
      const course = {
        status: 'COMPLETED',
        payment_status: 'PAID',
        attendance_status: 'NO_SHOW',
      };
      expect(isPaidAndCompleted(course)).toBe(false);
    });

    it('should return false for unpaid courses', () => {
      const course = {
        status: 'COMPLETED',
        payment_status: 'UNPAID',
        attendance_status: 'ATTENDED',
      };
      expect(isPaidAndCompleted(course)).toBe(false);
    });

    it('should return false for incomplete courses', () => {
      const course = {
        status: 'OPEN',
        payment_status: 'PAID',
        attendance_status: 'ATTENDED',
      };
      expect(isPaidAndCompleted(course)).toBe(false);
    });
  });

  describe('getCourseStatusMeta', () => {
    it('should return "未到課" status for NO_SHOW', () => {
      const course = {
        attendance_status: 'NO_SHOW',
        class_date: '2024-01-01',
        end_time: '15:00',
        status: 'COMPLETED',
      };
      const meta = getCourseStatusMeta(course);
      expect(meta.text).toBe('未到課');
      expect(meta.style).toBe('status-red');
    });

    it('should return "已過期" status for expired courses', () => {
      const pastDate = new Date(new Date().getTime() - 2 * 60 * 60 * 1000);
      const course = {
        class_date: pastDate.toISOString().split('T')[0],
        end_time: pastDate.toTimeString().substring(0, 5),
        status: 'OPEN',
        attendance_status: 'ATTENDED',
      };
      const meta = getCourseStatusMeta(course);
      expect(meta.text).toBe('已過期');
      expect(meta.style).toBe('status-gray');
    });

    it('should return "已結清" status for completed and paid courses', () => {
      const pastDate = new Date(new Date().getTime() - 2 * 60 * 60 * 1000);
      const course = {
        class_date: pastDate.toISOString().split('T')[0],
        end_time: pastDate.toTimeString().substring(0, 5),
        status: 'COMPLETED',
        payment_status: 'PAID',
        attendance_status: 'ATTENDED',
        review_status: 'POSITIVE',
      };
      const meta = getCourseStatusMeta(course);
      expect(meta.text).toBe('已結清');
      expect(meta.style).toBe('status-teal');
    });

    it('should return "已完成未結清" status for completed but unpaid courses', () => {
      const pastDate = new Date(new Date().getTime() - 2 * 60 * 60 * 1000);
      const course = {
        class_date: pastDate.toISOString().split('T')[0],
        end_time: pastDate.toTimeString().substring(0, 5),
        status: 'COMPLETED',
        payment_status: 'UNPAID',
        attendance_status: 'ATTENDED',
      };
      const meta = getCourseStatusMeta(course);
      expect(meta.text).toBe('已完成未結清');
      expect(meta.style).toBe('status-gray');
    });

    it('should return "已確認代課" status for MATCHED courses', () => {
      const futureDate = new Date(new Date().getTime() + 24 * 60 * 60 * 1000);
      const course = {
        class_date: futureDate.toISOString().split('T')[0],
        end_time: futureDate.toTimeString().substring(0, 5),
        status: 'MATCHED',
        payment_status: 'UNPAID',
        attendance_status: null,
      };
      const meta = getCourseStatusMeta(course);
      expect(meta.text).toBe('已確認代課');
      expect(meta.style).toBe('status-teal');
    });

    it('should return "徵求中・尚未應徵" status for OPEN courses', () => {
      const futureDate = new Date(new Date().getTime() + 24 * 60 * 60 * 1000);
      const course = {
        class_date: futureDate.toISOString().split('T')[0],
        end_time: futureDate.toTimeString().substring(0, 5),
        status: 'OPEN',
        payment_status: 'UNPAID',
        attendance_status: null,
      };
      const meta = getCourseStatusMeta(course);
      expect(meta.text).toBe('徵求中・尚未應徵');
      expect(meta.style).toBe('status-pink');
    });
  });

  describe('getStatusLabel', () => {
    it('should return status text and style', () => {
      const course = {
        class_date: '2024-01-01',
        end_time: '15:00',
        status: 'OPEN',
        payment_status: 'UNPAID',
        attendance_status: null,
      };
      const label = getStatusLabel(course);
      expect(label).toHaveProperty('text');
      expect(label).toHaveProperty('style');
    });
  });

  describe('getTodayStr', () => {
    it('should return today date in YYYY-MM-DD format', () => {
      const today = getTodayStr();
      expect(today).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  });
});
