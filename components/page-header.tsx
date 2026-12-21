import NextImage from "next/image";
import { container } from "./primitives";

type PageHeaderProps = {
	/** Short label above the title. */
	eyebrow?: string;
	title: string;
	/** Introduction shown under the title. */
	children?: React.ReactNode;
	image?: { src: string; alt: string };
};

/** Peach band that opens every inner page. */
export const PageHeader = ({ eyebrow, title, children, image }: PageHeaderProps) => (
	<div className="bg-surface-peach">
		<div className={`${container} max-w-6xl py-12 lg:py-16 ${image ? "lg:grid lg:grid-cols-2 lg:items-center lg:gap-12" : ""}`}>
			<div>
				{eyebrow && <p className="text-sm font-bold uppercase tracking-wider text-brand-red">{eyebrow}</p>}
				<h1 className="mt-2 text-4xl lg:text-5xl font-bold tracking-tight text-balance">{title}</h1>
				{children && <div className="mt-6 max-w-prose text-lg text-brand-ink space-y-4">{children}</div>}
			</div>
			{image && (
				<div className="relative mt-10 lg:mt-0 aspect-3/2 overflow-hidden rounded-2xl shadow-sm">
					<NextImage fill preload sizes="(min-width: 1024px) 540px, 100vw" src={image.src} alt={image.alt} className="object-cover" />
				</div>
			)}
		</div>
	</div>
);
