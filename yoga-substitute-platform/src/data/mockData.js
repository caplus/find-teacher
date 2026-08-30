export const TAIWAN_REGIONS = {
  臺北市: ['中正區', '大安區', '信義區', '中山區', '松山區', '萬華區'],
  新北市: ['板橋區', '三重區', '中和區', '永和區', '新莊區', '淡水區'],
  桃園市: ['桃園區', '中壢區', '八德區', '龜山區', '大溪區', '蘆竹區'],
  臺中市: ['中區', '西區', '北區', '南區', '西屯區', '北屯區'],
  臺南市: ['中西區', '東區', '南區', '北區', '安平區', '安南區'],
  高雄市: ['前金區', '苓雅區', '鼓山區', '三民區', '左營區', '鳳山區'],
};

export const COURSE_TAGS = ['瑜珈', '皮拉提斯', '空中瑜珈', 'Zumba', 'TRX', '伸展'];

export const MOCK_USERS = [
  {
    id: 'u1',
    role: 'ADMIN',
    name: '艾莉絲 (Alice)',
    avatar: 'https://i.pravatar.cc/150?u=u1',
    bio: '專職於空中瑜珈與皮拉提斯，曾於多家工作室擔任教練。',
    skills: ['空中瑜珈', '皮拉提斯'],
    certificates: ['RYT200', '空中瑜珈一級'],
    bank_account: '台新 812 2888-1234-5678',
    notification_prefs: { enabled: true, regions: ['臺北市大安區'] },
  },
  {
    id: 'u2',
    role: 'TEACHER',
    name: '鮑伯 (Bob)',
    avatar: 'https://i.pravatar.cc/150?u=u2',
    bio: '熱愛高強度間歇與 Zumba，帶動氣氛能力極佳。',
    skills: ['Zumba', '肌力訓練'],
    certificates: ['AFAA WT'],
    bank_account: '國泰 013 0000-9876-5432',
    notification_prefs: { enabled: false, regions: [] },
  },
  {
    id: 'u3',
    role: 'TEACHER',
    name: '克洛伊 (Chloe)',
    avatar: 'https://i.pravatar.cc/150?u=u3',
    bio: '十年瑜珈教學經驗，擅長陰瑜珈、流瑜珈。',
    skills: ['流瑜珈', '陰瑜珈'],
    certificates: ['RYT500', '墊上皮拉提斯'],
    bank_account: '玉山 808 1111-2222-3333',
    notification_prefs: { enabled: true, regions: ['臺中市西屯區'] },
  },
];

export const INITIAL_CLASSES = [
  {
    id: 'c1',
    requester_id: 'u1',
    course_name: '基礎空中環',
    region: '臺北市大安區',
    location: 'DW Yoga 忠孝館',
    class_date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    start_time: '14:00',
    end_time: '15:00',
    fee: 800,
    note: '需提早15分鐘開門準備',
    status: 'OPEN',
    payment_status: 'UNPAID',
    batch_group_id: null,
  },
  {
    id: 'c2',
    requester_id: 'u3',
    course_name: '流瑜珈體驗課',
    region: '臺中市西屯區',
    location: '樂活工作室',
    class_date: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
    start_time: '18:30',
    end_time: '19:30',
    fee: 950,
    note: '初學者可帶同學',
    status: 'OPEN',
    payment_status: 'UNPAID',
    batch_group_id: null,
  },
];
