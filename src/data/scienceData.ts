/**
 * Dữ liệu tra cứu KHTN (Hóa học, Vật lý) & Toán học chuẩn GDPT 2018.
 * Đầy đủ 118 nguyên tố hóa học (7 chu kỳ × 18 nhóm + Lanthanide 57–71 & Actinide 89–103)
 * theo danh pháp IUPAC tiếng Việt mới kèm nguyên tử khối làm tròn thông dụng.
 */

export type ElementCategory =
  | 'nonmetal'
  | 'alkali'
  | 'alkaline'
  | 'transition'
  | 'post-transition'
  | 'metalloid'
  | 'halogen'
  | 'noble'
  | 'lanthanide'
  | 'actinide';

export interface ChemicalElement {
  z: number;
  symbol: string;
  name: string;
  viName: string;
  mass: string;
  group: number; // 1..18 (0 for f-block rows)
  period: number; // 1..7 (8 = Lanthanide row, 9 = Actinide row)
  groupLabel: string;
  category: ElementCategory;
  valence: string;
  state: 'Khí' | 'Lỏng' | 'Rắn';
  highlight?: boolean;
  properties: string;
}

export const ELEMENT_CATEGORY_META: Record<
  ElementCategory,
  { label: string; bg: string; border: string; text: string }
> = {
  nonmetal: {
    label: 'Phi kim',
    bg: 'bg-emerald-50 dark:bg-emerald-950/50',
    border: 'border-emerald-300/80 dark:border-emerald-700/70',
    text: 'text-emerald-800 dark:text-emerald-300',
  },
  alkali: {
    label: 'Kim loại kiềm',
    bg: 'bg-rose-50 dark:bg-rose-950/50',
    border: 'border-rose-300/80 dark:border-rose-700/70',
    text: 'text-rose-800 dark:text-rose-300',
  },
  alkaline: {
    label: 'Kiềm thổ',
    bg: 'bg-amber-50 dark:bg-amber-950/50',
    border: 'border-amber-300/80 dark:border-amber-700/70',
    text: 'text-amber-800 dark:text-amber-300',
  },
  transition: {
    label: 'Kim loại chuyển tiếp',
    bg: 'bg-sky-50 dark:bg-sky-950/50',
    border: 'border-sky-300/80 dark:border-sky-700/70',
    text: 'text-sky-800 dark:text-sky-300',
  },
  'post-transition': {
    label: 'KL sau chuyển tiếp',
    bg: 'bg-indigo-50 dark:bg-indigo-950/50',
    border: 'border-indigo-300/80 dark:border-indigo-700/70',
    text: 'text-indigo-800 dark:text-indigo-300',
  },
  metalloid: {
    label: 'Á kim',
    bg: 'bg-teal-50 dark:bg-teal-950/50',
    border: 'border-teal-300/80 dark:border-teal-700/70',
    text: 'text-teal-800 dark:text-teal-300',
  },
  halogen: {
    label: 'Halogen',
    bg: 'bg-yellow-50 dark:bg-yellow-950/40',
    border: 'border-yellow-300/80 dark:border-yellow-700/70',
    text: 'text-yellow-800 dark:text-yellow-300',
  },
  noble: {
    label: 'Khí hiếm',
    bg: 'bg-violet-50 dark:bg-violet-950/50',
    border: 'border-violet-300/80 dark:border-violet-700/70',
    text: 'text-violet-800 dark:text-violet-300',
  },
  lanthanide: {
    label: 'Họ Lanthanide',
    bg: 'bg-fuchsia-50 dark:bg-fuchsia-950/40',
    border: 'border-fuchsia-300/80 dark:border-fuchsia-700/70',
    text: 'text-fuchsia-800 dark:text-fuchsia-300',
  },
  actinide: {
    label: 'Họ Actinide',
    bg: 'bg-orange-50 dark:bg-orange-950/40',
    border: 'border-orange-300/80 dark:border-orange-700/70',
    text: 'text-orange-800 dark:text-orange-300',
  },
};

const KEY_EXAMS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 26, 29, 30, 35, 47, 53, 56, 79, 80, 82]);

// Tuple: [z, sym, name, viName, mass, group, period, gLabel, cat, valence, state, props]
type ElTuple = [
  number,
  string,
  string,
  string,
  string,
  number,
  number,
  string,
  ElementCategory,
  string,
  'Khí' | 'Lỏng' | 'Rắn',
  string,
];

