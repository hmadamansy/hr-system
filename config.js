// إعدادات الاتصال بـ Supabase
// url: رابط المشروع — key: المفتاح العام (Publishable key) من زرار Connect.
// المفتاح العام مصمم ليكون في الصفحات؛ الحماية الحقيقية في صلاحيات قاعدة البيانات.
// لا تضع هنا أبدًا Secret key أو service_role أو كلمة سر قاعدة البيانات.
window.HR_CONFIG = {
  url: "https://yebccnderfevkgihvahm.supabase.co",
  key: "sb_publishable_zG4XEdMV2XtCM6Jr8MFbqg_9_YgZTtj",
  emailDomain: "hr.local",   // الدخول بالرقم القومي يتحول داخليًا إلى: الرقم@hr.local
  idleMinutes: 30            // خروج تلقائي بعد 30 دقيقة بدون استخدام
};
