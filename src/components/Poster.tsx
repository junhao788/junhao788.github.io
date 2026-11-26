import { label } from '@/lib/poster';

type Corners = { tl?: React.ReactNode; tr?: React.ReactNode; bl?: React.ReactNode; br?: React.ReactNode };

/**
 * A framed poster on the black page, matching the tunnel hero:
 * grey paper, thick black border, and small wide labels pinned to the four corners.
 */
export default function Poster({
  id,
  labelledBy,
  corners,
  className = '',
  children,
}: {
  id?: string;
  labelledBy?: string;
  corners: Corners;
  className?: string;
  children: React.ReactNode;
}) {
  const corner = `${label} pointer-events-none absolute z-10 text-[0.62rem] sm:text-[0.7rem]`;
  return (
    <section id={id} aria-labelledby={labelledBy} className="bg-black p-2 sm:p-4">
      <div className={`relative overflow-hidden rounded-[20px] border-2 border-black bg-[#ececec] text-black sm:rounded-[30px] ${className}`}>
        {corners.tl && <div className={`${corner} left-4 top-3.5 sm:left-6 sm:top-5`}>{corners.tl}</div>}
        {corners.tr && <div className={`${corner} right-4 top-3.5 text-right sm:right-6 sm:top-5`}>{corners.tr}</div>}
        {corners.bl && <div className={`${corner} bottom-3.5 left-4 sm:bottom-5 sm:left-6`}>{corners.bl}</div>}
        {corners.br && <div className={`${corner} bottom-3.5 right-4 text-right sm:bottom-5 sm:right-6`}>{corners.br}</div>}
        {children}
      </div>
    </section>
  );
}