const RAW_118: ElTuple[] = [
  // Period 1
  [1, 'H', 'Hydrogen', 'Hiđrô', '1', 1, 1, 'IA', 'nonmetal', 'I', 'Khí', 'Khí nhẹ nhất, cháy tạo H₂O; có tính khử.'],
  [2, 'He', 'Helium', 'Heli', '4', 18, 1, 'VIIIA', 'noble', '0', 'Khí', 'Khí hiếm nhẹ, trơ hóa học, dùng bơm bóng thám không.'],
  // Period 2
  [3, 'Li', 'Lithium', 'Liti', '7', 1, 2, 'IA', 'alkali', 'I', 'Rắn', 'Kim loại nhẹ nhất, phản ứng nước tạo LiOH + H₂.'],
  [4, 'Be', 'Beryllium', 'Beri', '9', 2, 2, 'IIA', 'alkaline', 'II', 'Rắn', 'Kim loại nhẹ, bền, tạo hợp kim với Copper.'],
  [5, 'B', 'Boron', 'Bo', '11', 13, 2, 'IIIA', 'metalloid', 'III', 'Rắn', 'Á kim, dùng sản xuất thủy tinh chịu nhiệt borosilicate.'],
  [6, 'C', 'Carbon', 'Cacbon', '12', 14, 2, 'IVA', 'nonmetal', 'IV (II)', 'Rắn', 'Nền tảng hợp chất hữu cơ; than chì và kim cương.'],
  [7, 'N', 'Nitrogen', 'Nitơ', '14', 15, 2, 'VA', 'nonmetal', 'III (II,IV,V)', 'Khí', 'Chiếm ~78% không khí, kém hoạt động ở nhiệt độ thường.'],
  [8, 'O', 'Oxygen', 'Oxi', '16', 16, 2, 'VIA', 'nonmetal', 'II', 'Khí', 'Chiếm ~21% không khí, duy trì sự cháy và hô hấp.'],
  [9, 'F', 'Fluorine', 'Flo', '19', 17, 2, 'VIIA', 'halogen', 'I', 'Khí', 'Phi kim mạnh nhất, độ âm điện lớn nhất.'],
  [10, 'Ne', 'Neon', 'Neon', '20', 18, 2, 'VIIIA', 'noble', '0', 'Khí', 'Khí hiếm trơ, phát sáng đỏ cam trong đèn phóng điện.'],
  // Period 3
  [11, 'Na', 'Sodium', 'Natri', '23', 1, 3, 'IA', 'alkali', 'I', 'Rắn', 'Kim loại mềm, tan mạnh trong nước tạo NaOH + H₂; lửa vàng.'],
  [12, 'Mg', 'Magnesium', 'Magiê', '24', 2, 3, 'IIA', 'alkaline', 'II', 'Rắn', 'Cháy chói trắng tạo MgO; tan trong HCl, H₂SO₄ loãng.'],
  [13, 'Al', 'Aluminium', 'Nhôm', '27', 13, 3, 'IIIA', 'post-transition', 'III', 'Rắn', 'Kim loại nhẹ, lưỡng tính (tan trong HCl và NaOH).'],
  [14, 'Si', 'Silicon', 'Silic', '28', 14, 3, 'IVA', 'metalloid', 'IV', 'Rắn', 'Á kim bán dẫn, thành phần chính của cát (SiO₂) và vi mạch.'],
  [15, 'P', 'Phosphorus', 'Phôtpho', '31', 15, 3, 'VA', 'nonmetal', 'III, V', 'Rắn', 'Dạng P đỏ và P trắng; cháy tạo oxide acid P₂O₅.'],
  [16, 'S', 'Sulfur', 'Lưu huỳnh', '32', 16, 3, 'VIA', 'nonmetal', 'II (IV, VI)', 'Rắn', 'Chất rắn vàng, cháy tạo khí SO₂ mùi hắc.'],
  [17, 'Cl', 'Chlorine', 'Clo', '35.5', 17, 3, 'VIIA', 'halogen', 'I', 'Khí', 'Khí vàng lục, mùi xốc, độc; dùng khử trùng nước.'],
  [18, 'Ar', 'Argon', 'Argon', '40', 18, 3, 'VIIIA', 'noble', '0', 'Khí', 'Khí hiếm phổ biến nhất khí quyển (~0,93%).'],
  // Period 4
  [19, 'K', 'Potassium', 'Kali', '39', 1, 4, 'IA', 'alkali', 'I', 'Rắn', 'Kim loại kiềm mạnh, phản ứng mãnh liệt với nước tạo KOH + H₂.'],
  [20, 'Ca', 'Calcium', 'Canxi', '40', 2, 4, 'IIA', 'alkaline', 'II', 'Rắn', 'Thành phần đá vôi CaCO₃, xương; tan trong nước tạo Ca(OH)₂.'],
  [21, 'Sc', 'Scandium', 'Scandi', '45', 3, 4, 'IIIB', 'transition', 'III', 'Rắn', 'Kim loại chuyển tiếp nhẹ dùng trong hợp kim hàng không.'],
  [22, 'Ti', 'Titanium', 'Titan', '48', 4, 4, 'IVB', 'transition', 'IV (II,III)', 'Rắn', 'Nhẹ, siêu bền, chống ăn mòn; dùng trong y sinh, vũ trụ.'],
  [23, 'V', 'Vanadium', 'Vanađi', '51', 5, 4, 'VB', 'transition', 'II–V', 'Rắn', 'Tạo thép siêu cứng; V₂O₅ là xúc tác tổng hợp SO₃.'],
  [24, 'Cr', 'Chromium', 'Crom', '52', 6, 4, 'VIB', 'transition', 'II, III, VI', 'Rắn', 'Kim loại rất cứng, sáng bóng, dùng mạ chống gỉ và inox.'],
  [25, 'Mn', 'Manganese', 'Mangan', '55', 7, 4, 'VIIB', 'transition', 'II, IV, VII', 'Rắn', 'Có trong MnO₂ (xúc tác) và KMnO₄ (thuốc tím).'],
  [26, 'Fe', 'Iron', 'Sắt', '56', 8, 4, 'VIIIB', 'transition', 'II, III', 'Rắn', 'Dẫn điện, từ tính; muối Fe(II) lục nhạt, Fe(III) vàng nâu.'],
  [27, 'Co', 'Cobalt', 'Coban', '59', 9, 4, 'VIIIB', 'transition', 'II, III', 'Rắn', 'Có từ tính, dùng sản xuất pin lithium-ion và nam châm.'],
  [28, 'Ni', 'Nickel', 'Niken', '59', 10, 4, 'VIIIB', 'transition', 'II', 'Rắn', 'Chống ăn mòn, dùng mạ bảo vệ và xúc tác hiđrô hóa.'],
  [29, 'Cu', 'Copper', 'Đồng', '64', 11, 4, 'IB', 'transition', 'II (I)', 'Rắn', 'Màu đỏ, dẫn điện rất tốt; không tan trong HCl/H₂SO₄ loãng.'],
  [30, 'Zn', 'Zinc', 'Kẽm', '65', 12, 4, 'IIB', 'transition', 'II', 'Rắn', 'Hay dùng điều chế khí H₂ từ axit loãng; mạ chống gỉ sắt.'],
  [31, 'Ga', 'Gallium', 'Gali', '70', 13, 4, 'IIIA', 'post-transition', 'III', 'Rắn', 'Nóng chảy ở 29,8°C (gần nhiệt độ lòng bàn tay).'],
  [32, 'Ge', 'Germanium', 'Gecmani', '73', 14, 4, 'IVA', 'metalloid', 'IV (II)', 'Rắn', 'Chất bán dẫn dùng trong linh kiện điện tử và cáp quang.'],
  [33, 'As', 'Arsenic', 'Asen', '75', 15, 4, 'VA', 'metalloid', 'III, V', 'Rắn', 'Á kim độc, dùng trong bán dẫn GaAs.'],
  [34, 'Se', 'Selenium', 'Selen', '79', 16, 4, 'VIA', 'nonmetal', 'II, IV, VI', 'Rắn', 'Tính quang dẫn, nguyên tố vi lượng cần cho cơ thể.'],
  [35, 'Br', 'Bromine', 'Brom', '80', 17, 4, 'VIIA', 'halogen', 'I', 'Lỏng', 'Phi kim duy nhất ở thể lỏng (nâu đỏ), thuốc thử alkene.'],
  [36, 'Kr', 'Krypton', 'Kripton', '84', 18, 4, 'VIIIA', 'noble', '0', 'Khí', 'Khí hiếm trơ, dùng trong đèn flash và laser.'],
  // Period 5
  [37, 'Rb', 'Rubidium', 'Rubiđi', '85.5', 1, 5, 'IA', 'alkali', 'I', 'Rắn', 'Kim loại kiềm mềm, phản ứng dữ dội với nước.'],
  [38, 'Sr', 'Strontium', 'Stronti', '88', 2, 5, 'IIA', 'alkaline', 'II', 'Rắn', 'Cho ngọn lửa màu đỏ son trong pháo hoa.'],
  [39, 'Y', 'Yttrium', 'Ytri', '89', 3, 5, 'IIIB', 'transition', 'III', 'Rắn', 'Dùng trong màn hình LED và chất siêu dẫn.'],
  [40, 'Zr', 'Zirconium', 'Zirconi', '91', 4, 5, 'IVB', 'transition', 'IV', 'Rắn', 'Bền nhiệt và chống ăn mòn, dùng trong lò phản ứng.'],
  [41, 'Nb', 'Niobium', 'Niobi', '93', 5, 5, 'VB', 'transition', 'V (III)', 'Rắn', 'Dùng chế tạo nam châm siêu dẫn và thép hợp kim.'],
  [42, 'Mo', 'Molybdenum', 'Molipđen', '96', 6, 5, 'VIB', 'transition', 'VI (II–V)', 'Rắn', 'Nhiệt độ nóng chảy rất cao, tăng độ bền thép.'],
  [43, 'Tc', 'Technetium', 'Tecnexi', '98', 7, 5, 'VIIB', 'transition', 'VII (IV)', 'Rắn', 'Nguyên tố phóng xạ nhân tạo nhẹ nhất.'],
  [44, 'Ru', 'Ruthenium', 'Ruteni', '101', 8, 5, 'VIIIB', 'transition', 'III, IV, VIII', 'Rắn', 'Kim loại nhóm platinum, làm chất xúc tác bền.'],
  [45, 'Rh', 'Rhodium', 'Rođi', '103', 9, 5, 'VIIIB', 'transition', 'III', 'Rắn', 'Kim loại quý phản xạ ánh sáng mạnh, xử lý khí thải ô tô.'],
  [46, 'Pd', 'Palladium', 'Palađi', '106', 10, 5, 'VIIIB', 'transition', 'II, IV', 'Rắn', 'Hấp phụ mạnh khí H₂; chất xúc tác hữu cơ.'],
  [47, 'Ag', 'Silver', 'Bạc', '108', 11, 5, 'IB', 'transition', 'I', 'Rắn', 'Dẫn điện tốt nhất; AgNO₃ nhận biết ion Cl⁻ (AgCl trắng).'],
  [48, 'Cd', 'Cadmium', 'Cađimi', '112', 12, 5, 'IIB', 'transition', 'II', 'Rắn', 'Dùng trong pin Ni-Cd và sơn màu (độc hại).'],
  [49, 'In', 'Indium', 'Inđi', '115', 13, 5, 'IIIA', 'post-transition', 'III', 'Rắn', 'Mềm, dùng làm màng dẫn điện trong suốt (ITO) màn hình cảm ứng.'],
  [50, 'Sn', 'Tin', 'Thiếc', '119', 14, 5, 'IVA', 'post-transition', 'II, IV', 'Rắn', 'Trắng bạc, mềm; dùng mạ sắt tây và hợp kim hàn.'],
  [51, 'Sb', 'Antimony', 'Antimon', '122', 15, 5, 'VA', 'metalloid', 'III, V', 'Rắn', 'Á kim giòn, dùng trong chất chống cháy và hợp kim.'],
  [52, 'Te', 'Tellurium', 'Telu', '128', 16, 5, 'VIA', 'metalloid', 'II, IV, VI', 'Rắn', 'Dùng trong hợp kim thép và pin mặt trời CdTe.'],
  [53, 'I', 'Iodine', 'Iốt', '127', 17, 5, 'VIIA', 'halogen', 'I', 'Rắn', 'Tinh thể tím đen, thăng hoa; làm hồ tinh bột hóa xanh tím.'],
  [54, 'Xe', 'Xenon', 'Xenon', '131', 18, 5, 'VIIIA', 'noble', '0', 'Khí', 'Khí hiếm nặng, dùng trong đèn pha cường độ cao và động cơ ion.'],
  // Period 6 (except 57-71)
  [55, 'Cs', 'Caesium', 'Xesi', '133', 1, 6, 'IA', 'alkali', 'I', 'Rắn', 'Rất hoạt động, chuẩn hóa đồng hồ nguyên tử quốc tế.'],
  [56, 'Ba', 'Barium', 'Bari', '137', 2, 6, 'IIA', 'alkaline', 'II', 'Rắn', 'Ba(OH)₂ là base mạnh; nhận biết SO₄²⁻ tạo kết tủa trắng BaSO₄.'],
  [72, 'Hf', 'Hafnium', 'Hafni', '178.5', 4, 6, 'IVB', 'transition', 'IV', 'Rắn', 'Chịu nhiệt tốt, dùng làm thanh điều khiển lò phản ứng.'],
  [73, 'Ta', 'Tantalum', 'Tantan', '181', 5, 6, 'VB', 'transition', 'V', 'Rắn', 'Chống ăn mòn cực cao, dùng làm tụ điện và khớp y tế.'],
  [74, 'W', 'Tungsten', 'Vonfram', '184', 6, 6, 'VIB', 'transition', 'VI (IV)', 'Rắn', 'Kim loại có nhiệt độ nóng chảy cao nhất (~3422°C).'],
  [75, 'Re', 'Rhenium', 'Reni', '186', 7, 6, 'VIIB', 'transition', 'VII (IV)', 'Rắn', 'Hiếm, chịu nhiệt cao trong động cơ phản lực.'],
  [76, 'Os', 'Osmium', 'Osimi', '190', 8, 6, 'VIIIB', 'transition', 'IV, VIII', 'Rắn', 'Kim loại nặng nhất (khối lượng riêng ~22,59 g/cm³).'],
  [77, 'Ir', 'Iridium', 'Iriđi', '192', 9, 6, 'VIIIB', 'transition', 'III, IV', 'Rắn', 'Bền nhất trước axit, rất hiếm trong vỏ Trái Đất.'],
  [78, 'Pt', 'Platinum', 'Bạch kim', '195', 10, 6, 'VIIIB', 'transition', 'II, IV', 'Rắn', 'Kim loại quý bền hóa học, dùng làm điện cực và xúc tác.'],
  [79, 'Au', 'Gold', 'Vàng', '197', 11, 6, 'IB', 'transition', 'III (I)', 'Rắn', 'Rất dẻo, ánh kim vàng, bền vững không tan trong axit thường.'],
  [80, 'Hg', 'Mercury', 'Thủy ngân', '201', 12, 6, 'IIB', 'transition', 'II (I)', 'Lỏng', 'Kim loại duy nhất ở thể lỏng ở nhiệt độ thường; hơi rất độc.'],
  [81, 'Tl', 'Thallium', 'Tali', '204', 13, 6, 'IIIA', 'post-transition', 'I, III', 'Rắn', 'Kim loại mềm, xám xanh, có độc tính cao.'],
  [82, 'Pb', 'Lead', 'Chì', '207', 14, 6, 'IVA', 'post-transition', 'II (IV)', 'Rắn', 'Kim loại nặng, mềm; dùng làm ắc quy axit và chắn bức xạ.'],
  [83, 'Bi', 'Bismuth', 'Bitmut', '209', 15, 6, 'VA', 'post-transition', 'III, V', 'Rắn', 'Tạo tinh thể cầu vồng đẹp, dùng thay chì ít độc hơn.'],
  [84, 'Po', 'Polonium', 'Poloni', '209', 16, 6, 'VIA', 'post-transition', 'II, IV', 'Rắn', 'Nguyên tố phóng xạ do Marie Curie phát hiện.'],
  [85, 'At', 'Astatine', 'Atatin', '210', 17, 6, 'VIIA', 'halogen', 'I', 'Rắn', 'Halogen phóng xạ cực hiếm trong tự nhiên.'],
  [86, 'Rn', 'Radon', 'Radon', '222', 18, 6, 'VIIIA', 'noble', '0', 'Khí', 'Khí hiếm phóng xạ phát sinh từ sự phân rã uranium.'],
  // Period 7 (except 89-103)
  [87, 'Fr', 'Francium', 'Franxi', '223', 1, 7, 'IA', 'alkali', 'I', 'Rắn', 'Kim loại kiềm phóng xạ cực hiếm, hoạt động mạnh nhất.'],
  [88, 'Ra', 'Radium', 'Rađi', '226', 2, 7, 'IIA', 'alkaline', 'II', 'Rắn', 'Kim loại kiềm thổ phóng xạ phát quang mờ.'],
  [104, 'Rf', 'Rutherfordium', 'Rơdơfođi', '267', 4, 7, 'IVB', 'transition', 'IV', 'Rắn', 'Nguyên tố tổng hợp siêu nặng phóng xạ.'],
  [105, 'Db', 'Dubnium', 'Đupni', '268', 5, 7, 'VB', 'transition', 'V', 'Rắn', 'Nguyên tố phóng xạ nhân tạo nhóm VB.'],
  [106, 'Sg', 'Seaborgium', 'Sibogi', '269', 6, 7, 'VIB', 'transition', 'VI', 'Rắn', 'Nguyên tố tổng hợp phóng xạ chu kỳ 7.'],
  [107, 'Bh', 'Bohrium', 'Bori', '270', 7, 7, 'VIIB', 'transition', 'VII', 'Rắn', 'Nguyên tố tổng hợp đặt tên theo nhà vật lý Niels Bohr.'],
  [108, 'Hs', 'Hassium', 'Hasi', '277', 8, 7, 'VIIIB', 'transition', 'VIII', 'Rắn', 'Nguyên tố siêu nặng tổng hợp phóng xạ.'],
  [109, 'Mt', 'Meitnerium', 'Maitneri', '278', 9, 7, 'VIIIB', 'transition', 'III', 'Rắn', 'Nguyên tố phóng xạ tổng hợp nhóm VIIIB.'],
  [110, 'Ds', 'Darmstadtium', 'Đamstati', '281', 10, 7, 'VIIIB', 'transition', '—', 'Rắn', 'Nguyên tố nhân tạo chu kỳ ngắn.'],
  [111, 'Rg', 'Roentgenium', 'Rơngheni', '282', 11, 7, 'IB', 'transition', '—', 'Rắn', 'Nguyên tố siêu nặng nhóm IB (cùng cột Cu, Ag, Au).'],
  [112, 'Cn', 'Copernicium', 'Copernixi', '285', 12, 7, 'IIB', 'transition', 'II', 'Lỏng', 'Nguyên tố siêu nặng rất dễ bay hơi.'],
  [113, 'Nh', 'Nihonium', 'Nihoni', '286', 13, 7, 'IIIA', 'post-transition', 'I, III', 'Rắn', 'Nguyên tố đầu tiên được phát hiện tại châu Á (Nhật Bản).'],
  [114, 'Fl', 'Flerovium', 'Flerovi', '289', 14, 7, 'IVA', 'post-transition', 'II', 'Rắn', 'Nguyên tố siêu nặng thuộc nhóm Carbon.'],
  [115, 'Mc', 'Moscovium', 'Moscovi', '290', 15, 7, 'VA', 'post-transition', 'I, III', 'Rắn', 'Nguyên tố tổng hợp nhân tạo nhóm VA.'],
  [116, 'Lv', 'Livermorium', 'Livermori', '293', 16, 7, 'VIA', 'post-transition', 'II', 'Rắn', 'Nguyên tố tổng hợp nhân tạo nhóm VIA.'],
  [117, 'Ts', 'Tennessine', 'Tenesin', '294', 17, 7, 'VIIA', 'halogen', 'I', 'Rắn', 'Nguyên tố siêu nặng thuộc cột Halogen.'],
  [118, 'Og', 'Oganesson', 'Oganeson', '294', 18, 7, 'VIIIA', 'noble', '0', 'Rắn', 'Nguyên tố nặng nhất hiện biết trong bảng tuần hoàn.'],
  // Lanthanides (57-71) -> period=8, group=1..15 (mapped below cols 4..18)
  [57, 'La', 'Lanthanum', 'Lantan', '139', 1, 8, 'IIIB', 'lanthanide', 'III', 'Rắn', 'Mở đầu họ Lanthanide, dùng trong thủy tinh quang học.'],
  [58, 'Ce', 'Cerium', 'Xeri', '140', 2, 8, 'IIIB', 'lanthanide', 'III, IV', 'Rắn', 'Đất hiếm phổ biến nhất, dùng trong đá lửa bật lửa.'],
  [59, 'Pr', 'Praseodymium', 'Praseođim', '141', 3, 8, 'IIIB', 'lanthanide', 'III', 'Rắn', 'Dùng nhuộm thủy tinh bảo hộ xanh lá.'],
  [60, 'Nd', 'Neodymium', 'Neođim', '144', 4, 8, 'IIIB', 'lanthanide', 'III', 'Rắn', 'Chế tạo nam châm siêu mạnh NdFeB.'],
  [61, 'Pm', 'Promethium', 'Prometi', '145', 5, 8, 'IIIB', 'lanthanide', 'III', 'Rắn', 'Nguyên tố đất hiếm duy nhất phóng xạ tự nhiên.'],
  [62, 'Sm', 'Samarium', 'Samari', '150', 6, 8, 'IIIB', 'lanthanide', 'III (II)', 'Rắn', 'Dùng làm nam châm chịu nhiệt cao.'],
  [63, 'Eu', 'Europium', 'Europi', '152', 7, 8, 'IIIB', 'lanthanide', 'III (II)', 'Rắn', 'Phát quang đỏ trong màn hình TV và bảo mật tiền tệ.'],
  [64, 'Gd', 'Gadolinium', 'Gađolini', '157', 8, 8, 'IIIB', 'lanthanide', 'III', 'Rắn', 'Dùng làm chất tương phản chụp cộng hưởng từ MRI.'],
  [65, 'Tb', 'Terbium', 'Tebi', '159', 9, 8, 'IIIB', 'lanthanide', 'III', 'Rắn', 'Phát quang xanh lục trong đèn huỳnh quang.'],
  [66, 'Dy', 'Dysprosium', 'Đisprosi', '162.5', 10, 8, 'IIIB', 'lanthanide', 'III', 'Rắn', 'Tăng khả năng chịu nhiệt cho nam châm xe điện.'],
  [67, 'Ho', 'Holmium', 'Honmi', '165', 11, 8, 'IIIB', 'lanthanide', 'III', 'Rắn', 'Có mô-men từ tính mạnh nhất trong các nguyên tố.'],
  [68, 'Er', 'Erbium', 'Eribi', '167', 12, 8, 'IIIB', 'lanthanide', 'III', 'Rắn', 'Khuếch đại tín hiệu trong cáp quang đường dài.'],
  [69, 'Tm', 'Thulium', 'Tuli', '169', 13, 8, 'IIIB', 'lanthanide', 'III', 'Rắn', 'Dùng trong nguồn tia X di động và laser y tế.'],
  [70, 'Yb', 'Ytterbium', 'Ytecbi', '173', 14, 8, 'IIIB', 'lanthanide', 'III (II)', 'Rắn', 'Dùng trong laser sợi quang và đồng hồ quang học.'],
  [71, 'Lu', 'Lutetium', 'Lutexi', '175', 15, 8, 'IIIB', 'lanthanide', 'III', 'Rắn', 'Nguyên tố cuối cùng và cứng nhất họ Lanthanide.'],
  // Actinides (89-103) -> period=9, group=1..15 (mapped below cols 4..18)
  [89, 'Ac', 'Actinium', 'Actini', '227', 1, 9, 'IIIB', 'actinide', 'III', 'Rắn', 'Mở đầu họ Actinide, nguyên tố phóng xạ mạnh.'],
  [90, 'Th', 'Thorium', 'Tori', '232', 2, 9, 'IIIB', 'actinide', 'IV', 'Rắn', 'Nguyên tố phóng xạ tiềm năng cho nhiên liệu hạt nhân.'],
  [91, 'Pa', 'Protactinium', 'Protactini', '231', 3, 9, 'IIIB', 'actinide', 'V (IV)', 'Rắn', 'Kim loại phóng xạ hiếm trong quặng urani.'],
  [92, 'U', 'Uranium', 'Urani', '238', 4, 9, 'IIIB', 'actinide', 'VI (IV)', 'Rắn', 'Nhiên liệu chính cho các nhà máy điện hạt nhân (U-235).'],
  [93, 'Np', 'Neptunium', 'Neptuni', '237', 5, 9, 'IIIB', 'actinide', 'V (III–VI)', 'Rắn', 'Nguyên tố siêu urani đầu tiên được tạo ra.'],
  [94, 'Pu', 'Plutonium', 'Plutoni', '244', 6, 9, 'IIIB', 'actinide', 'IV (III–VI)', 'Rắn', 'Nhiên liệu hạt nhân và pin nhiệt điện tàu vũ trụ.'],
  [95, 'Am', 'Americium', 'Amerixi', '243', 7, 9, 'IIIB', 'actinide', 'III', 'Rắn', 'Dùng lượng siêu nhỏ trong đầu báo khói ion hóa.'],
  [96, 'Cm', 'Curium', 'Curi', '247', 8, 9, 'IIIB', 'actinide', 'III', 'Rắn', 'Đặt tên tưởng nhớ vợ chồng nhà bác học Curie.'],
  [97, 'Bk', 'Berkelium', 'Beckeli', '247', 9, 9, 'IIIB', 'actinide', 'III, IV', 'Rắn', 'Nguyên tố phóng xạ nhân tạo nhóm Actinide.'],
  [98, 'Cf', 'Californium', 'Califoni', '251', 10, 9, 'IIIB', 'actinide', 'III', 'Rắn', 'Nguồn phát neutron mạnh phục vụ công nghiệp & y tế.'],
  [99, 'Es', 'Einsteinium', 'Anhstanhni', '252', 11, 9, 'IIIB', 'actinide', 'III', 'Rắn', 'Đặt tên theo nhà bác học Albert Einstein.'],
  [100, 'Fm', 'Fermium', 'Fecmi', '257', 12, 9, 'IIIB', 'actinide', 'III', 'Rắn', 'Nguyên tố phóng xạ tổng hợp nặng.'],
  [101, 'Md', 'Mendelevium', 'Menđelêvi', '258', 13, 9, 'IIIB', 'actinide', 'III (II)', 'Rắn', 'Đặt tên theo Dmitri Mendeleev (cha đẻ bảng tuần hoàn).'],
  [102, 'No', 'Nobelium', 'Nobeli', '259', 14, 9, 'IIIB', 'actinide', 'II (III)', 'Rắn', 'Đặt tên theo nhà hóa học Alfred Nobel.'],
  [103, 'Lr', 'Lawrencium', 'Lorenxi', '266', 15, 9, 'IIIB', 'actinide', 'III', 'Rắn', 'Nguyên tố cuối cùng của họ Actinide.'],
];

