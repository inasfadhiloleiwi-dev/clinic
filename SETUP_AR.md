# دليل إعداد منظومة عيادة د. إيناس (مرة واحدة فقط)

المنظومة لا تعتمد على أي خادم أو حساب لشخص آخر. كل شيء تحت حسابين تملكهما أنت:
- **حساب Google (Gmail) الخاص بالعيادة**: للدخول وحفظ البيانات في Google Drive.
- **حساب GitHub الخاص بك**: لاستضافة صفحة المنظومة مجاناً (الكود فقط، بدون أي بيانات مرضى).

---

## الجزء الأول: حساب GitHub (5 دقائق)
1. إذا لم يكن لديك حساب: افتح https://github.com/signup وأنشئ حساباً.
2. اربط GitHub مع Claude من هنا: https://claude.ai/connect-github
3. أرسل لي اسم المستخدم في GitHub. سأنشئ المستودع وأنشر المنظومة، وسيكون رابطها بالشكل:
   `https://اسم-المستخدم.github.io/clinic/`

## الجزء الثاني: Google Cloud بحساب Gmail العيادة (10 دقائق)
افتح المتصفح وأنت مسجل الدخول بحساب Gmail الخاص بالعيادة.

1. **إنشاء مشروع**
   - افتح https://console.cloud.google.com/projectcreate
   - الاسم: `Dr Inas Clinic` ← Create.
   - تأكد أن المشروع الجديد هو المختار في أعلى الصفحة.

2. **تفعيل Google Drive API**
   - افتح https://console.cloud.google.com/apis/library/drive.googleapis.com
   - اضغط **Enable**.

3. **شاشة الموافقة (OAuth consent / Google Auth Platform)**
   - افتح https://console.cloud.google.com/auth/overview ← **Get started**.
   - App name: `Dr Inas Clinic`، User support email: بريد العيادة ← Next.
   - Audience: **External** ← Next.
   - Contact information: بريد العيادة ← Next ← وافق على الشروط ← **Create**.
   - من القائمة الجانبية **Audience** ← تحت **Test users** اضغط **Add users** وأضف بريد العيادة
     (وأي بريد آخر سيستخدم المنظومة، مثل بريد السكرتيرة إن كان مختلفاً) ← Save.

4. **إنشاء معرّف الدخول (Client ID)**
   - من القائمة الجانبية **Clients** ← **Create client**.
   - Application type: **Web application**، الاسم: `Clinic web`.
   - تحت **Authorized JavaScript origins** اضغط **Add URI** واكتب:
     `https://اسم-المستخدم.github.io`  (بدون /clinic وبدون / في النهاية)
   - اضغط **Create**، ثم انسخ **Client ID** (ينتهي بـ `.apps.googleusercontent.com`).

5. **أرسل لي**
   - الـ Client ID.
   - بريد/بريدات Gmail المسموح لها بالدخول.
   (الـ Client ID ليس كلمة سر، ولا يسمح لأحد بقراءة درايفك.)

---

## أول دخول
1. افتح رابط المنظومة ← **Sign in with Google** ← اختر حساب العيادة.
2. قد تظهر رسالة "Google hasn't verified this app": اضغط **Continue** (لأن التطبيق تطبيقك أنت).
3. وافق على صلاحية Google Drive.
4. اختر **Doctor** واكتب رمزاً جديداً (4 أحرف/أرقام على الأقل). أول رمز تكتبه يصبح رمز الطبيبة.
   افعل نفس الشيء للسكرتيرة. يمكن للطبيبة تغيير الرموز من صفحة الإعدادات.

## تثبيت المنظومة كتطبيق
- **على الحاسبة (Chrome أو Edge):** أيقونة التثبيت في شريط العنوان ← Install.
- **على الموبايل:** Android/Chrome: القائمة ⋮ ← Add to Home screen. iPhone/Safari: زر المشاركة ← Add to Home Screen.

## أين تُحفظ البيانات؟
- في Google Drive للعيادة، داخل المجلد **Medical Data Management**:
  `medical_patients.json` و `medical_treatments.json` و `clinic_settings.json`.
- المنظومة لا ترى أي ملف آخر في الدرايف (صلاحية drive.file).
- نسخة محلية في المتصفح لتعمل بسرعة، وتُزامن مع الدرايف تلقائياً عند كل حفظ.
