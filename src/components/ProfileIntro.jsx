import { useLang } from '../i18n/context';

export default function ProfileIntro({ className }) {
  const { lang } = useLang();

  return (
    <p className={className}>
      {lang === 'th' ? (
        <>
          <span data-scroll-fade>สวัสดีครับ ผมชื่อ</span>{' '}
          <em data-scroll-fade>อัครวินท์ ต่ายแสง</em>{' '}
          <span className="nb" data-scroll-fade>ชื่อเล่น</span>{' '}
          <em data-scroll-fade>ธาม</em>{' '}
          <span data-scroll-fade>หรือจะเรียก</span>{' '}
          <em data-scroll-fade>นิรันด์</em>{' '}
          <span data-scroll-fade>ก็ได้ครับ ปัจจุบันกำลังศึกษาอยู่ระดับ</span>{' '}
          <strong data-scroll-fade>ปวส.</strong>{' '}
          <strong data-scroll-fade>สาขาเทคโนโลยีสารสนเทศ</strong>{' '}
          <span data-scroll-fade>ที่</span>{' '}
          <strong data-scroll-fade>วิทยาลัยเทคนิคกำแพงเพชร</strong>
        </>
      ) : (
        <>
          <span data-scroll-fade>Hi, I&apos;m</span>{' '}
          <em data-scroll-fade>Akarawin Tyesang</em>{' '}
          <span data-scroll-fade>— you can call me</span>{' '}
          <em data-scroll-fade>Time</em>{' '}
          <span data-scroll-fade>or</span>{' '}
          <em data-scroll-fade>Niland</em>
          <span data-scroll-fade>. I&apos;m currently studying for a</span>{' '}
          <strong data-scroll-fade>Higher Vocational Diploma</strong>{' '}
          <span data-scroll-fade>in</span>{' '}
          <strong data-scroll-fade>Information Technology</strong>{' '}
          <span data-scroll-fade>at</span>{' '}
          <strong data-scroll-fade>Kamphaeng Phet Technical College.</strong>
        </>
      )}
    </p>
  );
}
