
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

/** ─── Resources ─────────────────────────────────────────────── */
const resources = {
    vi: {
        translation: {
            // App
            language: 'Ngôn ngữ',
            vi: 'Tiếng Việt',
            en: 'English',

            // Welcome / Intro
            welcome: {
                title: 'Chào mừng đến với ứng dụng Quản lý Đồng phục',
                subtitle: 'Chọn loại nhân viên để tạo yêu cầu cấp PPE/đồng phục cho khu sản xuất'
            },

            // Process (4 bước)
            process: {
                stepLabel: 'Bước {{n}}/{{total}}',
                step: {
                    employee: 'Chọn loại nhân viên',
                    requestType: 'Chọn loại yêu cầu',
                    requestInfo: 'Thông tin yêu cầu',
                    submit: 'Gửi yêu cầu'
                }
            },

            // Start screens
            start: {
                emp: {
                    title: 'Chọn loại nhân viên',
                    office: {
                        title: 'Nhân viên văn phòng',
                        desc: 'Khối văn phòng/gián tiếp – đề nghị cấp PPE/đồng phục khi vào khu sản xuất'
                    },
                    worker: {
                        title: 'Công nhân sản xuất',
                        desc: 'PPE và đồng phục sản xuất'
                    },
                    visitor: {
                        title: 'Khách',
                        desc: 'Khách/đối tác – mượn/cấp đồ bảo hộ khi vào xưởng'
                    }
                },
                req: {
                    title: 'Chọn loại yêu cầu',
                    helper: 'Cấp mới/Thay thế PPE hoặc đồng phục sản xuất cho 3 đối tượng: Văn phòng, Công nhân, Khách.'
                }
            }
        }
    },

    en: {
        translation: {
            // App
            language: 'Language',
            vi: 'Vietnamese',
            en: 'English',

            // Welcome / Intro
            welcome: {
                title: 'Welcome to the Uniform Management App',
                subtitle: 'Select an employee type to request PPE/production uniforms'
            },

            // Process (4 steps)
            process: {
                stepLabel: 'Step {{n}}/{{total}}',
                step: {
                    employee: 'Select employee type',
                    requestType: 'Select request type',
                    requestInfo: 'Request information',
                    submit: 'Submit'
                }
            },

            // Start screens
            start: {
                emp: {
                    title: 'Select employee type',
                    office: {
                        title: 'Office staff',
                        desc: 'Indirect/office roles requesting PPE/uniforms for entering production areas'
                    },
                    worker: {
                        title: 'Production employee',
                        desc: 'PPE and production uniforms'
                    },
                    visitor: {
                        title: 'Visitor',
                        desc: 'Visitors/partners – borrow/request PPE when entering the plant'
                    }
                },
                req: {
                    title: 'Select request type',
                    helper: 'Issue or replace PPE/production uniforms for Office, Worker, and Visitor.'
                }
            }
        }
    }
};

/** ─── Init ──────────────────────────────────────────────────── */
const saved = localStorage.getItem('lang');
const auto = typeof navigator !== 'undefined' && navigator.language ? navigator.language : 'vi';
const lng = (saved || (auto.startsWith('vi') ? 'vi' : 'en')) as 'vi' | 'en';

i18n.use(initReactI18next).init({
    resources,
    lng,
    fallbackLng: 'vi',
    interpolation: { escapeValue: false }
});

// sync <html lang="..."> + persist localStorage
document.documentElement.setAttribute('lang', i18n.language);
i18n.on('languageChanged', (next) => {
    localStorage.setItem('lang', next);
    document.documentElement.setAttribute('lang', next);
});

export default i18n;
