import { BusFront, CarFront, MonitorPlay } from 'lucide-react';
import type { Language, StudioTemplate } from '../../types';

export function Thumbnail({ template, lang }: { template: StudioTemplate; lang: Language }) {
  return (
    <div aria-hidden="true" className="mt-3 grid grid-cols-[1.2fr_1fr] items-center gap-2 rounded-xl border border-emerald-950/10 bg-white p-3 text-[#056839]">
      <div className="min-w-0 text-lg leading-none font-black tracking-tighter sm:text-xl">
        CIRCLE M<br />CM Media
        <div className="mt-2 inline-block bg-[#056839] px-1.5 py-1 text-[10px] font-bold tracking-normal text-[#eaff45]">
          {template.badge[lang]}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-1 text-white">
        <div className="col-span-2 grid h-10 place-items-center rounded-lg bg-[#056839]"><MonitorPlay className="h-5 w-5" /></div>
        <div className="grid h-7 place-items-center rounded-md bg-[#056839]"><BusFront className="h-4 w-4" /></div>
        <div className="grid h-7 place-items-center rounded-md bg-[#056839]"><CarFront className="h-4 w-4" /></div>
      </div>
    </div>
  );
}
