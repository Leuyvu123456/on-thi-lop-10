/* config.js - Application constants & configuration */
window.App = window.App || {};

window.App.Config = {
  APP_NAME: 'LOCAL AI LEARNING',
  APP_SUBTITLE: 'Ôn thi tuyển sinh lớp 10',
  VERSION: '2.0.0',
  BACKUP_SCHEMA_VERSION: 2,
  DB_NAME: 'LocalAILearningDB_v1',
  DB_VERSION: 3,

  LOCAL_KEYS: {
    THEME: 'lals_theme',
    API_KEY: 'lals_gemini_api_key',
    MODEL: 'lals_gemini_model',
    FALLBACK_MODELS: 'lals_gemini_fallback_models',
    STUDY_DAYS: 'lals_study_days',
    SIDEBAR_COLLAPSED: 'lals_sidebar_collapsed',
    RIGHT_PANEL_HIDDEN: 'lals_right_panel_hidden',
    EXAM_DATE: 'lals_exam_date',
    SETTINGS: 'lals_settings',
    LAST_BACKUP: 'lals_last_backup',
    ACTIVE_EXAM: 'lals_active_exam_state'
  },

  DEFAULT_SETTINGS: {
    studentName: 'Học sinh',
    dailyMinutes: 60,
    targetScore: 8.5,
    readingFontSize: 16,
    rememberApiKey: true,
    maxUploadMB: 20,
    backupReminderDays: 7
  },

  GEMINI_API_BASE: 'https://generativelanguage.googleapis.com/v1beta',
  REQUEST_TIMEOUT_MS: 45000,
  MAX_RETRIES: 2,

  SUBJECTS: [
    {
      id: 'toan',
      name: 'Toán học',
      shortName: 'Toán',
      color: '#465FFF',
      icon: '📐',
      grades: [6, 7, 8, 9],
      description: 'Số học, Đại số, Hình học, Thống kê & Xác suất lớp 6–9'
    },
    {
      id: 'van',
      name: 'Ngữ văn',
      shortName: 'Ngữ văn',
      color: '#8B5CF6',
      icon: '📖',
      grades: [6, 7, 8, 9],
      description: 'Đọc hiểu thể loại, Thực hành tiếng Việt, Kỹ năng viết (GDPT 2018)'
    },
    {
      id: 'english',
      name: 'Tiếng Anh',
      shortName: 'Tiếng Anh',
      color: '#10B981',
      icon: '🌐',
      grades: [6, 7, 8, 9],
      description: 'Ngữ âm, Trọng âm, Ngữ pháp cốt lõi, Từ vựng & Giao tiếp THCS'
    },
    {
      id: 'khtn',
      name: 'Khoa học tự nhiên',
      shortName: 'KHTN',
      color: '#F59E0B',
      icon: '🔬',
      grades: [6, 7, 8, 9],
      description: 'Tích hợp Vật lí, Hóa học và Sinh học lớp 6–9'
    }
  ],

  DIFFICULTY_LABELS: {
    recognize: 'Nhận biết',
    understand: 'Thông hiểu',
    apply: 'Vận dụng',
    apply_high: 'Vận dụng cao'
  },

  ERROR_CATEGORIES: [
    'Hổng kiến thức',
    'Sai công thức',
    'Sai phương pháp',
    'Sai biến đổi',
    'Sai tính toán',
    'Đọc nhầm đề',
    'Thiếu lập luận',
    'Quản lí thời gian chưa tốt'
  ]
};