export const PERIODIC_ELEMENTS: ChemicalElement[] = RAW_118.map(
  ([z, symbol, name, viName, mass, group, period, groupLabel, category, valence, state, properties]) => ({
    z,
    symbol,
    name,
    viName,
    mass,
    group,
    period,
    groupLabel,
    category,
    valence,
    state,
    highlight: KEY_EXAMS.has(z),
    properties,
  })
);

export interface ValenceEntry {
  kind: 'Kim loại' | 'Phi kim' | 'Gốc axit';
  symbol: string;
  name: string;
  valence: string;
  mass: string;
  example: string;
}

export const VALENCE_TABLE: ValenceEntry[] = [
  // Kim loại
  { kind: 'Kim loại', symbol: 'K, Na, Ag', name: 'Potassium, Sodium, Silver', valence: 'I', mass: '39 · 23 · 108', example: 'KCl, NaOH, AgNO₃' },
  { kind: 'Kim loại', symbol: 'Ba, Ca, Mg, Zn', name: 'Barium, Calcium, Magnesium, Zinc', valence: 'II', mass: '137 · 40 · 24 · 65', example: 'BaSO₄, CaCO₃, MgO, ZnCl₂' },
  { kind: 'Kim loại', symbol: 'Al', name: 'Aluminium', valence: 'III', mass: '27', example: 'Al₂O₃, Al(OH)₃' },
  { kind: 'Kim loại', symbol: 'Fe', name: 'Iron', valence: 'II, III', mass: '56', example: 'FeCl₂ (II), Fe₂O₃ / FeCl₃ (III)' },
  { kind: 'Kim loại', symbol: 'Cu, Hg', name: 'Copper, Mercury', valence: 'II (I)', mass: '64 · 201', example: 'CuO, CuSO₄, HgCl₂' },
  { kind: 'Kim loại', symbol: 'Pb, Sn', name: 'Lead, Tin', valence: 'II (IV)', mass: '207 · 119', example: 'PbSO₄, SnO₂' },
  // Phi kim
  { kind: 'Phi kim', symbol: 'H, F, Cl, Br, I', name: 'Hydrogen & Halogen', valence: 'I', mass: '1 · 19 · 35.5 · 80 · 127', example: 'HCl, NaBr, KI' },
  { kind: 'Phi kim', symbol: 'O', name: 'Oxygen', valence: 'II', mass: '16', example: 'H₂O, CO₂, MgO' },
  { kind: 'Phi kim', symbol: 'S', name: 'Sulfur', valence: 'II, IV, VI', mass: '32', example: 'H₂S (II), SO₂ (IV), SO₃ (VI)' },
  { kind: 'Phi kim', symbol: 'C, Si', name: 'Carbon, Silicon', valence: 'IV (II)', mass: '12 · 28', example: 'CO (II), CO₂, CH₄, SiO₂ (IV)' },
  { kind: 'Phi kim', symbol: 'N', name: 'Nitrogen', valence: 'III (II,IV,V)', mass: '14', example: 'NH₃ (III), NO₂ (IV), N₂O₅ (V)' },
  { kind: 'Phi kim', symbol: 'P', name: 'Phosphorus', valence: 'III, V', mass: '31', example: 'P₂O₃ (III), P₂O₅ (V)' },
  // Gốc axit & Hydroxide
  { kind: 'Gốc axit', symbol: '-OH', name: 'Hydroxide', valence: 'I', mass: '17', example: 'NaOH, Ca(OH)₂' },
  { kind: 'Gốc axit', symbol: '-Cl', name: 'Chloride (Hydrochloric acid)', valence: 'I', mass: '35.5', example: 'HCl, NaCl, FeCl₃' },
  { kind: 'Gốc axit', symbol: '-NO₃', name: 'Nitrate (Nitric acid)', valence: 'I', mass: '62', example: 'HNO₃, AgNO₃' },
  { kind: 'Gốc axit', symbol: '-HCO₃', name: 'Hydrogencarbonate', valence: 'I', mass: '61', example: 'NaHCO₃, Ca(HCO₃)₂' },
  { kind: 'Gốc axit', symbol: '-HSO₄', name: 'Hydrogensulfate', valence: 'I', mass: '97', example: 'NaHSO₄, KHSO₄' },
  { kind: 'Gốc axit', symbol: '=SO₄', name: 'Sulfate (Sulfuric acid)', valence: 'II', mass: '96', example: 'H₂SO₄, BaSO₄, CuSO₄' },
  { kind: 'Gốc axit', symbol: '=CO₃', name: 'Carbonate (Carbonic acid)', valence: 'II', mass: '60', example: 'H₂CO₃, CaCO₃, Na₂CO₃' },
  { kind: 'Gốc axit', symbol: '=SO₃', name: 'Sulfite (Sulfurous acid)', valence: 'II', mass: '80', example: 'H₂SO₃, BaSO₃, Na₂SO₃' },
  { kind: 'Gốc axit', symbol: '=S', name: 'Sulfide', valence: 'II', mass: '32', example: 'H₂S, FeS, CuS' },
  { kind: 'Gốc axit', symbol: '≡PO₄', name: 'Phosphate (Phosphoric acid)', valence: 'III', mass: '95', example: 'H₃PO₄, Ag₃PO₄' },
];

