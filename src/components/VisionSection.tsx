'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { Lang } from '../data/wingxData';
import { useScrollReveal } from '../hooks/useMotion';
import './Sections.css';

const stages = [
  {
    image: 'station-hub.jpg',
    vi: ['Nhận hàng tại trạm', 'Một cửa hàng cần gửi gấp linh kiện ra đảo. Nhân viên cân kiện, niêm phong và gắn mã để cả hai trạm cùng theo dõi.', 'Trạm gửi · Cần Giờ'],
    en: ['Check in a parcel', 'A shop needs to send a spare part to the island. Staff weigh and seal the parcel and assign a code both stations can track.', 'Origin · Can Gio'],
  },
  {
    image: 'hero-uav.jpg',
    vi: ['Ghép đơn và duyệt chuyến', 'Phần mềm ghép các kiện cùng hạn giao, kiểm tra tải và thời tiết. UAV chỉ cất cánh khi người điều phối phê duyệt.', 'Chặng bay · Khoảng 10 km'],
    en: ['Plan and clear the flight', 'WingX matches parcels with similar deadlines and checks weight and weather. An operator must approve takeoff.', 'Crossing · About 10 km'],
  },
  {
    image: 'mission-coastal.jpg',
    vi: ['Bàn giao và ghép chiều về', 'Trạm đảo đối chiếu mã trước khi giao linh kiện. Hệ thống tìm đơn gửi về đất liền để tận dụng chuyến quay lại.', 'Trạm nhận · Thạnh An'],
    en: ['Hand over and plan the return', 'Island staff check the code before handing over the part. WingX finds mainland-bound parcels for the return trip.', 'Destination · Thanh An'],
  },
];

export function VisionSection({ lang, onOpenHub }: { lang: Lang; onOpenHub: () => void }) {
  const vi = lang === 'vi';
  const [step, setStep] = useState(0);
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  return (
    <section id="vision" className="wx-section">
      <div ref={ref} className={'container wx-vision-grid reveal ' + (visible ? 'in' : '')}>
        <div className="wx-vision-copy">
          <div className="eyebrow">{vi ? '01 / Dự án WingX' : '01 / The WingX project'}</div>
          <h2 className="wx-sec-title">{vi ? 'Một kiện hàng ra đảo như thế nào?' : 'How does a parcel reach the island?'}</h2>
          <p className="wx-sec-sub">{vi
            ? 'Khi lỡ chuyến đò, một kiện hàng nhỏ có thể phải chờ nhiều giờ. WingX đang khảo sát tuyến Cần Giờ – Thạnh An để thử nghiệm một lựa chọn giao nhanh bằng UAV.'
            : 'Missing a ferry can mean hours of waiting. WingX is studying the Can Gio – Thanh An route to explore express drone delivery for small parcels.'}</p>
          <div className="wx-steps">
            {stages.map((stage, i) => (
              <div key={stage.image}>
                <button aria-expanded={step === i} aria-disabled={step === i} aria-controls={'step-'+i}
                  onClick={() => setStep(i)}>
                  <span className="mono">0{i+1}</span>{stage[lang][0]}
                  {i === step ? <Minus /> : <Plus />}
                </button>
                <div id={'step-'+i} aria-hidden={step !== i}><p>{stage[lang][1]}</p></div>
              </div>
            ))}
          </div>
          <button className="wx-vision-cta" onClick={onOpenHub}>
            {vi ? 'Thử điều phối chuyến bay' : 'Try dispatching a flight'} <ArrowUpRight size={20} />
          </button>
        </div>
        <figure className="wx-vm-frame">
          {stages.map((stage,i) => (
            <Image key={stage.image} src={'/images/'+stage.image} fill alt="" sizes="(max-width: 920px) 100vw, 50vw"
              className={step === i ? 'selected' : ''} />
          ))}
          <figcaption key={step}>{stages[step][lang][2]}</figcaption>
        </figure>
      </div>
    </section>
  );
}
