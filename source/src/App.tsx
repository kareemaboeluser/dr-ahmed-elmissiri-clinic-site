import React from 'react';

const DAYS: [string, string, boolean][] = [
  ['السبت', '٤ — ٦ مساءً', true],
  ['الأحد', 'راحة', false],
  ['الإثنين', '٧ — ٩ مساءً', true],
  ['الثلاثاء', 'راحة', false],
  ['الأربعاء', '٧ — ٩ مساءً', true],
  ['الخميس والجمعة', 'راحة أسبوعية', false],
];

const SERVICES = [
  'كشف قلب شامل',
  'رسم قلب',
  'قسطرة تشخيصية للشرايين التاجية',
  'قسطرة علاجية للشرايين التاجية',
  'قسطرة مع توسيع بالبالون وتركيب دعامات دوائية',
  'توسيع الصمام الميترالي عن طريق القسطرة',
  'تركيب منظمات القلب الداخلية',
];

const CAREER: [string, string][] = [
  ['٢٠٢١ — الآن', 'أستاذ بقسم القلب والأوعية الدموية، جامعة عين شمس'],
  ['٢٠١٦ — ٢٠٢١', 'أستاذ مساعد بالقسم'],
  ['٢٠١١ — ٢٠١٦', 'مدرس بالقسم'],
  ['٢٠٠٧ — ٢٠١٠', 'مدرس مساعد بالقسم'],
  ['٢٠٠٦ — ٢٠٠٧', 'معيد بالقسم'],
  ['٢٠٠٤ — ٢٠٠٦', 'طبيب مقيم بالقسم'],
];

const CERTS: string[] = [
  'دكتوراة أمراض القلب والأوعية الدموية، جامعة عين شمس، ٢٠١٠',
  'ماجستير أمراض القلب والأوعية الدموية، جامعة عين شمس، ٢٠٠٦',
  'بكالوريوس الطب والجراحة، جامعة عين شمس، ٢٠٠٢',
];

const Trace = () => (
  <svg className="c-trace" viewBox="0 0 1200 64" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path className="c-trace-base" d="M0 40 H120 l10-2 8-16 8 34 8-30 8 12 H260 l6-1 6-22 8 44 8-38 8 16 H420 l10-2 8-16 8 34 8-30 8 12 H560 l6-1 6-22 8 44 8-38 8 16 H720 l10-2 8-16 8 34 8-30 8 12 H860 l6-1 6-22 8 44 8-38 8 16 H1010 l10-2 8-16 8 34 8-30 8 12 H1200" />
    <path className="c-trace-live" d="M0 40 H120 l10-2 8-16 8 34 8-30 8 12 H260 l6-1 6-22 8 44 8-38 8 16 H420 l10-2 8-16 8 34 8-30 8 12 H560 l6-1 6-22 8 44 8-38 8 16 H720 l10-2 8-16 8 34 8-30 8 12 H860 l6-1 6-22 8 44 8-38 8 16 H1010 l10-2 8-16 8 34 8-30 8 12 H1200" />
  </svg>
);

