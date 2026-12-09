import './TornCollage.css';

/*
  รูปแบบกระดาษฉีก (Torn Paper Collage)
  - src / alt : รูปที่จะแสดง
  - label     : ข้อความเล็กบนโน้ต (เช่น No.101)
  - name      : ข้อความหลักบนโน้ต
  - position  : object-position ของรูป
*/
const TornCollage = ({ src, alt, label = 'No.101', name, position = '40% 40%', className = '' }) => (
  <div className={`collage ${className}`.trim()} data-scroll-fade>
    <div className="collage-paper collage-paper--back" aria-hidden="true">
      <div />
    </div>

    <div className="collage-paper collage-paper--front">
      <div className="collage-sheet">
        <div className="collage-img">
          <img src={src} alt={alt} className="grayscale" style={{ objectPosition: position }} />
        </div>
      </div>
    </div>

    <span className="collage-tape collage-tape--top" aria-hidden="true" />
    <span className="collage-tape collage-tape--bottom" aria-hidden="true" />

    {name && (
      <div className="collage-note" aria-hidden="true">
        <div>
          <span>{label}</span>
          {name}
        </div>
      </div>
    )}
  </div>
);

export default TornCollage;
