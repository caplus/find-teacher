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

/**
 * 判斷課程是否已過期（課程時間已過，且課程尚未完成交易）
 */
export const isExpiredCourse = (course = {}) => {
  if (!course.class_date || !course.end_time) return false;
  const courseEnd = new Date(`${course.class_date}T${course.end_time}`);
  const isPast = courseEnd <= new Date();
  // 課程已過期：時間已過，且狀態不是 COMPLETED
  return isPast && course.status !== 'COMPLETED';
};

/**
 * 判斷課程是否已結清（已完成交易、費用已支付、且非未到課）
 */
export const isPaidAndCompleted = (course = {}) => {
  return (
    course.status === 'COMPLETED' &&
    course.payment_status === 'PAID' &&
    course.attendance_status !== 'NO_SHOW'
  );
};

export const getCourseStatusMeta = (course = {}) => {
  const endAt = course.class_date && course.end_time ? new Date(`${course.class_date}T${course.end_time}`) : null;
  const isPast = endAt ? endAt <= new Date() : false;

  // 未到課狀態優先判斷
  if (course.attendance_status === 'NO_SHOW') {
    return {
      text: '未到課',
      style: 'status-red',
      reviewText: '負評',
      paymentText: '費用未結清',
      showPayment: false,
      isCompleted: true,
    };
  }

  // 課程已過期（時間已過，但尚未完成交易）
  if (isExpiredCourse(course)) {
    return {
      text: '已過期',
      style: 'status-gray',
      reviewText: '未評價',
      paymentText: '未結清',
      showPayment: false,
      isCompleted: false,
    };
  }

  // 課程已完成
  if (isPast && course.status === 'COMPLETED') {
    const paid = course.payment_status === 'PAID';
    return {
      text: paid ? '已結清' : '已完成未結清',
      style: paid ? 'status-teal' : 'status-gray',
      reviewText: course.review_status === 'NEGATIVE' ? '負評' : course.review_status === 'POSITIVE' ? '正評' : '未評價',
      paymentText: paid ? '已結清' : '未結清',
      showPayment: true,
      isCompleted: true,
    };
  }

  // 已確認代課（匹配成功，課程未開始）
  if (course.status === 'MATCHED') {
    return {
      text: '已確認代課',
      style: 'status-teal',
      reviewText: '未評價',
      paymentText: course.payment_status === 'PAID' ? '已結清' : '未結清',
      showPayment: false,
      isCompleted: false,
    };
  }

  // 預設：徵求中（課程未開始，尚未配對）
  return {
    text: '徵求中・尚未應徵',
    style: 'status-pink',
    reviewText: '未評價',
    paymentText: course.payment_status === 'PAID' ? '已結清' : '未結清',
    showPayment: false,
    isCompleted: false,
  };
};

export const getStatusLabel = (course) => {
  const meta = getCourseStatusMeta(course);
  return { text: meta.text, style: meta.style };
};
