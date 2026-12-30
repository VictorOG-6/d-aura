import { ANNOUNCEMENT } from "@/lib/site";

export function AnnouncementBar() {
  return (
    <div className="bg-daura-burgundy px-4 py-2 text-center text-[10px] font-medium tracking-[0.12em] text-white uppercase sm:text-[11px]">
      {ANNOUNCEMENT}
    </div>
  );
}