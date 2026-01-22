
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    vi: {
        translation: {
            // ===== Home =====
            'home.hero.title': 'Quản lý Đồng phục – Nhanh, Gọn, Chính xác',
            'home.quick.title': 'Thao tác nhanh',
            'home.actions.create': '+ Tạo yêu cầu',
            'home.tiles.new.title': 'Nhân sự mới',
            'home.tiles.new.desc': 'Cấp phát ban đầu cho nhân sự mới',
            'home.tiles.office.title': 'Nhân viên văn phòng',
            'home.tiles.office.desc': 'Cấp phát cho khối văn phòng',
            'home.tiles.visitor.title': 'Khách',
            'home.tiles.visitor.desc': 'Khách/đối tác cần đồ bảo hộ',
            'home.tiles.change.title': 'Thay thế/Đổi size',
            'home.tiles.change.desc': 'Đổi size / thay thế hư hỏng',
            'home.recent.title': 'Gần đây',
            'home.stats.draft': 'Bản nháp',
            'home.stats.pending': 'Đang chờ duyệt',
            'home.stats.approved': 'Đã phê duyệt',

            // ===== Welcome + Language =====
            'welcome.title': 'Chào mừng đến với ứng dụng Quản lý Đồng phục',
            'welcome.subtitle': 'Hãy chọn loại nhân viên để bắt đầu',
            'language': 'Ngôn ngữ',
            'vi': 'Tiếng Việt',
            'en': 'English',

            // ===== Start - Employee =====
            'start.step1': 'Bước 1/2',
            'start.step2': 'Bước 2/2',
            'start.emp.title': 'Chọn loại nhân viên',
            'start.emp.subtitle': 'Hãy chọn đối tượng đăng ký đồng phục',
            'start.emp.office.title': 'Nhân viên văn phòng',
            'start.emp.office.desc': 'Áo/quần đồng phục văn phòng',
            'start.emp.worker.title': 'Công nhân sản xuất',
            'start.emp.worker.desc': 'Đồ bảo hộ, giày bảo hộ',
            'start.emp.visitor.title': 'Khách',
            'start.emp.visitor.desc': 'Khách tham quan/đối tác',
            // alias legacy
            'start.emp.guest.title': 'Khách',
            'start.emp.guest.desc': 'Khách tham quan/đối tác',

            // ===== Start - Request =====
            'start.req.title': 'Chọn loại yêu cầu',
            'start.req.subtitle': 'Đối tượng: {{emp}}',
            'start.req.helper': 'Cấp mới: cấp lần đầu/bổ sung bộ. Thay thế: hư/mất/đổi size.',
            'start.req.new.title': 'Cấp mới',
            'start.req.new.desc': 'Cấp lần đầu hoặc bổ sung bộ mới',
            'start.req.replacement.title': 'Thay thế',
            'start.req.replacement.desc': 'Thay thế hư hỏng, mất hoặc đổi size',
            // alias legacy
            'start.req.replace.title': 'Thay thế',
            'start.req.replace.desc': 'Thay thế hư hỏng, mất hoặc đổi size',

            'start.req.new_long.title': 'Cấp mới (Dài hạn)',
            'start.req.new_long.desc': 'Áp dụng cho nhân sự dài hạn',
            'start.req.new_short.title': 'Cấp mới (Ngắn hạn)',
            'start.req.new_short.desc': 'Thời vụ/contract ngắn hạn',
            'start.req.replacement_long.title': 'Thay thế (Dài hạn)',
            'start.req.replacement_long.desc': 'Chỉ áp dụng cho nhân sự dài hạn',

            'actions.back': 'Quay lại'
        }
    },
    en: {
        translation: {
            // ===== Home =====
            'home.hero.title': 'Uniform Management – Fast, Neat, Accurate',
            'home.quick.title': 'Quick actions',
            'home.actions.create': '+ Create request',
            'home.tiles.new.title': 'New employee',
            'home.tiles.new.desc': 'Initial issuance for new hire',
            'home.tiles.office.title': 'Office employee',
            'home.tiles.office.desc': 'Issuance for office staff',
            'home.tiles.visitor.title': 'Visitor',
            'home.tiles.visitor.desc': 'Visitor/partner needs PPE',
            'home.tiles.change.title': 'Replacement/Size change',
            'home.tiles.change.desc': 'Replace broken/lost items or change size',
            'home.recent.title': 'Recent',
            'home.stats.draft': 'Draft',
            'home.stats.pending': 'Pending',
            'home.stats.approved': 'Approved',

            // ===== Welcome + Language =====
            'welcome.title': 'Welcome to the Uniform Management App',
            'welcome.subtitle': 'Please select an employee type to get started',
            'language': 'Language',
            'vi': 'Vietnamese',
            'en': 'English',

            // ===== Start - Employee =====
            'start.step1': 'Step 1/2',
            'start.step2': 'Step 2/2',
            'start.emp.title': 'Select employee type',
            'start.emp.subtitle': 'Choose who will request uniforms',
            'start.emp.office.title': 'Office employee',
            'start.emp.office.desc': 'Office uniform items',
            'start.emp.worker.title': 'Production worker',
            'start.emp.worker.desc': 'PPE and safety shoes',
            'start.emp.visitor.title': 'Visitor',
            'start.emp.visitor.desc': 'Visitor/partner',
            // alias legacy
            'start.emp.guest.title': 'Visitor',
            'start.emp.guest.desc': 'Visitor/partner',

            // ===== Start - Request =====
            'start.req.title': 'Select request type',
            'start.req.subtitle': 'For: {{emp}}',
            'start.req.helper': 'New: first-time/additional issuance. Replacement: broken/lost/size change.',
            'start.req.new.title': 'New',
            'start.req.new.desc': 'First-time or additional issuance',
            'start.req.replacement.title': 'Replacement',
            'start.req.replacement.desc': 'Replace broken/lost items or change size',
            // alias legacy
            'start.req.replace.title': 'Replacement',
            'start.req.replace.desc': 'Replace broken/lost items or change size',

            'start.req.new_long.title': 'New (Long-term)',
            'start.req.new_long.desc': 'For regular long-term staff',
            'start.req.new_short.title': 'New (Short-term)',
            'start.req.new_short.desc': 'Temporary / short contracts',
            'start.req.replacement_long.title': 'Replacement (Long-term)',
            'start.req.replacement_long.desc': 'Long-term only',

            'actions.back': 'Back'
        }
    }
};

i18n.use(initReactI18next).init({
    resources,
    lng: localStorage.getItem('lang') || 'vi',
    fallbackLng: 'vi',
    interpolation: { escapeValue: false }
});

// Đồng bộ attribute lang khi khởi tạo
document.documentElement.setAttribute('lang', i18n.language);

// Lắng nghe khi đổi ngôn ngữ
i18n.on('languageChanged', (lng) => {
    localStorage.setItem('lang', lng);
    document.documentElement.setAttribute('lang', lng);
});

export default i18n;
