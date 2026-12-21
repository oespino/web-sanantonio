import { ExternalLinkLogo } from "@/components/icons";
import { pageMetadata } from "@/config/metadata";
import { PageHeader } from "@/components/page-header";
import { CtaBand, Stats } from "@/components/page-blocks";
import { card, container, sectionTitle } from "@/components/primitives";

export const metadata = pageMetadata({
	title: "Cría y venta de gallinas ponedoras",
	description: "Más de 45 años criando gallinas ponedoras en Ingenio, Gran Canaria. Pollitas de 1 día hasta los 3-4 meses para explotaciones, tiendas y particulares.",
	path: "/gallinas/",
});

const factors = [
	{
		name: "Alojamiento",
		text: "Respetar el espacio mínimo necesario de cada animal es fundamental, al igual que disponer de un fácil acceso al agua y la alimentación. En el sistema de batería lo más importante es el evitar que la pollita este en contacto con su propia gallinaza (excrementos), pues es una de los principales focos de infecciones y enfermedades.",
	},
	{
		name: "Bebida",
		text: "El control de la calidad del agua también es fundamental, al igual que la presión de la instalación, suficiente para que las tetinas puedan moverse con facilidad y el agua fluya naturalmente.",
	},
	{
		name: "Alimentación",
		text: "Es muy importante, sobre todo en las primeras semanas de cría, pues es cuando la pollita más rápido crece y más nutrientes necesita. El control de la composición y el estado del alimento se controla en cada entrada de pienso.",
	},
	{
		name: "Temperatura",
		text: "La pollita es un animal que necesita, para su correcto desarrollo, seguir un plan de temperatura, que normalmente, empieza a una temperatura elevada y va disminuyendo gradualmente a partir de la primera semana. Para esto es importante tener un control de la temperatura general en las instalaciones, y contar con sistemas automáticos que mantengan una temperatura lo más constante posible.",
	},
	{
		name: "Humedad",
		text: "La humedad relativa es un dato importante, pues a mayor humedad, menos temperatura es necesaria para un correcto desarrollo, y aquí en las islas, disponemos de unas humedades relativas muy altas, con lo que podríamos reducir la temperatura entre 3 y 4 grados.",
	},
];

const suppliers = [
	{
		name: "Ibertec",
		href: "http://www.ibertec.es/",
		breeds: [
			{
				name: "Lohmann LSL-Classic",
				paragraphs: ["Se trata de una de las gallinas ponedoras más rentable y productivas que hay en el mercado. Produce una gran cantidad de huevos de color blanco con un consumo de pienso muy ajustado. Gallina ideal para todos los sistemas de producción."],
			},
			{
				name: "Lohmann BROWN-Classic",
				paragraphs: ["Se trata de una excelente gallina ponedora de huevo moreno que se caracteriza por su gran porcentaje de puesta, extraordinaria persistencia de puesta junto con un color de huevo y una calidad de cáscara incomparable. Además, esta gallina, se adapta a todos los sistemas de producción."],
			},
		],
	},
	{
		name: "Avigan Terralta",
		href: "https://www.avigan.es/",
		breeds: [
			{
				name: "Hy-Line Brown",
				paragraphs: [
					"Productora Prolífica, Huevos Color Marrón Oscuro, Ponedora Resistente",
					"La Hy-Line Brown es una de las ponedoras de huevo marrón más balanceada del mundo. Produce más de 355 huevos color marrón oscuro hasta las 80 semanas, tiene buen pico de producción y comienza a poner temprano con un tamaño del huevo óptimo. Estas características combinadas con una eficiencia alimenticia sin igual, con la mejor calidad interior del huevo en el mercado y con una excelente viabilidad le dan a la Hy-Line Brown el balance perfecto, lo que significa mayores ganancias para el productor avícola.",
				],
			},
			{
				name: "Hy-Line W-36",
				paragraphs: [
					"Eficiente, Alto Rendimiento… Más Huevos en el Cartón",
					"La Hy-Line W-36 es una de las ponedoras más eficientes del mundo con una viabilidad excelente. La Hy-Line W-36 pone docenas de huevos de la más alta calidad, con cáscaras resistentes y con un consumo alimenticio mínimo. Con un contenido de sólidos sin igual, es una de las aves preferidas por los clientes procesadores de huevo. La Hy-Line W-36 es fiable y genera utilidades máximas para el productor de huevo.",
				],
			},
		],
	},
];

