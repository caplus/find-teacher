import { useEffect, useMemo, useState } from 'react';
import './App.css';
import { NavItem } from './components/layout/NavItem';
import { TAIWAN_REGIONS, MOCK_USERS, INITIAL_CLASSES } from './data/mockData';
import {
  Bell,
  Calendar,
  ChevronLeft,
  Clock,
  Flame,
  Home,
  MapPin,
  PlusCircle,
  Shield,
  Star,
  TrendingUp,
  User,
} from './components/icons/Icons';
import { getCourseStatusMeta, getDayOfWeekStr, getTodayStr, isUrgent, isExpiredCourse, isPaidAndCompleted } from './utils/formatters';

function App() {
  const [currentView, setCurrentView] = useState('BOARD');
  const [currentUser, setCurrentUser] = useState(MOCK_USERS[0]);
  const [selectedClassId, setSelectedClassId] = useState(INITIAL_CLASSES[0].id);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('ALL');
  const [boardShowPast, setBoardShowPast] = useState(false);

  const courses = useMemo(
    () =>
      INITIAL_CLASSES.map((course) => ({
        ...course,
        requester: MOCK_USERS.find((user) => user.id === course.requester_id),
        teacher: MOCK_USERS.find((user) => user.id === course.teacher_id),
      })),
    [],
  );

  const visibleClasses = useMemo(() => {
    let result = courses.filter((course) => {
      const active = course.status === 'OPEN' || course.status === 'MATCHED';
      return active && (boardShowPast || !isExpiredCourse(course));
    });

    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();
      result = result.filter(
        (course) =>
          course.course_name.toLowerCase().includes(query) ||
          course.location.toLowerCase().includes(query) ||
          course.region.toLowerCase().includes(query),
      );
    }

    if (filter === 'URGENT') {
      result = result.filter((course) => isUrgent(course.class_date, course.start_time));
    }

    if (filter === 'HIGH_PAY') {
      result = result.filter((course) => course.fee >= 1000);
    }

    return result.sort((a, b) => new Date(`${a.class_date}T${a.start_time}`) - new Date(`${b.class_date}T${b.start_time}`));
  }, [courses, searchTerm, filter, boardShowPast]);

  const navigateTo = (view, classId = null) => {
    setCurrentView(view);
    if (classId) setSelectedClassId(classId);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-block">
          <span className="brand-mark">🧘</span>
          <div>
            <p className="brand-kicker">YogaSubstitute</p>
            <h1>代課媒合平台</h1>
          </div>
        </div>

        <div className="topbar-actions">
          <div className="user-chip">
            <img src={currentUser.avatar} alt={currentUser.name} />
            <span>{currentUser.name}</span>
          </div>
          <button type="button" className="icon-button" aria-label="通知中心">
            <Bell size={20} />
          </button>
        </div>
      </header>

      <main className="content-shell">
        {currentView === 'BOARD' && (
          <BoardView
            courses={visibleClasses}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filter={filter}
            setFilter={setFilter}
            onSelectCourse={(id) => navigateTo('DETAIL', id)}
            currentUser={currentUser}
            showPast={boardShowPast}
            setShowPast={setBoardShowPast}
          />
        )}

        {currentView === 'CREATE' && <CreateRequestView currentUser={currentUser} onBack={() => navigateTo('BOARD')} />}

        {currentView === 'DETAIL' && (
          <DetailView
            course={courses.find((item) => item.id === selectedClassId) || courses[0]}
            onBack={() => navigateTo('BOARD')}
            currentUser={currentUser}
          />
        )}

        {currentView === 'PROFILE' && (
          <ProfileView
            currentUser={currentUser}
            courses={courses}
            onSwitchToTeacher={() => navigateTo('TEACHER')}
            onSwitchToAdmin={() => navigateTo('ADMIN')}
          />
        )}

        {currentView === 'TEACHER' && <TeacherView currentUser={currentUser} courses={courses} />}
        {currentView === 'ADMIN' && <AdminView courses={courses} />}
      </main>

      <nav className="bottom-nav" aria-label="主要導覽">
        <NavItem icon={<Home size={22} />} label="大廳" active={currentView === 'BOARD'} onClick={() => navigateTo('BOARD')} />
        <NavItem icon={<PlusCircle size={22} />} label="發佈" active={currentView === 'CREATE'} onClick={() => navigateTo('CREATE')} />
        <NavItem icon={<User size={22} />} label="我的" active={currentView === 'PROFILE'} onClick={() => navigateTo('PROFILE')} />
        <NavItem icon={<Star size={22} />} label="老師" active={currentView === 'TEACHER'} onClick={() => navigateTo('TEACHER')} />
        <NavItem icon={<Shield size={22} />} label="管理" active={currentView === 'ADMIN'} onClick={() => navigateTo('ADMIN')} />
      </nav>
    </div>
  );
}