export type SolubilityCode = 'T' | 'K' | 'I' | '-';

export interface SolubilityCell {
  code: SolubilityCode;
  formula: string;
  iupacName: string;
  color?: string;
  swatchHex?: string;
  note?: string;
}

export const SOLUBILITY_ANIONS = ['OH⁻', 'Cl⁻', 'NO₃⁻', 'SO₄²⁻', 'CO₃²⁻', 'SO₃²⁻', 'S²⁻', 'PO₄³⁻'] as const;

export const SOLUBILITY_CATIONS = [
  'H⁺',
  'K⁺',
  'Na⁺',
  'NH₄⁺',
  'Ba²⁺',
  'Ca²⁺',
  'Mg²⁺',
  'Al³⁺',
  'Zn²⁺',
  'Fe²⁺',
  'Fe³⁺',
  'Cu²⁺',
  'Ag⁺',
] as const;

export const SOLUBILITY_MATRIX: Record<
  (typeof SOLUBILITY_CATIONS)[number],
  Record<(typeof SOLUBILITY_ANIONS)[number], SolubilityCell>
> = {
  'H⁺': {
    'OH⁻': { code: 'T', formula: 'H₂O', iupacName: 'Water (Nước)', note: 'Chất lỏng trung tính, điện li rất yếu' },
    'Cl⁻': { code: 'T', formula: 'HCl', iupacName: 'Hydrochloric acid', note: 'Axit mạnh, dung dịch không màu' },
    'NO₃⁻': { code: 'T', formula: 'HNO₃', iupacName: 'Nitric acid', note: 'Axit mạnh có tính oxi hóa mạnh' },
    'SO₄²⁻': { code: 'T', formula: 'H₂SO₄', iupacName: 'Sulfuric acid', note: 'Axit mạnh, hút ẩm mạnh' },
    'CO₃²⁻': { code: 'T', formula: 'H₂CO₃', iupacName: 'Carbonic acid', note: 'Không bền → CO₂↑ + H₂O' },
    'SO₃²⁻': { code: 'T', formula: 'H₂SO₃', iupacName: 'Sulfurous acid', note: 'Không bền → SO₂↑ + H₂O' },
    'S²⁻': { code: 'T', formula: 'H₂S', iupacName: 'Hydrosulfuric acid', note: 'Khí độc mùi trứng thối' },
    'PO₄³⁻': { code: 'T', formula: 'H₃PO₄', iupacName: 'Phosphoric acid', note: 'Axit trung bình, tan tốt' },
  },
  'K⁺': {
    'OH⁻': { code: 'T', formula: 'KOH', iupacName: 'Potassium hydroxide', note: 'Base mạnh, kiềm ăn da' },
    'Cl⁻': { code: 'T', formula: 'KCl', iupacName: 'Potassium chloride' },
    'NO₃⁻': { code: 'T', formula: 'KNO₃', iupacName: 'Potassium nitrate' },
    'SO₄²⁻': { code: 'T', formula: 'K₂SO₄', iupacName: 'Potassium sulfate' },
    'CO₃²⁻': { code: 'T', formula: 'K₂CO₃', iupacName: 'Potassium carbonate' },
    'SO₃²⁻': { code: 'T', formula: 'K₂SO₃', iupacName: 'Potassium sulfite' },
    'S²⁻': { code: 'T', formula: 'K₂S', iupacName: 'Potassium sulfide' },
    'PO₄³⁻': { code: 'T', formula: 'K₃PO₄', iupacName: 'Potassium phosphate' },
  },
  'Na⁺': {
    'OH⁻': { code: 'T', formula: 'NaOH', iupacName: 'Sodium hydroxide', note: 'Base mạnh (xút ăn da)' },
    'Cl⁻': { code: 'T', formula: 'NaCl', iupacName: 'Sodium chloride', note: 'Muối ăn' },
    'NO₃⁻': { code: 'T', formula: 'NaNO₃', iupacName: 'Sodium nitrate' },
    'SO₄²⁻': { code: 'T', formula: 'Na₂SO₄', iupacName: 'Sodium sulfate' },
    'CO₃²⁻': { code: 'T', formula: 'Na₂CO₃', iupacName: 'Sodium carbonate', note: 'Soda' },
    'SO₃²⁻': { code: 'T', formula: 'Na₂SO₃', iupacName: 'Sodium sulfite' },
    'S²⁻': { code: 'T', formula: 'Na₂S', iupacName: 'Sodium sulfide' },
    'PO₄³⁻': { code: 'T', formula: 'Na₃PO₄', iupacName: 'Sodium phosphate' },
  },
  'NH₄⁺': {
    'OH⁻': { code: 'T', formula: 'NH₃·H₂O', iupacName: 'Ammonium hydroxide', note: 'Base yếu, mùi khai đặc trưng' },
    'Cl⁻': { code: 'T', formula: 'NH₄Cl', iupacName: 'Ammonium chloride' },
    'NO₃⁻': { code: 'T', formula: 'NH₄NO₃', iupacName: 'Ammonium nitrate' },
    'SO₄²⁻': { code: 'T', formula: '(NH₄)₂SO₄', iupacName: 'Ammonium sulfate' },
    'CO₃²⁻': { code: 'T', formula: '(NH₄)₂CO₃', iupacName: 'Ammonium carbonate' },
    'SO₃²⁻': { code: 'T', formula: '(NH₄)₂SO₃', iupacName: 'Ammonium sulfite' },
    'S²⁻': { code: 'T', formula: '(NH₄)₂S', iupacName: 'Ammonium sulfide' },
    'PO₄³⁻': { code: 'T', formula: '(NH₄)₃PO₄', iupacName: 'Ammonium phosphate' },
  },
  'Ba²⁺': {
    'OH⁻': { code: 'T', formula: 'Ba(OH)₂', iupacName: 'Barium hydroxide', note: 'Base mạnh, tan tốt' },
    'Cl⁻': { code: 'T', formula: 'BaCl₂', iupacName: 'Barium chloride', note: 'Thuốc thử nhận biết SO₄²⁻' },
    'NO₃⁻': { code: 'T', formula: 'Ba(NO₃)₂', iupacName: 'Barium nitrate' },
    'SO₄²⁻': { code: 'K', formula: 'BaSO₄', iupacName: 'Barium sulfate', color: 'Trắng', swatchHex: '#F1F5F9', note: 'Không tan trong axit mạnh' },
    'CO₃²⁻': { code: 'K', formula: 'BaCO₃', iupacName: 'Barium carbonate', color: 'Trắng', swatchHex: '#F1F5F9', note: 'Tan trong axit, sủi bọt CO₂' },
    'SO₃²⁻': { code: 'K', formula: 'BaSO₃', iupacName: 'Barium sulfite', color: 'Trắng', swatchHex: '#F8FAFC', note: 'Tan trong axit, sinh SO₂' },
    'S²⁻': { code: 'T', formula: 'BaS', iupacName: 'Barium sulfide' },
    'PO₄³⁻': { code: 'K', formula: 'Ba₃(PO₄)₂', iupacName: 'Barium phosphate', color: 'Trắng', swatchHex: '#F1F5F9' },
  },
  'Ca²⁺': {
    'OH⁻': { code: 'I', formula: 'Ca(OH)₂', iupacName: 'Calcium hydroxide', note: 'Nước vôi trong (ít tan)' },
    'Cl⁻': { code: 'T', formula: 'CaCl₂', iupacName: 'Calcium chloride' },
    'NO₃⁻': { code: 'T', formula: 'Ca(NO₃)₂', iupacName: 'Calcium nitrate' },
    'SO₄²⁻': { code: 'I', formula: 'CaSO₄', iupacName: 'Calcium sulfate', color: 'Trắng', swatchHex: '#F8FAFC', note: 'Thạch cao, ít tan' },
    'CO₃²⁻': { code: 'K', formula: 'CaCO₃', iupacName: 'Calcium carbonate', color: 'Trắng', swatchHex: '#F1F5F9', note: 'Đá vôi, tan trong axit' },
    'SO₃²⁻': { code: 'K', formula: 'CaSO₃', iupacName: 'Calcium sulfite', color: 'Trắng', swatchHex: '#F1F5F9' },
    'S²⁻': { code: '-', formula: 'CaS', iupacName: 'Calcium sulfide', note: 'Bị thủy phân trong nước' },
    'PO₄³⁻': { code: 'K', formula: 'Ca₃(PO₄)₂', iupacName: 'Calcium phosphate', color: 'Trắng', swatchHex: '#F1F5F9' },
  },
  'Mg²⁺': {
    'OH⁻': { code: 'K', formula: 'Mg(OH)₂', iupacName: 'Magnesium hydroxide', color: 'Trắng', swatchHex: '#F8FAFC', note: 'Kết tủa trắng' },
    'Cl⁻': { code: 'T', formula: 'MgCl₂', iupacName: 'Magnesium chloride' },
    'NO₃⁻': { code: 'T', formula: 'Mg(NO₃)₂', iupacName: 'Magnesium nitrate' },
    'SO₄²⁻': { code: 'T', formula: 'MgSO₄', iupacName: 'Magnesium sulfate' },
    'CO₃²⁻': { code: 'K', formula: 'MgCO₃', iupacName: 'Magnesium carbonate', color: 'Trắng', swatchHex: '#F1F5F9' },
    'SO₃²⁻': { code: 'K', formula: 'MgSO₃', iupacName: 'Magnesium sulfite', color: 'Trắng', swatchHex: '#F1F5F9' },
    'S²⁻': { code: '-', formula: 'MgS', iupacName: 'Magnesium sulfide', note: 'Bị thủy phân hoàn toàn' },
    'PO₄³⁻': { code: 'K', formula: 'Mg₃(PO₄)₂', iupacName: 'Magnesium phosphate', color: 'Trắng', swatchHex: '#F1F5F9' },
  },
  'Al³⁺': {
    'OH⁻': { code: 'K', formula: 'Al(OH)₃', iupacName: 'Aluminium hydroxide', color: 'Trắng keo', swatchHex: '#E2E8F0', note: 'Lưỡng tính, tan trong NaOH dư' },
    'Cl⁻': { code: 'T', formula: 'AlCl₃', iupacName: 'Aluminium chloride' },
    'NO₃⁻': { code: 'T', formula: 'Al(NO₃)₃', iupacName: 'Aluminium nitrate' },
    'SO₄²⁻': { code: 'T', formula: 'Al₂(SO₄)₃', iupacName: 'Aluminium sulfate' },
    'CO₃²⁻': { code: '-', formula: 'Al₂(CO₃)₃', iupacName: 'Aluminium carbonate', note: 'Không tồn tại trong nước' },
    'SO₃²⁻': { code: '-', formula: 'Al₂(SO₃)₃', iupacName: 'Aluminium sulfite', note: 'Không tồn tại trong nước' },
    'S²⁻': { code: '-', formula: 'Al₂S₃', iupacName: 'Aluminium sulfide', note: 'Bị thủy phân hoàn toàn' },
    'PO₄³⁻': { code: 'K', formula: 'AlPO₄', iupacName: 'Aluminium phosphate', color: 'Trắng', swatchHex: '#F1F5F9' },
  },
  'Zn²⁺': {
    'OH⁻': { code: 'K', formula: 'Zn(OH)₂', iupacName: 'Zinc hydroxide', color: 'Trắng keo', swatchHex: '#E2E8F0', note: 'Lưỡng tính, tan trong NaOH dư' },
    'Cl⁻': { code: 'T', formula: 'ZnCl₂', iupacName: 'Zinc chloride' },
    'NO₃⁻': { code: 'T', formula: 'Zn(NO₃)₂', iupacName: 'Zinc nitrate' },
    'SO₄²⁻': { code: 'T', formula: 'ZnSO₄', iupacName: 'Zinc sulfate' },
    'CO₃²⁻': { code: 'K', formula: 'ZnCO₃', iupacName: 'Zinc carbonate', color: 'Trắng', swatchHex: '#F1F5F9' },
    'SO₃²⁻': { code: 'K', formula: 'ZnSO₃', iupacName: 'Zinc sulfite', color: 'Trắng', swatchHex: '#F1F5F9' },
    'S²⁻': { code: 'K', formula: 'ZnS', iupacName: 'Zinc sulfide', color: 'Trắng', swatchHex: '#F1F5F9' },
    'PO₄³⁻': { code: 'K', formula: 'Zn₃(PO₄)₂', iupacName: 'Zinc phosphate', color: 'Trắng', swatchHex: '#F1F5F9' },
  },
  'Fe²⁺': {
    'OH⁻': { code: 'K', formula: 'Fe(OH)₂', iupacName: 'Iron(II) hydroxide', color: 'Trắng xanh', swatchHex: '#86EFAC', note: 'Ngoài không khí hóa nâu đỏ' },
    'Cl⁻': { code: 'T', formula: 'FeCl₂', iupacName: 'Iron(II) chloride', note: 'Dung dịch xanh lục nhạt' },
    'NO₃⁻': { code: 'T', formula: 'Fe(NO₃)₂', iupacName: 'Iron(II) nitrate' },
    'SO₄²⁻': { code: 'T', formula: 'FeSO₄', iupacName: 'Iron(II) sulfate', note: 'Dung dịch xanh lục nhạt' },
    'CO₃²⁻': { code: 'K', formula: 'FeCO₃', iupacName: 'Iron(II) carbonate', color: 'Trắng xám', swatchHex: '#CBD5E1' },
    'SO₃²⁻': { code: 'K', formula: 'FeSO₃', iupacName: 'Iron(II) sulfite', color: 'Trắng xanh', swatchHex: '#BBF7D0' },
    'S²⁻': { code: 'K', formula: 'FeS', iupacName: 'Iron(II) sulfide', color: 'Đen', swatchHex: '#1E293B', note: 'Tan trong HCl sinh H₂S' },
    'PO₄³⁻': { code: 'K', formula: 'Fe₃(PO₄)₂', iupacName: 'Iron(II) phosphate', color: 'Trắng xanh', swatchHex: '#BBF7D0' },
  },
  'Fe³⁺': {
    'OH⁻': { code: 'K', formula: 'Fe(OH)₃', iupacName: 'Iron(III) hydroxide', color: 'Nâu đỏ', swatchHex: '#B45309', note: 'Nhiệt phân tạo Fe₂O₃ đỏ nâu' },
    'Cl⁻': { code: 'T', formula: 'FeCl₃', iupacName: 'Iron(III) chloride', note: 'Dung dịch vàng nâu' },
    'NO₃⁻': { code: 'T', formula: 'Fe(NO₃)₃', iupacName: 'Iron(III) nitrate' },
    'SO₄²⁻': { code: 'T', formula: 'Fe₂(SO₄)₃', iupacName: 'Iron(III) sulfate' },
    'CO₃²⁻': { code: '-', formula: 'Fe₂(CO₃)₃', iupacName: 'Iron(III) carbonate', note: 'Không tồn tại trong nước' },
    'SO₃²⁻': { code: '-', formula: 'Fe₂(SO₃)₃', iupacName: 'Iron(III) sulfite', note: 'Không tồn tại trong nước' },
    'S²⁻': { code: '-', formula: 'Fe₂S₃', iupacName: 'Iron(III) sulfide', note: 'Không bền' },
    'PO₄³⁻': { code: 'K', formula: 'FePO₄', iupacName: 'Iron(III) phosphate', color: 'Vàng nhạt', swatchHex: '#FEF08A' },
  },
  'Cu²⁺': {
    'OH⁻': { code: 'K', formula: 'Cu(OH)₂', iupacName: 'Copper(II) hydroxide', color: 'Xanh lam', swatchHex: '#3B82F6', note: 'Nhiệt phân → CuO (đen) + H₂O' },
    'Cl⁻': { code: 'T', formula: 'CuCl₂', iupacName: 'Copper(II) chloride', note: 'Dung dịch xanh lam' },
    'NO₃⁻': { code: 'T', formula: 'Cu(NO₃)₂', iupacName: 'Copper(II) nitrate', note: 'Dung dịch xanh lam' },
    'SO₄²⁻': { code: 'T', formula: 'CuSO₄', iupacName: 'Copper(II) sulfate', note: 'Dung dịch xanh lam đặc trưng' },
    'CO₃²⁻': { code: '-', formula: 'CuCO₃', iupacName: 'Copper(II) carbonate', note: 'Không bền trong nước' },
    'SO₃²⁻': { code: 'K', formula: 'CuSO₃', iupacName: 'Copper(II) sulfite', color: 'Xanh lục', swatchHex: '#10B981' },
    'S²⁻': { code: 'K', formula: 'CuS', iupacName: 'Copper(II) sulfide', color: 'Đen', swatchHex: '#0F172A', note: 'Không tan trong HCl loãng' },
    'PO₄³⁻': { code: 'K', formula: 'Cu₃(PO₄)₂', iupacName: 'Copper(II) phosphate', color: 'Xanh lam', swatchHex: '#60A5FA' },
  },
  'Ag⁺': {
    'OH⁻': { code: '-', formula: 'AgOH', iupacName: 'Silver hydroxide', note: 'Phân hủy ngay → Ag₂O (đen)' },
    'Cl⁻': { code: 'K', formula: 'AgCl', iupacName: 'Silver chloride', color: 'Trắng', swatchHex: '#E2E8F0', note: 'Không tan trong HNO₃' },
    'NO₃⁻': { code: 'T', formula: 'AgNO₃', iupacName: 'Silver nitrate', note: 'Thuốc thử nhận biết ion Cl⁻' },
    'SO₄²⁻': { code: 'I', formula: 'Ag₂SO₄', iupacName: 'Silver sulfate', color: 'Trắng', swatchHex: '#F8FAFC', note: 'Ít tan' },
    'CO₃²⁻': { code: 'K', formula: 'Ag₂CO₃', iupacName: 'Silver carbonate', color: 'Vàng nhạt', swatchHex: '#FEF08A' },
    'SO₃²⁻': { code: 'K', formula: 'Ag₂SO₃', iupacName: 'Silver sulfite', color: 'Trắng', swatchHex: '#F1F5F9' },
    'S²⁻': { code: 'K', formula: 'Ag₂S', iupacName: 'Silver sulfide', color: 'Đen', swatchHex: '#1E293B' },
    'PO₄³⁻': { code: 'K', formula: 'Ag₃PO₄', iupacName: 'Silver phosphate', color: 'Vàng', swatchHex: '#FACC15' },
  },
};

