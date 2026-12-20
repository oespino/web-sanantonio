import { Link } from "@heroui/link";
import { button as buttonStyles } from "@heroui/theme";
import { container } from "./primitives";

type Stat = { value: string; label: string };

/** Row of highlighted figures. */
export const Stats = ({ items }: { items: Stat[] }) => (
	<dl className="grid grid-cols-2 lg:grid-cols-4 gap-4">
		{items.map((item) => (
			<div key={item.label} className="flex flex-col-reverse rounded-2xl bg-white p-5 ring-1 ring-brand-green/10 shadow-sm">
				<dt className="mt-1 text-sm text-brand-ink">{item.label}</dt>
				<dd className="font-(family-name:--font-fraunces) text-2xl lg:text-3xl font-bold text-brand-green">{item.value}</dd>
			</div>
		))}
	</dl>
);

type CtaBandProps = {
	title: string;
	text: string;
	href?: string;
	label?: string;
};

/** Green band that closes a page with a call to action. */
export const CtaBand = ({ title, text, href = "/contacto/", label = "Contacta con nosotros" }: CtaBandProps) => (
	<section className="bg-brand-green text-white">
		<div className={`${container} max-w-3xl py-14 text-center`}>
			<h2 className="text-3xl font-bold tracking-tight text-white text-balance">{title}</h2>
			<p className="mt-4 text-lg">{text}</p>
			<div className="mt-8 flex flex-wrap items-center justify-center gap-4">
				<Link href={href} className={buttonStyles({ radius: "sm", variant: "flat", class: "bg-white text-brand-green px-10 py-6 font-bold uppercase" })}>
					{label}
				</Link>
				<Link href="tel:+34928781329" className={buttonStyles({ radius: "sm", variant: "bordered", class: "border-white text-white px-8 py-6 font-bold" })}>
					Llámanos: (+34) 928781329
				</Link>
			</div>
		</div>
	</section>
);