function BoardView({ courses, searchTerm, setSearchTerm, filter, setFilter, onSelectCourse, currentUser, showPast, setShowPast }) {
  return (
    <section className="board-view">
      <div className="panel search-panel">
        <input
          type="text"
          placeholder="搜尋課程、地區或地點..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
        <div className="filter-row">
          <button type="button" className={filter === 'ALL' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('ALL')}>全部案件</button>
          <button type="button" className={filter === 'URGENT' ? 'filter-btn active urgent' : 'filter-btn urgent'} onClick={() => setFilter('URGENT')}><Flame size={14} /> 急件優先</button>
          <button type="button" className={filter === 'HIGH_PAY' ? 'filter-btn active hot' : 'filter-btn hot'} onClick={() => setFilter('HIGH_PAY')}><TrendingUp size={14} /> 高時薪</button>
          <label className="show-past-toggle">
            <input type="checkbox" checked={showPast} onChange={() => setShowPast((value) => !value)} />
            顯示已過期資訊
          </label>
        </div>
      </div>

      <div className="course-list">
        {courses.length === 0 ? (
          <div className="empty-state">目前沒有符合的代課需求</div>
        ) : (
          courses.map((course) => {
            const statusMeta = getCourseStatusMeta(course);

            return (
              <article key={course.id} className="course-card" onClick={() => onSelectCourse(course.id)}>
                <div className="card-badges">
                  {course.requester_id === currentUser.id && <span className="badge badge-pink">我的發佈</span>}
                  {isUrgent(course.class_date, course.start_time) && <span className="badge badge-red"><Flame size={12} /> 急件</span>}
                </div>

                <div className="course-header">
                  <img src={course.requester?.avatar || 'https://placehold.co/150'} alt={course.requester?.name || 'requester'} />
                  <div>
                    <h3>{course.course_name}</h3>
                    <p>{course.requester?.name || '未知使用者'} 徵求代課</p>
                  </div>
                </div>

                <div className="meta-grid">
                  <span><Calendar size={15} /> {course.class_date} {getDayOfWeekStr(course.class_date)}</span>
                  <span><Clock size={15} /> {course.start_time}-{course.end_time}</span>
                  <span className="location"><MapPin size={15} /> {course.region} - {course.location}</span>
                </div>

                {course.note && <div className="note-pill">備註：{course.note}</div>}

                <div className="card-footer">
                  <div>
                    <strong>NT$ {course.fee}</strong>
                    <span className={`status-badge ${statusMeta.style}`}>{statusMeta.text}</span>
                  </div>
                  <button type="button">查看詳情</button>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}

function CreateRequestView({ currentUser, onBack }) {
  const [selectedCity, setSelectedCity] = useState('台北市');
  const [selectedDistrict, setSelectedDistrict] = useState(TAIWAN_REGIONS['台北市'][0]);
  const [form, setForm] = useState({ course_name: '', location: '', fee: 800, note: '' });
  const [slots, setSlots] = useState([{ id: Date.now(), class_date: '', start_time: '18:00', end_time: '19:00' }]);

  useEffect(() => {
    setSelectedDistrict(TAIWAN_REGIONS[selectedCity][0]);
  }, [selectedCity]);

  const updateForm = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));
  const updateSlot = (id, field, value) => {
    setSlots((prev) => prev.map((slot) => (slot.id === id ? { ...slot, [field]: value } : slot)));
  };

  const addSlot = () => {
    setSlots((prev) => [...prev, { id: Date.now() + Math.random(), class_date: '', start_time: '18:00', end_time: '19:00' }]);
  };

  const publish = (event) => {
    event.preventDefault();
    const region = `${selectedCity}${selectedDistrict}`;
    const newClasses = slots.map((slot, index) => ({
      id: `c${Date.now()}${index}`,
      requester_id: currentUser.id,
      course_name: form.course_name,
      region,
      location: form.location,
      fee: Number(form.fee),
      note: form.note,
      class_date: slot.class_date,
      start_time: slot.start_time,
      end_time: slot.end_time,
      status: 'OPEN',
      payment_status: 'UNPAID',
      created_at: Date.now(),
    }));

    console.log('publish', newClasses);
    onBack();
  };

  return (
    <section className="panel form-panel">
      <button type="button" className="back-link" onClick={onBack}><ChevronLeft size={18} /> 返回</button>
      <h2>發佈代課需求</h2>

      <form onSubmit={publish} className="request-form">
        <label>
          <span>課程名稱</span>
          <input required value={form.course_name} onChange={(e) => updateForm('course_name', e.target.value)} placeholder="例如：空中環" />
        </label>

        <div className="two-col">
          <label>
            <span>縣市</span>
            <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
              {Object.keys(TAIWAN_REGIONS).map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </label>

          <label>
            <span>行政區</span>
            <select value={selectedDistrict} onChange={(e) => setSelectedDistrict(e.target.value)}>
              {TAIWAN_REGIONS[selectedCity].map((district) => (
                <option key={district} value={district}>{district}</option>
              ))}
            </select>
          </label>
        </div>

        <label>
          <span>上課地點</span>
          <input required value={form.location} onChange={(e) => updateForm('location', e.target.value)} placeholder="例如：DW Yoga 忠孝館" />
        </label>

        <label>
          <span>單堂費用 (NT$)</span>
          <input required type="number" min="0" step="100" value={form.fee} onChange={(e) => updateForm('fee', Number(e.target.value))} />
        </label>

        <label>
          <span>備註</span>
          <textarea value={form.note} onChange={(e) => updateForm('note', e.target.value)} rows="3" placeholder="例如：需提早 15 分鐘到場" />
        </label>

        <div className="slot-header">
          <h3>時段設定</h3>
          <button type="button" className="mini-button" onClick={addSlot}><PlusCircle size={16} /> 新增時段</button>
        </div>

        {slots.map((slot, index) => (
          <div key={slot.id} className="slot-box">
            <label>
              <span>日期 {index + 1}</span>
              <input required type="date" min={getTodayStr()} value={slot.class_date} onChange={(e) => updateSlot(slot.id, 'class_date', e.target.value)} />
            </label>
            <div className="two-col">
              <label>
                <span>開始時間</span>
                <input required type="time" value={slot.start_time} onChange={(e) => updateSlot(slot.id, 'start_time', e.target.value)} />
              </label>
              <label>
                <span>結束時間</span>
                <input required type="time" value={slot.end_time} onChange={(e) => updateSlot(slot.id, 'end_time', e.target.value)} />
              </label>
            </div>
          </div>
        ))}

        <button type="submit" className="primary-button">確認發佈 ({slots.length} 堂)</button>
      </form>
    </section>
  );
}

function DetailView({ course, onBack, currentUser }) {
  if (!course) return <div className="panel empty-state">找不到該課程</div>;

  const statusMeta = getCourseStatusMeta(course);
  const canSeePaymentInfo = currentUser && (currentUser.id === course.requester_id || currentUser.id === course.teacher_id || currentUser.role === 'ADMIN');

  return (
    <section className="panel detail-panel">
      <button type="button" className="back-link" onClick={onBack}><ChevronLeft size={18} /> 返回</button>
      <div className="detail-header">
        <div>
          <p className="eyebrow">代課詳情</p>
          <h2>{course.course_name}</h2>
        </div>
        <span className={`status-badge ${statusMeta.style}`}>{statusMeta.text}</span>
      </div>

      <div className="detail-grid">
        <div><MapPin size={16} /> {course.region} - {course.location}</div>
        <div><Calendar size={16} /> {course.class_date} {getDayOfWeekStr(course.class_date)}</div>
        <div><Clock size={16} /> {course.start_time} - {course.end_time}</div>
        <div><Star size={16} fill="currentColor" /> NT$ {course.fee}</div>
      </div>

      <div className="detail-note">
        <strong>備註：</strong>
        {course.note || '無特別說明'}
      </div>

      <div className="detail-note">
        <strong>評價：</strong>
        {statusMeta.reviewText}
      </div>

      {canSeePaymentInfo && (
        <div className="detail-note">
          <strong>費用狀態：</strong>
          {statusMeta.paymentText}
        </div>
      )}

      {!canSeePaymentInfo && statusMeta.showPayment && (
        <div className="detail-note muted-note">
          <strong>費用狀態：</strong>
          候補者不可查看匯款資訊
        </div>
      )}

      <button type="button" className="primary-button">我要應徵</button>
    </section>
  );
}

function ProfileView({ currentUser, courses, onSwitchToTeacher, onSwitchToAdmin }) {
  const myCourses = courses.filter((course) => course.requester_id === currentUser.id);

  return (
    <section className="panel profile-panel">
      <div className="profile-header">
        <img src={currentUser.avatar} alt={currentUser.name} />
        <div>
          <h2>{currentUser.name}</h2>
          <p>{currentUser.role}</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <span>代課數</span>
          <strong>{myCourses.length}</strong>
        </div>
        <div className="stat-box">
          <span>證照</span>
          <strong>{currentUser.certificates.length}</strong>
        </div>
        <div className="stat-box">
          <span>專長</span>
          <strong>{currentUser.skills.length}</strong>
        </div>
      </div>

      <div className="tag-list">
        {currentUser.skills.map((skill) => (
          <span key={skill} className="tag">#{skill}</span>
        ))}
      </div>

      <div className="profile-bio">
        <h3>簡介</h3>
        <p>{currentUser.bio}</p>
      </div>

      <div className="profile-links">
        <button type="button" className="secondary-button" onClick={onSwitchToTeacher}>老師頁面</button>
        <button type="button" className="secondary-button" onClick={onSwitchToAdmin}>管理者頁面</button>
      </div>
    </section>
  );
}

function TeacherView({ currentUser, courses }) {
  const [showPast, setShowPast] = useState(false);

  const relatedCourses = courses.filter(
    (course) => course.requester_id === currentUser.id || course.teacher_id === currentUser.id,
  );

  const visibleCourses = relatedCourses.filter((course) => showPast || !isExpiredCourse(course));
  const published = visibleCourses.filter((course) => course.requester_id === currentUser.id);
  const applied = visibleCourses.filter((course) => course.teacher_id === currentUser.id && course.requester_id !== currentUser.id);

  return (
    <section className="panel teacher-panel">
      <div className="panel-header-row">
        <h2>老師頁面</h2>
        <label className="toggle-line">
          <input type="checkbox" checked={showPast} onChange={() => setShowPast((value) => !value)} />
          顯示已過期資訊
        </label>
      </div>

      <div className="mini-section">
        <h3>我發布</h3>
        {published.length === 0 ? (
          <div className="empty-state small">目前沒有可顯示的發布案件</div>
        ) : (
          published.map((course) => <StatusRow key={course.id} course={course} />)
        )}
      </div>

      <div className="mini-section">
        <h3>我應徵／代課</h3>
        {applied.length === 0 ? (
          <div className="empty-state small">目前沒有代課紀錄</div>
        ) : (
          applied.map((course) => <StatusRow key={course.id} course={course} />)
        )}
      </div>
    </section>
  );
}

function AdminView({ courses }) {
  const [showPast, setShowPast] = useState(false);
  const [sortKey, setSortKey] = useState('NEAR');

  const list = [...courses].filter((course) => showPast || !isExpiredCourse(course));
  const sorted = [...list].sort((a, b) => {
    const dateA = new Date(`${a.class_date}T${a.start_time || '00:00'}`);
    const dateB = new Date(`${b.class_date}T${b.start_time || '00:00'}`);

    if (sortKey === 'FAR') return dateB - dateA;
    if (sortKey === 'NAME_AZ') {
      const nameA = (a.requester?.name || '').toLowerCase();
      const nameB = (b.requester?.name || '').toLowerCase();
      return nameA.localeCompare(nameB);
    }
    if (sortKey === 'NAME_ZA') {
      const nameA = (a.requester?.name || '').toLowerCase();
      const nameB = (b.requester?.name || '').toLowerCase();
      return nameB.localeCompare(nameA);
    }
    return dateA - dateB;
  });

  // 已結案總金額：只計算已完成且已結清、且非未到課的案件
  const totalClosedAmount = courses
    .filter((course) => isPaidAndCompleted(course))
    .reduce((sum, course) => sum + Number(course.fee || 0), 0);

  return (
    <section className="panel admin-panel">
      <div className="panel-header-row">
        <h2>管理者頁面</h2>
        <label className="toggle-line">
          <input type="checkbox" checked={showPast} onChange={() => setShowPast((value) => !value)} />
          顯示已過期資訊
        </label>
      </div>

      <div className="summary-row">
        <div className="summary-box">
          <span>已結案總金額</span>
          <strong>NT$ {totalClosedAmount}</strong>
        </div>
        <div className="summary-box">
          <span>案件數</span>
          <strong>{courses.length}</strong>
        </div>
      </div>

      <div className="admin-tools">
        <label>
          <span>排序</span>
          <select value={sortKey} onChange={(event) => setSortKey(event.target.value)}>
            <option value="NEAR">時間：由近到遠</option>
            <option value="FAR">時間：由遠到近</option>
            <option value="NAME_AZ">用戶名稱：Ａ到Ｚ</option>
            <option value="NAME_ZA">用戶名稱：Ｚ到Ａ</option>
          </select>
        </label>
      </div>

      <div className="admin-list">
        {sorted.map((course) => {
          const statusMeta = getCourseStatusMeta(course);
          return (
            <div key={course.id} className="admin-row">
              <div>
                <strong>{course.course_name}</strong>
                <small>{course.class_date} {course.start_time}-{course.end_time}</small>
              </div>
              <span className={`status-badge ${statusMeta.style}`}>{statusMeta.text}</span>
              <span className="fee-number">NT$ {course.fee}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function StatusRow({ course }) {
  const statusMeta = getCourseStatusMeta(course);
  return (
    <div className="status-row">
      <div>
        <strong>{course.course_name}</strong>
        <small>{course.class_date} {course.start_time}-{course.end_time}</small>
      </div>
      <span className={`status-badge ${statusMeta.style}`}>{statusMeta.text}</span>
    </div>
  );
}

export default App;