export default function GallinasPage() {
	return (
		<>
			<PageHeader
				eyebrow="Cría de gallinas ponedoras"
				title="Gallinas"
				image={{ src: "/gallinas-granja.jpg", alt: "Gallinas ponedoras de plumaje marrón junto a los bebederos de la nave" }}
			>
				<p>Más de 45 años criando nuestras propias gallinas, y más de 20 años criando para el resto del sector avícola.</p>
			</PageHeader>

			<section className={`${container} max-w-6xl py-14 lg:py-20`}>
				<Stats
					items={[
						{ value: "+45 años", label: "criando nuestras propias gallinas" },
						{ value: "+20 años", label: "criando para el sector avícola" },
						{ value: "2", label: "instalaciones de cría" },
						{ value: "3-4 meses", label: "de cría, desde pollitos de 1 día" },
					]}
				/>
				<div className="mt-14 lg:grid lg:grid-cols-3 lg:gap-12">
					<h2 className={sectionTitle}>Nuestra forma de criar</h2>
					<div className="mt-6 lg:mt-0 lg:col-span-2 space-y-4 text-brand-ink">
						<p>
							Comenzamos criando los pollitos de nuestros propios lotes hace más de 45 años. Criando en suelo y lotes pequeños. Con los años nos hemos ido adaptando a las necesidades del sector y aumentando nuestra capacidad de cría, así como adaptando nuestras instalaciones a las nuevas tecnologías y sistemas de crianza.
						</p>
						<p>
							Actualmente nuestra empresa cuenta con dos instalaciones para la cría de gallinas ponedoras. Ambas en el sistema de batería adaptado a la Directiva 1999/74/CE, y al posterior RD 3/2002, de 11 de enero, por el que se establecen las normas mínimas de protección de las gallinas ponedoras.
						</p>
						<p>
							Nuestra mayor preocupación es la seguridad sanitaria, es por ello que seguimos constantemente mejorando los sistemas de cría y control sanitario de las instalaciones, así como adaptando los programas de vacunación a las necesidades del sector.
						</p>
					</div>
				</div>
			</section>

			<section className="bg-surface-peach">
				<div className={`${container} max-w-6xl py-14 lg:py-20`}>
					<h2 className={sectionTitle}>Claves de una buena cría</h2>
					<p className="mt-4 max-w-prose text-brand-ink">
						Para que una cría sea correcta hay muchos factores a tener en cuenta, pero los más importantes son los siguientes:
					</p>
					<ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{factors.map((factor, index) => (
							<li key={factor.name} className={`${card} border-t-4 border-brand-orange`}>
								<span className="text-sm font-bold text-brand-red">{String(index + 1).padStart(2, "0")}</span>
								<h3 className="mt-1 text-xl font-bold">{factor.name}</h3>
								<p className="mt-3 text-brand-ink">{factor.text}</p>
							</li>
						))}
					</ol>
				</div>
			</section>

			<section className={`${container} max-w-6xl py-14 lg:py-20`}>
				<h2 className={sectionTitle}>Qué le podemos ofrecer</h2>
				<div className="mt-4 max-w-prose space-y-4 text-brand-ink">
					<p>
						Nos dedicamos a la cría de pollitos de 1 día de edad hasta los 3 o 4 meses de vida. Las pollitas llevan un riguroso control de calidad en cuanto a pesaje, consumo y programa de vacunas, para finalizar la cría con lotes de animales en buen estado y preparados para la entrada en granja y su posterior inicio de puesta.
					</p>
					<p>Tenemos distintos proveedores de pollitos, y, por tanto, trabajamos con distintas estirpes:</p>
				</div>
				<div className="mt-8 grid gap-8 lg:grid-cols-2">
					{suppliers.map((supplier) => (
						<article key={supplier.name} className={card}>
							<h3 className="text-2xl font-bold">
								<a target="_blank" rel="noopener noreferrer" href={supplier.href} className="underline underline-offset-4">
									{supplier.name} <ExternalLinkLogo className="inline" />
								</a>
							</h3>
							{supplier.breeds.map((breed) => (
								<div key={breed.name} className="mt-6 border-t border-brand-green/15 pt-5">
									<h4 className="text-lg font-bold text-brand-green">{breed.name}</h4>
									<div className="mt-2 space-y-3 text-brand-ink">
										{breed.paragraphs.map((paragraph) => (
											<p key={paragraph}>{paragraph}</p>
										))}
									</div>
								</div>
							))}
						</article>
					))}
				</div>
			</section>

			<CtaBand
				title="¿Buscas pollitas para tu granja?"
				text="Criamos para otras explotaciones ganaderas bajo encargo. También vendemos al por menor a particulares, tiendas y pequeñas granjas."
			/>
		</>
	);
}
