import NextImage from "next/image";
import { pageMetadata } from "@/config/metadata";
import { PageHeader } from "@/components/page-header";
import { CtaBand } from "@/components/page-blocks";
import { card, container, sectionTitle } from "@/components/primitives";

export const metadata = pageMetadata({
	title: "Etiquetado y código del huevo",
	description: "Cómo leer el etiquetado del huevo: categoría, peso (S, M, L y XL) y el código con la forma de cría y el país de producción.",
	path: "/etiquetado-huevos/",
});

const categoryA = [
	"Una cáscara y cutícula: de forma normal, limpias e intactas",
	"Una cámara de aire: de altura fija no superior a 6 milímetros",
	"Una yema que sea claramente discernible, que se mueva solo levemente al girar el huevo",
	"La clara debe ser transparente y traslúcida",
	"El huevo no debe presentar materias u olores extraños",
	"El huevo no debe presentar desarrollo perceptible de gérmenes",
];

const weights = [
	{ size: "XL", weight: "más de 72 g" },
	{ size: "L", weight: "63-72 g" },
	{ size: "M", weight: "53-62 g" },
	{ size: "S", weight: "menos de 53 g" },
];

const code = [
	{ part: "Primer dígito", meaning: "Forma de cría de las gallinas" },
	{ part: "Dos letras siguientes", meaning: "Estado miembro de producción" },
	{ part: "Resto de dígitos", meaning: "Código único de la granja de producción" },
];

export default function EtiquetadoPage() {
	return (
		<>
			<PageHeader eyebrow="Guía" title="Etiquetado">
				<p>
					Los huevos se clasifican según distintos factores según el <a className="font-bold underline underline-offset-2" target="_blank" href="https://eur-lex.europa.eu/legal-content/ES/TXT/PDF/?uri=CELEX:32008R0589">Reglamento (CE) n.o 589/2008 relativo a las normas de comercialización de los huevos.</a>
				</p>
			</PageHeader>

			<section className={`${container} max-w-6xl py-14 lg:py-20`}>
				<h2 className={sectionTitle}>Categoría</h2>
				<p className="mt-4 max-w-prose text-brand-ink">
					Los huevos se pueden <span className="font-bold">clasificar</span> como <span className="font-bold">categoría A</span> o como <span className="font-bold">categoría B</span>.
				</p>
				<div className="mt-8 grid gap-6 lg:grid-cols-3">
					<article className={`${card} lg:col-span-2 border-t-4 border-brand-green`}>
						<h3 className="text-2xl font-bold">Categoría A</h3>
						<p className="mt-3 text-brand-ink">Los huevos de la categoría A deberán presentar las siguientes características:</p>
						<ul className="mt-4 space-y-2 text-brand-ink">
							{categoryA.map((item) => (
								<li key={item} className="flex gap-3">
									<span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-brand-orange" />
									{item}
								</li>
							))}
						</ul>
						<p className="mt-4 text-brand-ink">
							Los huevos de la <span className="font-bold">categoría A</span> no podrán lavarse o limpiarse antes ni después de su clasificación, y no deberán ser sometidos a ningún tratamiento de conservación ni refrigerados a menos de 5 °C.
						</p>
					</article>
					<article className={`${card} border-t-4 border-brand-orange`}>
						<h3 className="text-2xl font-bold">Categoría B</h3>
						<p className="mt-3 text-brand-ink">
							Los huevos de la <span className="font-bold">categoría B</span> son los huevos que no cumplen con los umbrales de calidad de los huevos de la categoría A, o son huevos de la categoría A que han sido degradados.
						</p>
					</article>
				</div>
				<p className="mt-8 max-w-prose text-brand-ink">
					Únicamente los <span className="font-bold">centros de embalaje</span> clasificarán y embalarán los huevos y etiquetarán sus <a className="font-bold underline underline-offset-2" target="_blank" href="https://eur-lex.europa.eu/legal-content/ES/ALL/?uri=LEGISSUM%3A4324376#keyterm_E0002">estuches*</a>. Los centros de embalaje deben disponer del <span className="font-bold">equipo adecuado</span> para clasificar y marcar los huevos. Los huevos se clasificarán, marcarán y embalarán <span className="font-bold">en los 10 días siguientes a su puesta</span>.
				</p>
			</section>

			<section className="bg-surface-peach">
				<div className={`${container} max-w-6xl py-14 lg:py-20`}>
					<h2 className={sectionTitle}>Peso</h2>
					<p className="mt-4 text-brand-ink">Los huevos de la categoría A se clasifican por peso:</p>
					<ul className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
						{weights.map((item) => (
							<li key={item.size} className={`${card} text-center`}>
								<span className="font-(family-name:--font-fraunces) text-4xl font-bold text-brand-green">{item.size}</span>
								<p className="mt-2 text-brand-ink">{item.weight}</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section className={`${container} max-w-6xl py-14 lg:py-20 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12`}>
				<div>
					<h2 className={sectionTitle}>Etiquetado</h2>
					<p className="mt-4 text-brand-ink">Los huevos irán etiquetados en su cáscara con un código que indicará:</p>
					<dl className="mt-6 space-y-4">
						{code.map((item) => (
							<div key={item.part} className="border-l-4 border-brand-orange pl-4">
								<dt className="font-bold text-brand-green">{item.part}</dt>
								<dd className="text-brand-ink">{item.meaning}</dd>
							</div>
						))}
					</dl>
				</div>
				<div className="relative mt-10 lg:mt-0 aspect-768/529 overflow-hidden rounded-2xl shadow-sm">
					<NextImage fill sizes="(min-width: 1024px) 540px, 100vw" src="/etiquetado_huevo.jpg" alt="Huevo con el código impreso en la cáscara y el significado de cada parte" className="object-cover" />
				</div>
			</section>

			<CtaBand
				title="Huevos frescos de categoría A"
				text="Nuestros huevos se venden siempre sin pasar por ningún tipo de refrigeración."
				href="/huevos/"
				label="Ver huevos"
			/>
		</>
	);
}
