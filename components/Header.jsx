import Link from "next/link";

import Socials from "../components/Socials";

const Header = () => {
  return (
    <header className="absolute z-30 w-full items-center px-16 xl-px-0 xl:h-[90px]">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-y-6 py-8">
          {/* logo */}
          <Link href="/">
            <div className="flex flex-col">
              <h1 className="text-4xl xl:text-5xl font-bold tracking-widest text-white mb-1">
                Mohammad <span className="text-accent font-light">Haseeb</span>
                <span className="text-accent">.</span>
              </h1>
              <span className="text-white/60 text-sm tracking-[0.3em] uppercase">Project Manager</span>
            </div>
          </Link>

          {/* socials */}
          <Socials />
        </div>
      </div>
    </header>
  );
};

export default Header;
