export const DEFAULT_LANG = "zh-Hant";

export const SUPPORTED_LANGS = [
    "zh-Hant",
    "en",
    "vi",
    "ja",
    "ko",
    "th",
    "id",
    "es",
    "pt-BR"
];

export const LANGUAGE_META = {
    "zh-Hant": {
        label: "中文",
        short: "中文",
        locale: "zh-Hant-TW"
    },
    en: {
        label: "English",
        short: "EN",
        locale: "en-US"
    },
    vi: {
        label: "Tiếng Việt",
        short: "VI",
        locale: "vi-VN"
    },
    ja: {
        label: "日本語",
        short: "JA",
        locale: "ja-JP"
    },
    ko: {
        label: "한국어",
        short: "KO",
        locale: "ko-KR"
    },
    th: {
        label: "ไทย",
        short: "TH",
        locale: "th-TH"
    },
    id: {
        label: "Bahasa Indonesia",
        short: "ID",
        locale: "id-ID"
    },
    es: {
        label: "Español",
        short: "ES",
        locale: "es-ES"
    },
    "pt-BR": {
        label: "Português",
        short: "PT",
        locale: "pt-BR"
    }
};

export const I18N = {
    "zh-Hant": {
        app: {
            documentTitle: "耕種孵化計算機",
            home: "首頁",
            footerBefore: "Copyright © {year}",
            footerAfter: "製作",
            credit: "大佬群製作",
            contact: "有問題或建議？聯絡網頁開發者",
            contactLink: "加入 LINE 群組後標記 @CSL"
        },
        logo: {
            hint: "點選隊伍查看",
            close: "關閉"
        },
        settings: {
            title: "關卡設定",
        },
        mode: {
            hatch: "🥚 孵化",
            farm: "🌱 耕種",
            goldHatch: "🏆 黃金孵化",
            goldFarm: "👑 黃金耕種"
        },
        pageTitle: {
            hatch: "孵化夥伴",
            farm: "耕種夥伴",
            goldHatch: "黃金孵化夥伴",
            goldFarm: "黃金耕種夥伴"
        },
        detailTitle: {
            hatch: "孵化關卡",
            farm: "耕種關卡",
            goldHatch: "黃金關卡",
            goldFarm: "黃金關卡"
        },
        target: {
            hatch: "孵化每位目標分數",
            farm: "耕種每位目標分數",
            goldHatch: "黃金孵化每位目標分數",
            goldFarm: "黃金耕種每位目標分數"
        },
        summary: {
            totalTarget: "總目標分",
            progress: "完成進度"
        },
        button: {
            clearAll: "重置所有設定",
            back: "返回",
            cancel: "取消",
            confirmReset: "重置"
        },
        person: {
            selfDefault: "自己",
            friendDefault: "隊友",
            selfScore: "自己分數",
            friendScore: "隊友分數"
        },
        memberDefault: {
            normal: "隊友{n}",
            gold: "隊友{n}"
        },
        detail: {
            currentTotal: "目前總分",
            targetScore: "目標分數",
            remainingWhole: "一整顆還差",
            needTokensWhole: "一整顆代幣",
            responsibilityScore: "責任分還差",
            responsibilityTokens: "責任分代幣"
        },
        message: {
            needLine: "還需 {score} 分才能完成",
            completedCanUpgrade: "已完成，可以升等",
            clearConfirm: "確定要重置所有設定嗎？此操作無法復原。"
        },
        progressBar: {
            normalTitle: "藍色：自己，綠色：隊友",
            goldTitle: "藍色：自己，金色：隊友"
        },
        unit: {
            percent: "%"
        }
    },

    en: {
        app: {
            documentTitle: "Farm & Hatch Calculator",
            home: "Home",
            footerBefore: "Copyright © {year} Made by",
            footerAfter: "",
            credit: "Made by 大佬群",
            contact: "Questions or ideas? Contact the developer",
            contactLink: "Join the LINE group and tag @CSL"
        },
        logo: {
            hint: "Tap a team to view it",
            close: "Close"
        },
        settings: {
            title: "Stage Settings",
        },
        mode: {
            hatch: "🥚 Hatch",
            farm: "🌱 Farm",
            goldHatch: "🏆 Gold Hatch",
            goldFarm: "👑 Gold Farm"
        },
        pageTitle: {
            hatch: "Hatch Partners",
            farm: "Farm Partners",
            goldHatch: "Gold Hatch Partners",
            goldFarm: "Gold Farm Partners"
        },
        detailTitle: {
            hatch: "Hatch Stage",
            farm: "Farm Stage",
            goldHatch: "Gold Stage",
            goldFarm: "Gold Stage"
        },
        target: {
            hatch: "Target score per Hatch partner",
            farm: "Target score per Farm partner",
            goldHatch: "Target score per Gold Hatch partner",
            goldFarm: "Target score per Gold Farm partner"
        },
        summary: {
            totalTarget: "Total Target",
            progress: "Progress"
        },
        button: {
            clearAll: "Reset all settings",
            back: "Back",
            cancel: "Cancel",
            confirmReset: "Reset"
        },
        person: {
            selfDefault: "Me",
            friendDefault: "Partner",
            selfScore: "My Score",
            friendScore: "Partner Score"
        },
        memberDefault: {
            normal: "Partner {n}",
            gold: "Partner {n}"
        },
        detail: {
            currentTotal: "Current Total",
            targetScore: "Target Score",
            remainingWhole: "Whole Remaining",
            needTokensWhole: "Whole Tokens",
            responsibilityScore: "Responsibility Remaining",
            responsibilityTokens: "Responsibility Tokens"
        },
        message: {
            needLine: "{score} points remaining",
            completedCanUpgrade: "Completed. Ready to upgrade",
            clearConfirm: "Reset all settings? This action cannot be undone."
        },
        progressBar: {
            normalTitle: "Blue: Me, Green: Partner",
            goldTitle: "Blue: Me, Gold: Partner"
        },
        unit: {
            percent: "%"
        }
    },

    vi: {
        app: {
            documentTitle: "Máy tính trồng trọt & ấp trứng",
            home: "Trang chủ",
            footerBefore: "Copyright © {year} Thực hiện bởi",
            footerAfter: "",
            credit: "Thực hiện bởi 大佬群",
            contact: "Có câu hỏi hoặc góp ý? Liên hệ nhà phát triển",
            contactLink: "Vào nhóm LINE rồi gắn thẻ @CSL"
        },
        logo: {
            hint: "Chạm vào một đội để xem",
            close: "Đóng"
        },
        settings: {
            title: "Cài đặt ải",
        },
        mode: {
            hatch: "🥚 Ấp trứng",
            farm: "🌱 Trồng trọt",
            goldHatch: "🏆 Ấp trứng vàng",
            goldFarm: "👑 Trồng trọt vàng"
        },
        pageTitle: {
            hatch: "Đồng đội Ấp trứng",
            farm: "Đồng đội Trồng trọt",
            goldHatch: "Đồng đội Ấp trứng vàng",
            goldFarm: "Đồng đội Trồng trọt vàng"
        },
        detailTitle: {
            hatch: "Ải Ấp trứng",
            farm: "Ải Trồng trọt",
            goldHatch: "Ải vàng",
            goldFarm: "Ải vàng"
        },
        target: {
            hatch: "Điểm mục tiêu mỗi đồng đội Ấp trứng",
            farm: "Điểm mục tiêu mỗi đồng đội Trồng trọt",
            goldHatch: "Điểm mục tiêu mỗi đồng đội Ấp trứng vàng",
            goldFarm: "Điểm mục tiêu mỗi đồng đội Trồng trọt vàng"
        },
        summary: {
            totalTarget: "Tổng điểm mục tiêu",
            progress: "Tiến độ hoàn thành"
        },
        button: {
            clearAll: "Đặt lại tất cả cài đặt",
            back: "Quay lại",
            cancel: "Hủy",
            confirmReset: "Đặt lại"
        },
        person: {
            selfDefault: "Tôi",
            friendDefault: "Đồng đội",
            selfScore: "Điểm của tôi",
            friendScore: "Điểm đồng đội"
        },
        memberDefault: {
            normal: "Đồng đội {n}",
            gold: "Đồng đội {n}"
        },
        detail: {
            currentTotal: "Tổng điểm hiện tại",
            targetScore: "Điểm mục tiêu",
            remainingWhole: "Còn thiếu cả quả",
            needTokensWhole: "Xu cả quả",
            responsibilityScore: "Điểm trách nhiệm còn thiếu",
            responsibilityTokens: "Xu trách nhiệm"
        },
        message: {
            needLine: "Còn thiếu {score} điểm để hoàn thành",
            completedCanUpgrade: "Đã hoàn thành, có thể nâng cấp",
            clearConfirm: "Bạn có chắc muốn đặt lại tất cả cài đặt không? Thao tác này không thể khôi phục."
        },
        progressBar: {
            normalTitle: "Xanh dương: Tôi, Xanh lá: Đồng đội",
            goldTitle: "Xanh dương: Tôi, Vàng: Đồng đội"
        },
        unit: {
            percent: "%"
        }
    },

    ja: {
        app: {
            documentTitle: "農場・孵化計算機",
            home: "ホーム",
            footerBefore: "Copyright © {year}",
            footerAfter: "制作",
            credit: "大佬群制作",
            contact: "ご質問・ご要望はWeb開発者まで",
            contactLink: "LINEグループに参加して @CSL をメンション"
        },
        logo: {
            hint: "チームをタップして表示",
            close: "閉じる"
        },
        settings: {
            title: "ステージ設定",
        },
        mode: {
            hatch: "🥚 孵化",
            farm: "🌱 栽培",
            goldHatch: "🏆 ゴールド孵化",
            goldFarm: "👑 ゴールド栽培"
        },
        pageTitle: {
            hatch: "孵化パートナー",
            farm: "栽培パートナー",
            goldHatch: "ゴールド孵化パートナー",
            goldFarm: "ゴールド栽培パートナー"
        },
        detailTitle: {
            hatch: "孵化ステージ",
            farm: "栽培ステージ",
            goldHatch: "ゴールドステージ",
            goldFarm: "ゴールドステージ"
        },
        target: {
            hatch: "孵化 1人あたり目標スコア",
            farm: "栽培 1人あたり目標スコア",
            goldHatch: "ゴールド孵化 1人あたり目標スコア",
            goldFarm: "ゴールド栽培 1人あたり目標スコア"
        },
        summary: {
            totalTarget: "合計目標スコア",
            progress: "達成率"
        },
        button: {
            clearAll: "すべての設定をリセット",
            back: "戻る",
            cancel: "キャンセル",
            confirmReset: "リセット"
        },
        person: {
            selfDefault: "自分",
            friendDefault: "仲間",
            selfScore: "自分のスコア",
            friendScore: "仲間のスコア"
        },
        memberDefault: {
            normal: "仲間{n}",
            gold: "仲間{n}"
        },
        detail: {
            currentTotal: "現在の合計",
            targetScore: "目標スコア",
            remainingWhole: "完成まで不足",
            needTokensWhole: "必要トークン",
            responsibilityScore: "責任分の不足",
            responsibilityTokens: "責任分トークン"
        },
        message: {
            needLine: "完成まであと {score} 点",
            completedCanUpgrade: "完成しました。アップグレードできます",
            clearConfirm: "すべての設定をリセットしますか？この操作は元に戻せません。"
        },
        progressBar: {
            normalTitle: "青：自分、緑：仲間",
            goldTitle: "青：自分、金：仲間"
        },
        unit: {
            percent: "%"
        }
    },

    ko: {
        app: {
            documentTitle: "농장・부화 계산기",
            home: "홈",
            footerBefore: "Copyright © {year}",
            footerAfter: "제작",
            credit: "大佬群 제작",
            contact: "문의나 제안은 웹 개발자에게",
            contactLink: "LINE 그룹에 참여한 뒤 @CSL 태그"
        },
        logo: {
            hint: "팀을 눌러 확인하세요",
            close: "닫기"
        },
        settings: {
            title: "스테이지 설정",
        },
        mode: {
            hatch: "🥚 부화",
            farm: "🌱 재배",
            goldHatch: "🏆 골드 부화",
            goldFarm: "👑 골드 재배"
        },
        pageTitle: {
            hatch: "부화 파트너",
            farm: "재배 파트너",
            goldHatch: "골드 부화 파트너",
            goldFarm: "골드 재배 파트너"
        },
        detailTitle: {
            hatch: "부화 스테이지",
            farm: "재배 스테이지",
            goldHatch: "골드 스테이지",
            goldFarm: "골드 스테이지"
        },
        target: {
            hatch: "부화 1인 목표 점수",
            farm: "재배 1인 목표 점수",
            goldHatch: "골드 부화 1인 목표 점수",
            goldFarm: "골드 재배 1인 목표 점수"
        },
        summary: {
            totalTarget: "총 목표 점수",
            progress: "진행률"
        },
        button: {
            clearAll: "모든 설정 초기화",
            back: "뒤로",
            cancel: "취소",
            confirmReset: "초기화"
        },
        person: {
            selfDefault: "나",
            friendDefault: "팀원",
            selfScore: "내 점수",
            friendScore: "팀원 점수"
        },
        memberDefault: {
            normal: "팀원{n}",
            gold: "팀원{n}"
        },
        detail: {
            currentTotal: "현재 총점",
            targetScore: "목표 점수",
            remainingWhole: "완성까지 부족",
            needTokensWhole: "필요 토큰",
            responsibilityScore: "책임 점수 부족",
            responsibilityTokens: "책임 토큰"
        },
        message: {
            needLine: "완성까지 {score}점 남음",
            completedCanUpgrade: "완료되었습니다. 업그레이드 가능",
            clearConfirm: "모든 설정을 초기화하시겠습니까? 이 작업은 되돌릴 수 없습니다."
        },
        progressBar: {
            normalTitle: "파란색: 나, 초록색: 팀원",
            goldTitle: "파란색: 나, 금색: 팀원"
        },
        unit: {
            percent: "%"
        }
    },

    th: {
        app: {
            documentTitle: "เครื่องคำนวณปลูกและฟักไข่",
            home: "หน้าแรก",
            footerBefore: "Copyright © {year} จัดทำโดย",
            footerAfter: "",
            credit: "จัดทำโดย 大佬群",
            contact: "มีคำถามหรือข้อเสนอแนะ? ติดต่อผู้พัฒนาเว็บ",
            contactLink: "เข้ากลุ่ม LINE แล้วแท็ก @CSL"
        },
        logo: {
            hint: "แตะที่ทีมเพื่อดู",
            close: "ปิด"
        },
        settings: {
            title: "ตั้งค่าด่าน",
        },
        mode: {
            hatch: "🥚 ฟักไข่",
            farm: "🌱 เพาะปลูก",
            goldHatch: "🏆 ฟักไข่ทอง",
            goldFarm: "👑 เพาะปลูกทอง"
        },
        pageTitle: {
            hatch: "พาร์ทเนอร์ฟักไข่",
            farm: "พาร์ทเนอร์เพาะปลูก",
            goldHatch: "พาร์ทเนอร์ฟักไข่ทอง",
            goldFarm: "พาร์ทเนอร์เพาะปลูกทอง"
        },
        detailTitle: {
            hatch: "ด่านฟักไข่",
            farm: "ด่านเพาะปลูก",
            goldHatch: "ด่านทอง",
            goldFarm: "ด่านทอง"
        },
        target: {
            hatch: "คะแนนเป้าหมายต่อคนสำหรับฟักไข่",
            farm: "คะแนนเป้าหมายต่อคนสำหรับเพาะปลูก",
            goldHatch: "คะแนนเป้าหมายต่อคนสำหรับฟักไข่ทอง",
            goldFarm: "คะแนนเป้าหมายต่อคนสำหรับเพาะปลูกทอง"
        },
        summary: {
            totalTarget: "คะแนนเป้าหมายรวม",
            progress: "ความคืบหน้า"
        },
        button: {
            clearAll: "รีเซ็ตการตั้งค่าทั้งหมด",
            back: "กลับ",
            cancel: "ยกเลิก",
            confirmReset: "รีเซ็ต"
        },
        person: {
            selfDefault: "ฉัน",
            friendDefault: "เพื่อนร่วมทีม",
            selfScore: "คะแนนของฉัน",
            friendScore: "คะแนนเพื่อนร่วมทีม"
        },
        memberDefault: {
            normal: "เพื่อนร่วมทีม {n}",
            gold: "เพื่อนร่วมทีม {n}"
        },
        detail: {
            currentTotal: "คะแนนรวมปัจจุบัน",
            targetScore: "คะแนนเป้าหมาย",
            remainingWhole: "ยังขาดทั้งหมด",
            needTokensWhole: "โทเคนทั้งหมด",
            responsibilityScore: "คะแนนรับผิดชอบที่ขาด",
            responsibilityTokens: "โทเคนรับผิดชอบ"
        },
        message: {
            needLine: "ต้องการอีก {score} คะแนนเพื่อสำเร็จ",
            completedCanUpgrade: "สำเร็จแล้ว สามารถอัปเกรดได้",
            clearConfirm: "ต้องการรีเซ็ตการตั้งค่าทั้งหมดหรือไม่? ไม่สามารถย้อนกลับได้"
        },
        progressBar: {
            normalTitle: "สีน้ำเงิน: ฉัน, สีเขียว: เพื่อนร่วมทีม",
            goldTitle: "สีน้ำเงิน: ฉัน, สีทอง: เพื่อนร่วมทีม"
        },
        unit: {
            percent: "%"
        }
    },

    id: {
        app: {
            documentTitle: "Kalkulator Tanam & Tetas",
            home: "Beranda",
            footerBefore: "Copyright © {year} Dibuat oleh",
            footerAfter: "",
            credit: "Dibuat oleh 大佬群",
            contact: "Ada pertanyaan atau saran? Hubungi pengembang",
            contactLink: "Gabung grup LINE lalu tag @CSL"
        },
        logo: {
            hint: "Ketuk tim untuk melihat",
            close: "Tutup"
        },
        settings: {
            title: "Pengaturan Level",
        },
        mode: {
            hatch: "🥚 Menetas",
            farm: "🌱 Bertani",
            goldHatch: "🏆 Menetas Emas",
            goldFarm: "👑 Bertani Emas"
        },
        pageTitle: {
            hatch: "Partner Menetas",
            farm: "Partner Bertani",
            goldHatch: "Partner Menetas Emas",
            goldFarm: "Partner Bertani Emas"
        },
        detailTitle: {
            hatch: "Level Menetas",
            farm: "Level Bertani",
            goldHatch: "Level Emas",
            goldFarm: "Level Emas"
        },
        target: {
            hatch: "Target skor per partner Menetas",
            farm: "Target skor per partner Bertani",
            goldHatch: "Target skor per partner Menetas Emas",
            goldFarm: "Target skor per partner Bertani Emas"
        },
        summary: {
            totalTarget: "Total Target",
            progress: "Progres"
        },
        button: {
            clearAll: "Reset semua pengaturan",
            back: "Kembali",
            cancel: "Batal",
            confirmReset: "Reset"
        },
        person: {
            selfDefault: "Saya",
            friendDefault: "Partner",
            selfScore: "Skor Saya",
            friendScore: "Skor Partner"
        },
        memberDefault: {
            normal: "Partner {n}",
            gold: "Partner {n}"
        },
        detail: {
            currentTotal: "Total Saat Ini",
            targetScore: "Skor Target",
            remainingWhole: "Sisa untuk selesai",
            needTokensWhole: "Token dibutuhkan",
            responsibilityScore: "Sisa tanggung jawab",
            responsibilityTokens: "Token tanggung jawab"
        },
        message: {
            needLine: "Masih perlu {score} poin untuk selesai",
            completedCanUpgrade: "Selesai. Siap untuk naik level",
            clearConfirm: "Reset semua pengaturan? Tindakan ini tidak dapat dibatalkan."
        },
        progressBar: {
            normalTitle: "Biru: Saya, Hijau: Partner",
            goldTitle: "Biru: Saya, Emas: Partner"
        },
        unit: {
            percent: "%"
        }
    },

    es: {
        app: {
            documentTitle: "Calculadora de cultivo e incubación",
            home: "Inicio",
            footerBefore: "Copyright © {year} Creado por",
            footerAfter: "",
            credit: "Creado por 大佬群",
            contact: "¿Dudas o ideas? Contacta al desarrollador",
            contactLink: "Únete al grupo de LINE y etiqueta a @CSL"
        },
        logo: {
            hint: "Toca un equipo para verlo",
            close: "Cerrar"
        },
        settings: {
            title: "Configuración de etapa",
        },
        mode: {
            hatch: "🥚 Incubar",
            farm: "🌱 Cultivar",
            goldHatch: "🏆 Incubación dorada",
            goldFarm: "👑 Cultivo dorado"
        },
        pageTitle: {
            hatch: "Socios de Incubación",
            farm: "Socios de Cultivo",
            goldHatch: "Socios de Incubación Dorada",
            goldFarm: "Socios de Cultivo Dorado"
        },
        detailTitle: {
            hatch: "Etapa de Incubación",
            farm: "Etapa de Cultivo",
            goldHatch: "Etapa Dorada",
            goldFarm: "Etapa Dorada"
        },
        target: {
            hatch: "Puntaje objetivo por socio de Incubación",
            farm: "Puntaje objetivo por socio de Cultivo",
            goldHatch: "Puntaje objetivo por socio de Incubación Dorada",
            goldFarm: "Puntaje objetivo por socio de Cultivo Dorado"
        },
        summary: {
            totalTarget: "Objetivo total",
            progress: "Progreso"
        },
        button: {
            clearAll: "Restablecer toda la configuración",
            back: "Volver",
            cancel: "Cancelar",
            confirmReset: "Restablecer"
        },
        person: {
            selfDefault: "Yo",
            friendDefault: "Socio",
            selfScore: "Mi puntaje",
            friendScore: "Puntaje del socio"
        },
        memberDefault: {
            normal: "Socio {n}",
            gold: "Socio {n}"
        },
        detail: {
            currentTotal: "Total actual",
            targetScore: "Puntaje objetivo",
            remainingWhole: "Falta para completar",
            needTokensWhole: "Tokens necesarios",
            responsibilityScore: "Falta de responsabilidad",
            responsibilityTokens: "Tokens de responsabilidad"
        },
        message: {
            needLine: "Faltan {score} puntos para completar",
            completedCanUpgrade: "Completado. Listo para mejorar",
            clearConfirm: "¿Restablecer toda la configuración? Esta acción no se puede deshacer."
        },
        progressBar: {
            normalTitle: "Azul: Yo, Verde: Socio",
            goldTitle: "Azul: Yo, Dorado: Socio"
        },
        unit: {
            percent: "%"
        }
    },

    "pt-BR": {
        app: {
            documentTitle: "Calculadora de cultivo e incubação",
            home: "Início",
            footerBefore: "Copyright © {year} Criado por",
            footerAfter: "",
            credit: "Criado por 大佬群",
            contact: "Dúvidas ou ideias? Fale com o desenvolvedor",
            contactLink: "Entre no grupo do LINE e marque @CSL"
        },
        logo: {
            hint: "Toque num time para ver",
            close: "Fechar"
        },
        settings: {
            title: "Configurações da fase",
        },
        mode: {
            hatch: "🥚 Chocar",
            farm: "🌱 Cultivar",
            goldHatch: "🏆 Chocar Dourado",
            goldFarm: "👑 Cultivo Dourado"
        },
        pageTitle: {
            hatch: "Parceiros de Chocar",
            farm: "Parceiros de Cultivo",
            goldHatch: "Parceiros de Chocar Dourado",
            goldFarm: "Parceiros de Cultivo Dourado"
        },
        detailTitle: {
            hatch: "Fase de Chocar",
            farm: "Fase de Cultivo",
            goldHatch: "Fase Dourada",
            goldFarm: "Fase Dourada"
        },
        target: {
            hatch: "Pontuação-alvo por parceiro de Chocar",
            farm: "Pontuação-alvo por parceiro de Cultivo",
            goldHatch: "Pontuação-alvo por parceiro de Chocar Dourado",
            goldFarm: "Pontuação-alvo por parceiro de Cultivo Dourado"
        },
        summary: {
            totalTarget: "Meta total",
            progress: "Progresso"
        },
        button: {
            clearAll: "Redefinir todas as configurações",
            back: "Voltar",
            cancel: "Cancelar",
            confirmReset: "Redefinir"
        },
        person: {
            selfDefault: "Eu",
            friendDefault: "Parceiro",
            selfScore: "Minha pontuação",
            friendScore: "Pontuação do parceiro"
        },
        memberDefault: {
            normal: "Parceiro {n}",
            gold: "Parceiro {n}"
        },
        detail: {
            currentTotal: "Total atual",
            targetScore: "Pontuação-alvo",
            remainingWhole: "Falta para completar",
            needTokensWhole: "Tokens necessários",
            responsibilityScore: "Falta de responsabilidade",
            responsibilityTokens: "Tokens de responsabilidade"
        },
        message: {
            needLine: "Faltam {score} pontos para completar",
            completedCanUpgrade: "Concluído. Pronto para melhorar",
            clearConfirm: "Redefinir todas as configurações? Esta ação não pode ser desfeita."
        },
        progressBar: {
            normalTitle: "Azul: Eu, Verde: Parceiro",
            goldTitle: "Azul: Eu, Dourado: Parceiro"
        },
        unit: {
            percent: "%"
        }
    }
};
