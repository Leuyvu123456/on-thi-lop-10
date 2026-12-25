import { SubjectId, SubjectMeta } from '../types/knowledge';

export const SUBJECT_LIST: SubjectId[] = ['toan', 'van', 'english', 'khtn'];

export const SUBJECTS: Record<SubjectId, SubjectMeta> = {
  toan: {
    id: 'toan',
    name: 'Toán học',
    shortName: 'Toán',
    color: '#2563EB',
    bgSoftLight: 'bg-blue-50',
    bgSoftDark: 'dark:bg-blue-500/15',
    textColorLight: 'text-blue-700',
    textColorDark: 'dark:text-blue-300',
    borderActive: 'border-blue-600 dark:border-blue-400',
    description: 'Đại số, hàm số, hệ phương trình và hình học phẳng trọng tâm vào 10.',
    examFocusNote: 'Chiếm điểm cao ở hệ phương trình, Vi-ét, giải toán bằng lập PT và tứ giác nội tiếp.',
  },
  van: {
    id: 'van',
    name: 'Ngữ văn',
    shortName: 'Ngữ văn',
    color: '#E11D48',
    bgSoftLight: 'bg-rose-50',
    bgSoftDark: 'dark:bg-rose-500/15',
    textColorLight: 'text-rose-700',
    textColorDark: 'dark:text-rose-300',
    borderActive: 'border-rose-600 dark:border-rose-400',
    description: 'Đọc hiểu văn bản ngoài SGK, nghị luận xã hội và phân tích văn học.',
    examFocusNote: 'Bám sát cấu trúc đề GDPT 2018: ngữ liệu đọc hiểu mới, viết đoạn văn và bài văn nghị luận.',
  },
  english: {
    id: 'english',
    name: 'Tiếng Anh',
    shortName: 'Tiếng Anh',
    color: '#0D9488',
    bgSoftLight: 'bg-teal-50',
    bgSoftDark: 'dark:bg-teal-500/15',
    textColorLight: 'text-teal-700',
    textColorDark: 'dark:text-teal-300',
    borderActive: 'border-teal-600 dark:border-teal-400',
    description: 'Ngữ pháp nền tảng, cấu trúc câu chuyển đổi, từ vựng và kỹ năng đọc hiểu.',
    examFocusNote: 'Trọng tâm: câu tường thuật, câu điều kiện, mệnh đề quan hệ, thì và câu bị động.',
  },
  khtn: {
    id: 'khtn',
    name: 'Khoa học tự nhiên',
    shortName: 'KHTN',
    color: '#D97706',
    bgSoftLight: 'bg-amber-50',
    bgSoftDark: 'dark:bg-amber-500/15',
    textColorLight: 'text-amber-700',
    textColorDark: 'dark:text-amber-300',
    borderActive: 'border-amber-600 dark:border-amber-400',
    description: 'Tích hợp 3 mạch nội dung Vật lý, Hóa học và Sinh học theo GDPT 2018.',
    examFocusNote: 'Tập trung định luật Ohm, quang học, hóa hữu cơ cơ bản và di truyền học tế bào.',
  },
};

export function getSubjectMeta(subject: SubjectId): SubjectMeta {
  return SUBJECTS[subject];
}
