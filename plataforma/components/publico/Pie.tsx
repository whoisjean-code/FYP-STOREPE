import { linkWhatsApp, telefonoBonito } from "@/lib/formato";

export function Pie({ whatsapp }: { whatsapp: string }) {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <img src="/media/img/logo-fyp-icono.png" alt="" className="h-10 w-10 rounded-full object-cover" />
          <div>
            <p className="font-display font-extrabold text-marino">FYP STORE</p>
            <p>Favoritos Y Primicias · El Tambo, Huancayo – Junín, Perú</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-5">
          <a href={linkWhatsApp(whatsapp)} target="_blank" rel="noopener" className="hover:text-marino">WhatsApp {telefonoBonito(whatsapp)}</a>
          <a href="https://www.tiktok.com/@fypstorepe" target="_blank" rel="noopener" className="hover:text-marino">TikTok @fypstorepe</a>
          <a href="https://www.instagram.com/fypstorepe" target="_blank" rel="noopener" className="hover:text-marino">Instagram @fypstorepe</a>
        </div>
        <p className="text-xs text-slate-400">© {new Date().getFullYear()} FYP STORE</p>
      </div>
    </footer>
  );
}
