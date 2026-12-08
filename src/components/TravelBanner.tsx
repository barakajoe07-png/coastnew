type TravelBannerProps = {
  destination: string;
  image: string;
  variant: 'yellow' | 'green';
};

export default function TravelBanner({ destination, image, variant }: TravelBannerProps) {
  const palette = variant === 'yellow'
    ? {
        background: 'from-[#facc15] via-[#f59e0b] to-[#eab308]',
        title: 'text-[#8b1111]',
        button: 'bg-[#d71920] hover:bg-[#b9151b]',
      }
    : {
        background: 'from-[#b7d72c] via-[#8ebc1d] to-[#6a9d1b]',
        title: 'text-[#183e22]',
        button: 'bg-[#d71920] hover:bg-[#b9151b]',
      };

  return (
    <div className={'relative h-[120px] md:h-[104px] overflow-hidden rounded-lg bg-gradient-to-r ' + palette.background + ' shadow-[0_2px_8px_rgba(34,55,140,0.12)]'}>
      <img
        src={image}
        alt={'Coastbus Coach travelling to ' + destination}
        className="absolute inset-0 h-full w-full object-cover opacity-60 mix-blend-multiply"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-black/10" />

      <div className="absolute inset-0 flex flex-col justify-between p-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <img src="/coastbus-logo.png" alt="Coastbus" className="h-5 w-14 object-contain" />
            <div className="flex flex-col leading-none">
              <span className={'text-[8px] font-black uppercase tracking-wide ' + palette.title}>COASTBUS</span>
              <span className="text-[5px] font-extrabold tracking-tight text-[#4a3a17]">COACH KENYA</span>
            </div>
          </div>
          <span className={'text-[7px] font-extrabold ' + palette.title}>Buy your travel tickets hustle free</span>
        </div>

        <div className="flex items-end justify-between gap-2">
          <div className={'border-l-2 border-t-2 border-white/90 rounded-tl-lg pl-1.5 pt-1 ' + palette.title}>
            <h3 className="text-[16px] font-black uppercase leading-none tracking-tight">TRAVEL TO {destination}</h3>
          </div>
          <a
            href={'https://wa.me/254184713082?text=Hello%20Coastbus,%20I%20want%20to%20book%20a%20ticket%20to%20' + encodeURIComponent(destination)}
            target="_blank"
            rel="noreferrer"
            className={'shrink-0 rounded-full px-2.5 py-1 text-[6px] font-extrabold uppercase tracking-wide text-white shadow-sm transition-colors ' + palette.button}
          >
            BOOK YOUR TICKET
          </a>
        </div>
      </div>
    </div>
  );
}
