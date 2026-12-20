import { pageMetadata } from "@/config/metadata";
import { PageHeader } from "@/components/page-header";
import { CtaBand, Stats } from "@/components/page-blocks";
import { container } from "@/components/primitives";

export const metadata = pageMetadata({
	title: "Sobre nosotros",
	description: "Empresa avícola familiar de Ingenio, Gran Canaria, con más de 45 años de experiencia. Criamos nuestras propias pollitas y repartimos huevos a negocios.",
	path: "/sobre-nosotros/",
});

const topics = [
	{
		title: "Nuestra filosofía",
		text: "Somos una empresa avícola familiar que comenzó en los años 70 con un pequeño lote de gallinas en el sureste de la isla. Desde entonces, y hasta ahora, dos generaciones más tarde, nuestra filosofía ha sido siempre la de producir un producto de calidad que llegue en perfectas condiciones de frescura al cliente.",
	},
	{
		title: "Todo el ciclo en casa",
		text: "Siempre hemos criado nuestras propias pollitas, desde que se reciben con un día de edad hasta que se acaba su ciclo productivo. Esto hace que podamos llevar un control de calidad a lo largo de toda la vida de la gallina, que nos permite conseguir un producto de calidad.",
	},
	{
		title: "Nuestras instalaciones",
		text: "Actualmente disponemos de dos instalaciones en Ingenio, Gran\u00a0Canaria, ambas con naves de recría y de puesta. Con el paso de los años hemos actualizado nuestros equipos de automatismo, para estar al día con las nuevas tecnologías, permitiendo cada vez más un control más minucioso y exhaustivo del producto, en su producción, recogida, empaquetado y transporte al destinatario final.",
	},
	{
		title: "Seguridad alimentaria",
		text: "Tanto nosotros como nuestro personal cuenta con las cualidades necesarias para garantizar un control de calidad del huevo y la seguridad alimentaria del mismo, desde su producción hasta su venta en cualquiera de los canales de los que disponemos.",
	},
	{
		title: "Dónde vendemos",
		text: "Nuestro producto lo vendemos directamente en las instalaciones, a distribuidores independientes y directamente en el mercado, haciendo reparto directo a los negocios que lo necesiten.",
	},
];

export default function AboutPage() {
	return (
		<>
			<PageHeader eyebrow="Empresa familiar" title="Sobre nosotros">
				<p>Somos una empresa familiar con más de 45 años de experiencia en el sector.</p>
			</PageHeader>

			<section className={`${container} max-w-6xl py-14 lg:py-20`}>
				<Stats
					items={[
						{ value: "Años 70", label: "empezamos con un pequeño lote de gallinas" },
						{ value: "+45 años", label: "de experiencia en el sector" },
						{ value: "2 generaciones", label: "de empresa familiar" },
						{ value: "2", label: "instalaciones en Ingenio" },
					]}
				/>
				<div className="mt-14 divide-y divide-brand-green/15">
					{topics.map((topic) => (
						<div key={topic.title} className="py-8 lg:grid lg:grid-cols-3 lg:gap-12">
							<h2 className="text-2xl font-bold tracking-tight">{topic.title}</h2>
							<p className="mt-3 lg:mt-0 lg:col-span-2 text-brand-ink">{topic.text}</p>
						</div>
					))}
				</div>
			</section>

			<CtaBand
				title="Ven a conocernos"
				text="Tenemos dos instalaciones en Ingenio. Atendemos de lunes a viernes de 08:00 a 13:00 y los sábados de 08:00 a 10:00."
			/>
		</>
	);
}
