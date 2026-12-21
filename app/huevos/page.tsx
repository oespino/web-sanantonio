import NextImage from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/config/metadata";
import { PageHeader } from "@/components/page-header";
import { CtaBand } from "@/components/page-blocks";
import { card, chip, container, sectionTitle } from "@/components/primitives";

export const metadata = pageMetadata({
	title: "Huevos frescos en Gran Canaria",
	description: "Huevos frescos de categoría A recogidos a diario en Ingenio y repartidos por toda la isla. Bandejas para hostelería y estuches para tiendas.",
	path: "/huevos/",
});

const formats = [
	{
		name: "Bandejas",
		audience: "Hostelería",
		image: { src: "/formato-bandeja.jpg", alt: "Bandeja de cartón con huevos morenos sobre una mesa de madera" },
		facts: ["30 unidades: S, M y L", "20 unidades: XL"],
		paragraphs: [
			"Esta presentación es la más utilizada para la hostelería por su comodidad para el almacenamiento. Con el fin de ser respetuosos con el medio ambiente trabajamos con bandejas de celulosa o de plástico (en este caso retornables para su reutilización).",
			"Estas bandejas son fácilmente apilables permitiendo así hacer un uso eficiente del espacio de almacenamiento de las cocinas así como su transporte.",
			"Las bandejas serán de 30 unidades para los huevos de tamaño S, M y L, o de 20 unidades para los de tamaño XL.",
		],
	},
	{
		name: "Estuches",
		audience: "Supermercados y tiendas",
		image: { src: "/formato-estuche.jpg", alt: "Estuches de cartón de 6 huevos, abiertos y vistos desde arriba" },
		facts: ["6 o 10 unidades", "Tamaño M"],
		paragraphs: [
			"Es el usado para supermercados y tiendas de alimentación en general. Su material está basado en celulosa y se presentan en formato de 6 unidades o de 10 unidades. Los huevos que empaquetamos en este tipo de embalaje es de tamaño M.",
		],
	},
];

export default function HuevosPage() {
	return (
		<>
			<PageHeader
				eyebrow="Huevos frescos de categoría A"
				title="Huevos"
				image={{ src: "/huevos-sombrero.jpg", alt: "Huevos morenos recién recogidos dentro de un sombrero de paja" }}
			>
				<p>
					En nuestra empresa disponemos de dos instalaciones ganaderas avícolas destinadas a la producción de huevos de gallinas. Los huevos son recogidos diariamente y envasados en distintos embalajes según la necesidad de nuestros clientes.
				</p>
				<p>
					Los huevos son vendidos siempre sin pasar por ningún tipo de refrigeración por lo que son de categoría A. Si quieres saber más sobre la categorización y etiquetado de los huevos en la Unión Europea <Link className="font-bold underline underline-offset-2" href="/etiquetado-huevos/">pulsa aquí</Link>.
				</p>
			</PageHeader>

			<section className={`${container} max-w-6xl py-14 lg:py-20`}>
				<h2 className={sectionTitle}>Formatos</h2>
				<div className="mt-8 grid gap-8 lg:grid-cols-2">
					{formats.map((format) => (
						<article key={format.name} className={card}>
							<div className="relative aspect-3/2 overflow-hidden rounded-xl">
								<NextImage fill sizes="(min-width: 1024px) 480px, 100vw" src={format.image.src} alt={format.image.alt} className="object-cover" />
							</div>
							<div className="mt-6">
								<p className="text-sm font-bold uppercase tracking-wider text-brand-red">{format.audience}</p>
								<h3 className="mt-1 text-2xl font-bold">{format.name}</h3>
								<ul className="mt-4 flex flex-wrap gap-2">
									{format.facts.map((fact) => (
										<li key={fact} className={chip}>{fact}</li>
									))}
								</ul>
								<div className="mt-4 space-y-3 text-brand-ink">
									{format.paragraphs.map((paragraph) => (
										<p key={paragraph}>{paragraph}</p>
									))}
								</div>
							</div>
						</article>
					))}
				</div>
			</section>

			<CtaBand
				title="¿Necesitas huevos para tu negocio?"
				text="Recogemos y repartimos nuestra producción diariamente por toda la isla."
			/>
		</>
	);
}
