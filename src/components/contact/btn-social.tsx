import { SquareArrowOutUpRight } from "lucide-react";
import type { PropsWithChildren } from "react";

export default function BtnSocial({
  children,
  url,
}: {
  url: string;
} & PropsWithChildren) {
  return (
    <a
      href={url}
      className="rounded-full p-1 pr-5 bg-white/5 w-fit flex gap-2.5 items-center"
    >
      <div className="bg-black/80 rounded-full size-9 flex justify-center items-center">
        <SquareArrowOutUpRight className="text-white size-5" />
      </div>
      <p className="text-white text-lg font-normal">{children}</p>
    </a>
  );
}