export const CHEMISTRY_FORMULAS = [
  { name: 'Số mol (khối lượng)', formula: 'n = m / M', note: 'm: khối lượng (g) · M: khối lượng mol (g/mol)' },
  { name: 'Số mol chất khí (đkc)', formula: 'n = V / 24,79', note: 'ĐKC GDPT 2018: 25°C, 1 bar (V tính bằng lít)' },
  { name: 'Nồng độ mol', formula: 'Cₘ = n / V', note: 'V: thể tích dung dịch (lít) · đơn vị: mol/L (M)' },
  { name: 'Nồng độ phần trăm', formula: 'C% = (m_ct / m_dd) × 100%', note: 'm_dd = m_chất tan + m_dung môi (g)' },
  { name: 'Liên hệ C% và Cₘ', formula: 'Cₘ = (10 · D · C%) / M', note: 'D: khối lượng riêng dung dịch (g/mL)' },
  { name: 'Tỉ khối chất khí', formula: 'd_(A/B) = M_A / M_B', note: 'So với không khí: d_(A/kk) = M_A / 29' },
  { name: 'Hiệu suất phản ứng', formula: 'H% = (m_tt / m_lt) × 100%', note: 'Hoặc (n_tt / n_lt) × 100% (chất tham gia tính ngược lại)' },
  { name: 'Bảo toàn khối lượng', formula: '∑m_trước = ∑m_sau', note: 'Tổng khối lượng chất phản ứng = tổng sản phẩm' },
] as const;

