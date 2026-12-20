import { Link } from "@heroui/link";
import { EmailLogo, PhoneLogo, ScheduleLogo } from "./icons";
import NextImage from "next/image";

export const Footer = () => {
    return (
        <footer className="bg-brand-green-dark text-white font-bold">
            <section className="w-full flex items-center justify-center py-3">
                <div className="max-w-6xl lg:flex items-center justify-center">
                    <div className="grow min-w-80 px-12">
                        <div className="flex m-4 items-center align-middle">
                            <div className="mx-4 text-brand-orange">
                                <ScheduleLogo />
                            </div>
                            <div>
                                <div>Lunes a Viernes</div>
                                <div>08:00 - 13:00</div>
                                <div>Sábados</div>
                                <div>08:00 - 10:00</div>
                            </div>
                        </div>
                        <div className="flex m-4 items-center align-middle">
                            <div className="mx-4 text-brand-orange">
                                <PhoneLogo />
                            </div>
                            <div>
                                <div>
                                    <a target="_blank" href="tel:+34928781329">(+34) 928781329</a>
                                </div>
                            </div>
                        </div>
                        <div className="flex m-4 items-center align-middle">
                            <div className="mx-4 text-brand-orange">
                                <EmailLogo />
                            </div>
                            <div>
                                <div>
                                    <a target="_blank" href="mailto:info@avicolasanantonio.com">info@avicolasanantonio.com</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="min-w-80 px-12">
                        <NextImage
                            unoptimized
                            width={170}
                            height={180}
                            src="/logo-completo-blanco.webp"
                            alt="Granja Avícola San Antonio"
                            className="mx-auto my-4"
                        />
                    </div>
                </div>
            </section>
            <div className="border-t border-white/20">
            </div>
            <div className="my-4 px-4 w-full flex flex-col md:flex-row md:flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
                <span>Granja&nbsp;Avícola San&nbsp;Antonio&nbsp;C.B. ©</span>
                <span aria-hidden="true" className="hidden md:inline">-</span>
                <a href="/aviso-legal/">Aviso Legal</a>
                <span aria-hidden="true" className="hidden md:inline">-</span>
                <a href="/transparencia/">Portal de transparencia</a>
            </div>
        </footer>
    )
}