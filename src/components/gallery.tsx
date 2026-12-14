import type { Screenshot } from "@/types/portfolio";
import { ScreenshotFrame } from "./project-visual";

export function Gallery({ screenshots }: { screenshots: Screenshot[] }) {
  return (
    <div className="screenshot-grid grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[28px] mt-[30px] [&_figure]:m-0">
      {screenshots.map((screenshot, index) => (
        <figure key={`${screenshot.src}-${index}`}>
          <div className="screenshot-preview bg-[#f0f3f8] [border:1px_solid_#e2e6ec] w-full [padding:35px_25px] flex flex-col items-center rounded-[8px] [&_.device-mobile]:h-[420px] [&_.device-mobile]:max-w-full">
            <ScreenshotFrame screenshot={screenshot} />
          </div>
          <figcaption>{screenshot.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
