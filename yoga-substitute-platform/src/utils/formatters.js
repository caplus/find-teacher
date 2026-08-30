export const getTodayStr = () => new Date().toISOString().split('T')[0];

export const getDayOfWeekStr = (dateString) => {
  if (!dateString) return '';
  const days = ['日', '一', '二', '三', '四', '五', '六'];
  return `(${days[new Date(dateString).getDay()]})`;
};

export const isUrgent = (dateStr, timeStr) => {
  const diffHours = (new Date(`${dateStr}T${timeStr}`) - new Date()) / (1000 * 60 * 60);
  return diffHours > 0 && diffHours <= 48;
};

export const getStatusLabel = (course) => {
  const isPast = new Date(course.class_date) < new Date(getTodayStr());

  if (course.status === 'COMPLETED') {
    return { text: '已結案', style: 'bg-gray-100 text-gray-600' };
  }

  if (course.status === 'MATCHED') {
    return { text: '已確認代課', style: 'bg-teal-100 text-teal-700' };
  }

  if (isPast && course.status === 'OPEN') {
    return { text: '已過期', style: 'bg-gray-100 text-gray-500' };
  }

  return { text: '徵求中・尚未應徵', style: 'bg-pink-100 text-pink-600' };
};