export function App() {
  return (
    <div className="c" dir="rtl">
      <a className="c-skip" href="#services">تخطَّ إلى الخدمات</a>

      <header className="c-top">
        <div className="c-top-in">
          <p className="c-clinic">عيادة القلب والأوعية الدموية</p>
          <p className="c-top-tel">
            <a href="tel:+20222919189" dir="ltr">02 2291 9189</a>
            <span aria-hidden="true">·</span>
            <a href="tel:+201030885038" dir="ltr">010 3088 5038</a>
          </p>
        </div>
        <Trace />
      </header>

      <main>
        <section className="c-cover">
          <div className="c-cover-in">
            <div className="c-cover-txt">
              <p className="c-lab">بطاقة العيادة</p>
              <h1>أ.د. أحمد محمد المسيري</h1>
              <p className="c-title">أستاذ القلب والأوعية الدموية</p>
              <p className="c-title c-title-2">إستشاري أمراض وقسطرة القلب · كلية الطب، جامعة عين شمس</p>
              <dl className="c-facts">
                <div><dt>العنوان</dt><dd>٥ شارع لطيف باشا سليم، من شارع النزهة، السبع عمارات، مصر الجديدة</dd></div>
                <div><dt>الحجز</dt><dd><a href="tel:+201030885038" dir="ltr">010 3088 5038</a> · <a href="https://wa.me/201030885038">واتساب</a></dd></div>
                <div><dt>البريد</dt><dd><a href="mailto:amissiri@yahoo.com" dir="ltr">amissiri@yahoo.com</a></dd></div>
              </dl>
            </div>
            <figure className="c-plate">
              <img src="./assets/doctor.jpg" alt="صورة د. أحمد محمد المسيري كما تظهر على الموقع الرسمي للعيادة" width="1028" height="1179" />
              <figcaption>الصورة من الموقع الرسمي للعيادة.</figcaption>
            </figure>
          </div>
        </section>

        <section className="c-hours">
          <div className="c-hours-in">
            <div className="c-hours-head">
              <h2>مواعيد العيادة</h2>
              <p className="c-note">الأفضل تأكيد الميعاد بالتليفون قبل الحضور.</p>
            </div>
            <table className="c-table">
              <thead><tr><th scope="col">اليوم</th><th scope="col">الموعد</th></tr></thead>
              <tbody>
                {DAYS.map(([d, t, open]) => (
                  <tr key={d} className={open ? 'c-open' : 'c-closed'}>
                    <th scope="row">{d}</th>
                    <td>{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="c-services" id="services">
          <div className="c-services-in">
            <div className="c-sec-head">
              <p className="c-lab">الخدمات</p>
              <h2>سبع خدمات منشورة على صفحة العيادة</h2>
            </div>
            <ol className="c-list">
              {SERVICES.map((s, i) => (
                <li key={s}><span className="c-num" aria-hidden="true">{['١','٢','٣','٤','٥','٦','٧'][i]}</span><span>{s}</span></li>
              ))}
            </ol>
            <p className="c-note">الخدمة المناسبة تتحدد بعد الكشف.</p>
          </div>
        </section>

        <section className="c-cv">
          <div className="c-cv-in">
            <div className="c-sec-head">
              <p className="c-lab">السيرة</p>
              <h2>التدرج الوظيفي والشهادات</h2>
            </div>
            <div className="c-cv-cols">
              <ol className="c-years">
                {CAREER.map(([y, r]) => (
                  <li key={y}><span className="c-year">{y}</span><span className="c-role">{r}</span></li>
                ))}
              </ol>
              <ul className="c-certs">
                {CERTS.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="c-dir">
          <div className="c-dir-in">
            <div className="c-sec-head">
              <p className="c-lab">الوصول</p>
              <h2>من كوبري النزهة إلى باب العيادة</h2>
            </div>
            <ol className="c-steps">
              <li><span className="c-num" aria-hidden="true">١</span><p>عند النزول من كوبري النزهة قادماً من مدينة نصر في اتجاه السبع عمارات، ادخل ثالث شارع على اليمين.</p></li>
              <li><span className="c-num" aria-hidden="true">٢</span><p>على الناصية ستوديو كوداك، والشارع هو شارع لطيف باشا سليم.</p></li>
              <li><span className="c-num" aria-hidden="true">٣</span><p>العيادة في ثالث عمارة على اليمين.</p></li>
            </ol>
            <p className="c-map"><a href="https://maps.google.com/?q=5+ش+لطيف+باشا+سليم+من+شارع+النزهة+السبع+عمارات+مصر+الجديدة">افتح العنوان على الخريطة ↗</a></p>
          </div>
        </section>

        <section className="c-em">
          <div className="c-em-in">
            <p className="c-em-num" dir="ltr">123</p>
            <p>في حالات الطوارئ: التوجه فوراً لأقرب مستشفى أو الاتصال بالإسعاف.</p>
          </div>
        </section>
      </main>

      <footer className="c-foot">
        <p>تصميم عرض غير رسمي. البيانات والصورة من الموقع الرسمي للعيادة.</p>
      </footer>
    </div>
  );
}