export interface ReactivityItem {
  symbol: string;
  name: string;
  zone: 'water' | 'acid' | 'after-h';
  mnemonic: string;
}

export const REACTIVITY_SERIES: ReactivityItem[] = [
  { symbol: 'K', name: 'Potassium', zone: 'water', mnemonic: 'Khi' },
  { symbol: 'Na', name: 'Sodium', zone: 'water', mnemonic: 'Nào' },
  { symbol: 'Ca', name: 'Calcium', zone: 'water', mnemonic: 'Cần' },
  { symbol: 'Mg', name: 'Magnesium', zone: 'acid', mnemonic: 'May' },
  { symbol: 'Al', name: 'Aluminium', zone: 'acid', mnemonic: 'Áo' },
  { symbol: 'Zn', name: 'Zinc', zone: 'acid', mnemonic: 'Giáp' },
  { symbol: 'Fe', name: 'Iron', zone: 'acid', mnemonic: 'Sắt' },
  { symbol: 'Ni', name: 'Nickel', zone: 'acid', mnemonic: 'Nhớ' },
  { symbol: 'Sn', name: 'Tin', zone: 'acid', mnemonic: 'Sang' },
  { symbol: 'Pb', name: 'Lead', zone: 'acid', mnemonic: 'Phố' },
  { symbol: '(H)', name: 'Hydrogen', zone: 'after-h', mnemonic: 'Hỏi' },
  { symbol: 'Cu', name: 'Copper', zone: 'after-h', mnemonic: 'Cửa' },
  { symbol: 'Hg', name: 'Mercury', zone: 'after-h', mnemonic: 'Hàng' },
  { symbol: 'Ag', name: 'Silver', zone: 'after-h', mnemonic: 'Á' },
  { symbol: 'Pt', name: 'Platinum', zone: 'after-h', mnemonic: 'Phi' },
  { symbol: 'Au', name: 'Gold', zone: 'after-h', mnemonic: 'Âu' },
];

