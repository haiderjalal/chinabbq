import { site } from '../data/site';

export default function Footer() {
  return (
    <footer className="bg-smoke-950 py-12 text-smoke-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <img src="/logo/china-bbq-logo.png" alt="" width="48" height="48" className="h-12 w-12" />
          <div>
            <p className="font-display text-2xl tracking-wider text-white">CHINA BBQ</p>
            <p className="font-zh text-xs tracking-[0.3em] text-ember-400">{site.nameZh}</p>
          </div>
        </div>
        <p className="max-w-md text-sm leading-[1.6]">{site.tagline}</p>
        <p className="text-xs text-smoke-500">© {new Date().getFullYear()} China BBQ · Islamabad</p>
      </div>
    </footer>
  );
}
