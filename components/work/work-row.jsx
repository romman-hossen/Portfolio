import Link from "next/link";
import Image from "next/image";

/**
 * One row of the table of contents: index · title · stack · year.
 * On touch screens a small thumbnail sits on the right; the whole row is the link.
 */
export function WorkRow({ item, onEnter, onLeave, onFocus }) {
  return (
    <li data-row="" className="relative">
      <Link
        prefetch
        href={item.href}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        onFocus={onFocus}
        onBlur={onLeave}
        className="work-row group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-4 gap-y-2 py-6 outline-offset-[-2px] md:grid-cols-12 md:gap-x-6 md:py-9"
      >
        <span className="font-mono text-mono text-quiet tabular md:col-span-1">{item.n}</span>

        <span className="col-span-2 col-start-1 row-start-2 text-row font-bold transition-transform duration-(--dur-ui) ease-settle group-hover:translate-x-3 group-focus-visible:translate-x-3 md:col-span-6 md:col-start-2 md:row-start-1">
          {item.title}
          <span className="sr-only">. {item.summary}</span>
        </span>

        <span className="col-span-2 col-start-1 row-start-3 font-mono text-mono text-muted md:col-span-4 md:col-start-8 md:row-start-1">
          {item.stack.join(" · ")}
        </span>

        <span className="col-start-3 row-start-1 text-right font-mono text-mono text-quiet tabular md:col-span-1 md:col-start-12">
          {item.year}
        </span>

        <Image
          src={item.image.src}
          width={item.image.width}
          height={item.image.height}
          alt=""
          sizes="6rem"
          loading="lazy"
          className="col-start-3 row-span-2 row-start-2 hidden aspect-4/3 w-24 self-center border border-line object-cover pointer-coarse:block md:hidden"
        />
      </Link>
      <span aria-hidden="true" data-rule="" className="absolute inset-x-0 bottom-0 h-px origin-left bg-line-strong" />
    </li>
  );
}