export const KEY_PRECIPITATES = [
  { formula: 'BaSO₄', color: 'Trắng', hex: '#F1F5F9', note: 'Không tan trong axit mạnh' },
  { formula: 'AgCl', color: 'Trắng', hex: '#E2E8F0', note: 'Không tan trong HNO₃' },
  { formula: 'CaCO₃', color: 'Trắng', hex: '#F8FAFC', note: 'Tan trong axit, sủi bọt CO₂' },
  { formula: 'Cu(OH)₂', color: 'Xanh lam', hex: '#3B82F6', note: 'Nhiệt phân tạo CuO đen' },
  { formula: 'Fe(OH)₂', color: 'Trắng xanh', hex: '#86EFAC', note: 'Hóa nâu đỏ ngoài không khí' },
  { formula: 'Fe(OH)₃', color: 'Nâu đỏ', hex: '#B45309', note: 'Nhiệt phân tạo Fe₂O₃ đỏ nâu' },
  { formula: 'Ag₃PO₄', color: 'Vàng', hex: '#FACC15', note: 'Kết tủa vàng đặc trưng' },
  { formula: 'CuS / FeS', color: 'Đen', hex: '#1E293B', note: 'CuS không tan trong HCl loãng' },
];

export interface PhysicsConstant {
  name: string;
  symbol: string;
  value: string;
  unit: string;
  group: 'Hằng số' | 'Khối lượng riêng';
}

