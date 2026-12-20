import { Link } from "@heroui/link";
import { button as buttonStyles } from "@heroui/theme";
import { pageMetadata } from "@/config/metadata";
import { EmailLogo, PhoneLogo, ScheduleLogo } from "@/components/icons";
import { PageHeader } from "@/components/page-header";
import { card, container, sectionTitle } from "@/components/primitives";

export const metadata = pageMetadata({
	title: "Contacto y ubicación",
	description: "Teléfono, correo y mapa de las dos instalaciones de Granja Avícola San Antonio en Ingenio, Gran Canaria. Atendemos de lunes a sábado.",
	path: "/contacto/",
});

const locations = [
	{
		name: "La Montañeta",
		address: ["Cam. Viejo Al Carrizal, S/N", "35250 Ingenio", "Las Palmas"],
		mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3525.594128632325!2d-15.429882323973214!3d27.914425916326774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc4098935b909677%3A0x20f387b0e92823a2!2sGranja%20Av%C3%ADcola%20San%20Antonio%20C.B.!5e0!3m2!1ses!2ses!4v1707764070228!5m2!1ses!2ses",
		directionsHref: "https://maps.app.goo.gl/sc3rvoxqGbJwhdA48",
	},
	{
		name: "Los Moriscos",
		address: ["Los Moriscos, S/N", "35259 Ingenio", "Las Palmas"],
		mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3524.843232161968!2d-15.410359323972626!3d27.93745081530395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc4099cf451e2ffb%3A0xf365021cf0ec692f!2sGranja%20Av%C3%ADcola%20San%20Antonio%20C.B.%20-%20Los%20Moriscos!5e0!3m2!1ses!2ses!4v1707765829789!5m2!1ses!2ses",
		directionsHref: "https://maps.app.goo.gl/76N4NDxubRveRH359",
	},
];

const channels = [
	{ icon: PhoneLogo, label: "Teléfono", lines: ["(+34) 928781329"], href: "tel:+34928781329" },
	{ icon: EmailLogo, label: "Correo", lines: ["info@avicolasanantonio.com"], href: "mailto:info@avicolasanantonio.com" },
	{ icon: ScheduleLogo, label: "Horario", lines: ["Lunes a Viernes: 08:00 - 13:00", "Sábados: 08:00 - 10:00"] },
];

export default function ContactPage() {
	return (
		<>
			<PageHeader eyebrow="Contacto" title="Contacta con nosotros">
				<p>
					Si tienes alguna duda sobre nuestros servicios puedes ponerte en contacto con nosotros en el teléfono <Link href="tel:+34928781329" underline="always" className="text-brand-green font-bold">(+34) 928781329</Link> o envíanos un email a <Link href="mailto:info@avicolasanantonio.com" underline="always" className="text-brand-green font-bold">info@avicolasanantonio.com</Link>.
				</p>
			</PageHeader>

			<section className={`${container} max-w-6xl py-14 lg:py-20`}>
				<ul className="grid gap-6 md:grid-cols-3">
					{channels.map(({ icon: Icon, label, lines, href }) => (
						<li key={label} className={`${card} flex gap-4`}>
							<span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-peach text-brand-orange">
								<Icon />
							</span>
							<div>
								<p className="text-sm font-bold uppercase tracking-wider text-brand-red">{label}</p>
								{lines.map((line) =>
									href ? (
										<a key={line} href={href} className="mt-1 block font-bold text-brand-green underline-offset-2 hover:underline break-all">{line}</a>
									) : (
										<p key={line} className="mt-1 font-bold text-brand-green">{line}</p>
									)
								)}
							</div>
						</li>
					))}
				</ul>

				<h2 className={`${sectionTitle} mt-16`}>Nuestras instalaciones</h2>
				<p className="mt-4 max-w-prose text-brand-ink">
					También puedes venir a visitarnos en nuestro horario comercial (Lunes a Viernes de 08:00 a 13:00 y Sábados de 08:00 a 10:00) a nuestras instalaciones. Ambas se encuentran en Ingenio.
				</p>
				<div className="mt-8 grid gap-8 lg:grid-cols-2">
					{locations.map((location) => (
						<article key={location.name} className={`${card} p-0 overflow-hidden`}>
							<iframe src={location.mapSrc} title={`Mapa de ${location.name}`}
								width="100%" height="320" className="block" style={{ border: 0 }} allowFullScreen={false} loading="lazy" referrerPolicy="no-referrer-when-downgrade">
							</iframe>
							<div className="p-6 sm:flex sm:items-end sm:justify-between sm:gap-4">
								<div>
									<h3 className="text-2xl font-bold">{location.name}</h3>
									<address className="mt-2 not-italic text-brand-ink">
										{location.address.map((line) => (
											<div key={line}>{line}</div>
										))}
									</address>
								</div>
								<Link
									isExternal
									href={location.directionsHref}
									className={buttonStyles({ radius: "sm", variant: "flat", class: "text-white bg-brand-red px-8 py-6 mt-6 sm:mt-0 font-bold uppercase shrink-0" })}
								>
									Cómo llegar
								</Link>
							</div>
						</article>
					))}
				</div>
			</section>
		</>
	);
}