export const PHYSICS_CONSTANTS: PhysicsConstant[] = [
  { name: 'Gia tốc trọng trường', symbol: 'g', value: '9.81 (≈ 10)', unit: 'm/s²', group: 'Hằng số' },
  { name: 'Vận tốc ánh sáng (chân không)', symbol: 'c', value: '3 × 10⁸', unit: 'm/s', group: 'Hằng số' },
  { name: 'Vận tốc âm trong không khí (20°C)', symbol: 'v_âm', value: '340', unit: 'm/s', group: 'Hằng số' },
  { name: 'Nhiệt dung riêng của nước', symbol: 'c_H₂O', value: '4 200', unit: 'J/(kg·K)', group: 'Hằng số' },
  { name: 'Khối lượng riêng của nước (4°C)', symbol: 'D_nước', value: '1 000', unit: 'kg/m³', group: 'Khối lượng riêng' },
  { name: 'Khối lượng riêng của không khí', symbol: 'D_kk', value: '1.29', unit: 'kg/m³', group: 'Khối lượng riêng' },
  { name: 'Khối lượng riêng của dầu ăn', symbol: 'D_dầu', value: '800', unit: 'kg/m³', group: 'Khối lượng riêng' },
  { name: 'Khối lượng riêng của nước đá', symbol: 'D_đá', value: '920', unit: 'kg/m³', group: 'Khối lượng riêng' },
  { name: 'Khối lượng riêng của nhôm (Al)', symbol: 'D_Al', value: '2 700', unit: 'kg/m³', group: 'Khối lượng riêng' },
  { name: 'Khối lượng riêng của sắt (Fe)', symbol: 'D_Fe', value: '7 800', unit: 'kg/m³', group: 'Khối lượng riêng' },
  { name: 'Khối lượng riêng của đồng (Cu)', symbol: 'D_Cu', value: '8 900', unit: 'kg/m³', group: 'Khối lượng riêng' },
  { name: 'Khối lượng riêng của chì (Pb)', symbol: 'D_Pb', value: '11 300', unit: 'kg/m³', group: 'Khối lượng riêng' },
  { name: 'Khối lượng riêng của thủy ngân (Hg)', symbol: 'D_Hg', value: '13 600', unit: 'kg/m³', group: 'Khối lượng riêng' },
  { name: 'Khối lượng riêng của vàng (Au)', symbol: 'D_Au', value: '19 300', unit: 'kg/m³', group: 'Khối lượng riêng' },
];

export interface PhysicsFormulaGroup {
  topic: 'Cơ học' | 'Điện học' | 'Quang học';
  items: { name: string; formula: string; note: string }[];
}

export const PHYSICS_FORMULAS: PhysicsFormulaGroup[] = [
  {
    topic: 'Cơ học',
    items: [
      { name: 'Tốc độ & Chuyển động', formula: 'v = s / t', note: '1 m/s = 3.6 km/h' },
      { name: 'Khối lượng riêng', formula: 'D = m / V', note: 'Trọng lượng riêng: d = 10·D' },
      { name: 'Áp suất & Áp suất chất lỏng', formula: 'p = F / S  |  p = d · h', note: 'Đơn vị: Pa (N/m²)' },
      { name: 'Lực đẩy Ác-si-mét', formula: 'Fₐ = d · V_chìm', note: 'd là trọng lượng riêng chất lỏng' },
      { name: 'Công cơ học', formula: 'A = F · s', note: 'Đơn vị: J (1 J = 1 N·m)' },
      { name: 'Công suất', formula: 'P = A / t = F · v', note: 'Đơn vị: W (J/s)' },
      { name: 'Động năng & Thế năng', formula: 'W_đ = ½mv²  |  W_t = mgh', note: 'Cơ năng: W = W_đ + W_t' },
    ],
  },
  {
    topic: 'Điện học',
    items: [
      { name: 'Định luật Ôm', formula: 'I = U / R', note: 'I (A), U (V), R (Ω)' },
      { name: 'Điện trở dây dẫn', formula: 'R = ρ · l / S', note: 'ρ: điện trở suất (Ω·m)' },
      { name: 'Đoạn mạch nối tiếp', formula: 'I = I₁ = I₂  |  R = R₁ + R₂', note: 'U = U₁ + U₂' },
      { name: 'Đoạn mạch song song', formula: 'U = U₁ = U₂  |  1/R = 1/R₁ + 1/R₂', note: 'I = I₁ + I₂' },
      { name: 'Công suất điện', formula: 'P = U · I = I²R = U² / R', note: '1 kW = 1 000 W' },
      { name: 'Điện năng tiêu thụ', formula: 'A = P · t = U · I · t', note: '1 kWh = 3 600 000 J' },
      { name: 'Định luật Jun – Len-xơ', formula: 'Q = I² · R · t', note: '1 cal ≈ 4.184 J' },
    ],
  },
  {
    topic: 'Quang học',
    items: [
      { name: 'Định luật phản xạ ánh sáng', formula: 'i\' = i', note: 'Tia phản xạ nằm trong mp tới' },
      { name: 'Định luật khúc xạ ánh sáng', formula: 'n₁ · sin i = n₂ · sin r', note: 'n = c / v' },
      { name: 'Phản xạ toàn phần', formula: 'n₁ > n₂  và  i ≥ i_gh', note: 'sin i_gh = n₂ / n₁' },
      { name: 'Công thức thấu kính', formula: '1/f = 1/d + 1/d\'', note: 'TKHT: f > 0 · TKPK: f < 0' },
      { name: 'Độ phóng đại ảnh', formula: 'k = -d\' / d = h\' / h', note: 'k < 0: ảnh thật · k > 0: ảnh ảo' },
    ],
  },
];

export const TRIG_VALUES = [
  { angle: '0°', rad: '0', sin: '0', cos: '1', tan: '0', cot: 'Không xác định' },
  { angle: '30°', rad: 'π/6', sin: '1/2 (0.500)', cos: '√3/2 (0.866)', tan: '√3/3 (0.577)', cot: '√3 (1.732)' },
  { angle: '45°', rad: 'π/4', sin: '√2/2 (0.707)', cos: '√2/2 (0.707)', tan: '1', cot: '1' },
  { angle: '60°', rad: 'π/3', sin: '√3/2 (0.866)', cos: '1/2 (0.500)', tan: '√3 (1.732)', cot: '√3/3 (0.577)' },
  { angle: '90°', rad: 'π/2', sin: '1', cos: '0', tan: 'Không xác định', cot: '0' },
];

export const SQUARES_1_25 = Array.from({ length: 25 }, (_, i) => {
  const n = i + 1;
  return { n, sq: n * n };
});

export const CUBES_1_12 = Array.from({ length: 12 }, (_, i) => {
  const n = i + 1;
  return { n, cube: n * n * n };
});

export const COMMON_SQRT = [
  { expr: '√2', val: '1.4142' },
  { expr: '√3', val: '1.7321' },
  { expr: '√5', val: '2.2361' },
  { expr: '√6', val: '2.4495' },
  { expr: '√7', val: '2.6458' },
  { expr: '√8 = 2√2', val: '2.8284' },
  { expr: '√10', val: '3.1623' },
  { expr: 'π', val: '3.1416' },
];

export const GEOMETRY_3D_FORMULAS = [
  {
    id: 'cylinder',
    name: 'Hình trụ',
    params: 'Bán kính đáy R, chiều cao h',
    sxq: '2πRh',
    stp: '2πRh + 2πR²',
    vol: 'πR²h',
  },
  {
    id: 'cone',
    name: 'Hình nón',
    params: 'Bán kính R, cao h, đường sinh l = √(R² + h²)',
    sxq: 'πRl',
    stp: 'πRl + πR²',
    vol: '⅓πR²h',
  },
  {
    id: 'sphere',
    name: 'Hình cầu',
    params: 'Bán kính R (đường kính d = 2R)',
    sxq: '—',
    stp: '4πR² = πd²',
    vol: '⁴⁄₃πR³',
  },
] as const;
