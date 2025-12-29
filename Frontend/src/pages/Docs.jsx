import { useState } from "react";
import { SiNextdotjs, SiReact, SiTailwindcss, SiTypescript } from "react-icons/si";
// import { VscFolder, VscFile } from "react-icons/vsc";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoClose } from "react-icons/io5";
import { DocData, structureText } from "../Component/constants/Index";

export default function Docs() {
  const [drawer, setDrawer] = useState(false);
  const [active, setActive] = useState("versions");
  // SMOOTH SCROLL FUNCTION
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setDrawer(false);
  };
  const handleNavClick = (id) => {
    setActive(id);
    scrollTo(id);
  };

  const iconMap = {
    next: <SiNextdotjs size={55} className="dark:text-white text-black" />,
    react: <SiReact size={55} className="dark:text-blue-500 text-blue-500" />,
    tailwind: <SiTailwindcss size={55} className="dark:text-cyan-500 text-cyan-500" />,
    ts: <SiTypescript size={55} className="dark:text-blue-600 text-blue-600" />,
  };

  return (
    <div className="w-full min-h-screen pt-[100px] dark:bg-black bg-white dark:text-white text-black flex relative">
      {/* LEFT MENU (DESKTOP ONLY) */}
      <aside
        className={`
          hidden lg:block
          w-[300px] pl-[120px] h-screen sticky top-20 pt-[75px]
          dark:bg-black bg-white
          space-y-6 text-lg z-40
        `}
      >
        <p
          onClick={() => handleNavClick("versions")}
          className={`cursor-pointer font-semibold ${active === "versions"
            ? "bg-emerald-500 rounded-lg py-2 px-4"
            : "hover:bg-emerald-300/50 hover:text-emerald-400 rounded-lg py-2 px-4"
            }`}
        >
          Package Versions
        </p>

        <p
          onClick={() => handleNavClick("structure")}
          className={`cursor-pointer font-semibold ${active === "structure"
            ? "bg-emerald-500 rounded-lg py-2 px-4"
            : "hover:bg-emerald-300/50 hover:text-emerald-400 rounded-lg py-2 px-4"
            }`}
        >
          Package Structure
        </p>

        <p
          onClick={() => handleNavClick("quickstart")}
          className={`cursor-pointer font-semibold ${active === "quickstart"
            ? "bg-emerald-500 rounded-lg py-2 px-4"
            : "hover:bg-emerald-300/50 hover:text-emerald-400 rounded-lg py-2 px-4"
            }`}
        >
          Quick Start
        </p>

        <p
          onClick={() => handleNavClick("config")}
          className={`cursor-pointer font-semibold ${active === "config"
            ? "bg-emerald-500 rounded-lg py-2 px-4"
            : "hover:bg-emerald-300/50 hover:text-emerald-400 rounded-lg py-2 px-4"
            }`}
        >
          Project Configuration
        </p>
      </aside>

      {/* RIGHT CONTENT */}
      <div className="flex-1 px-6 pt-[70px] md:px-20 py-16 overflow-y-auto overflow-x-hidden">
        {/* {/PAGE 1} */}
        <section id="versions" className="scroll-mt-28">
          {/* heading + mobile toggle (second image jaisa) */}
          <div className="flex items-center justify-between mb-10">
            <h1 className="text-2xl font-bold">Package Versions</h1>

            {/* MOBILE / TABLET TOGGLE */}
            <button
              onClick={() => setDrawer(true)}
              className="lg:hidden inline-flex items-center justify-center rounded-md border border-black/20 dark:border-white/20 px-2 py-1"
            >
              <RxHamburgerMenu size={22} className="dark:text-white text-black" />
            </button>
          </div>

          {/* versions card – 2x2 on small, 4 icons on md+ */}
          <div
            className="
              dark:bg-black bg-white border dark:border-white/20 border-black/20
              rounded-2xl px-6 py-6
              max-w-xl md:max-w-4xl
            "
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-6">
              {DocData.versions.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center text-center"
                >
                  {iconMap[item.icon]}
                  <h2 className="text-xl font-bold mt-4 dark:text-white">{item.version}</h2>
                  <p className="dark:text-gray-400 text-gray-600 mt-1 text-sm md:text-base">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-10 mb-8 dark:text-gray-300 text-gray-700 text-lg leading-relaxed max-w-4xl">
            {DocData.description}
          </p>
        </section>

        {/* PAGE 2*/}
        <section id="structure" className="scroll-mt-28">
          <h1 className="text-2xl font-bold mb-10 dark:text-white">Package Structure</h1>

          <div className="dark:bg-black bg-white border dark:border-white/20 border-black/20 p-10 rounded-2xl max-w-4xl">
            <pre className="text-black dark:text-white text-lg whitespace-pre-wrap">
              {structureText}
            </pre>
          </div>
        </section>

        {/*  PAGE 3  */}
        <section id="quickstart" className="scroll-mt-28 pt-10">
          <h1 className="text-2xl font-bold mb-10 dark:text-white">Quick Start</h1>

          <div className="space-y-10 max-w-4xl">
            {/* Requirements */}
            <div className="dark:bg-black bg-white border dark:border-white/20 border-black/20 rounded-xl p-4 ">
              <h2 className="font-semibold text-lg dark:text-white">1. Requirements</h2>
              <p className="mt-2 dark:text-gray-400 text-gray-600">
                Before proceeding, you need the latest node.js
              </p>
              <p className="dark:text-gray-400 text-gray-600 p-2">
                Recommended environment:
              </p>
              <ul className="list-disc p-2 dark:text-gray-400 text-gray-600">
                <li>node js 20+</li>
                <li>npm js 10+</li>
              </ul>
            </div>

            {/* Install */}
            <div className="dark:bg-black bg-white border dark:border-white/20 border-black/20 rounded-xl p-4">
              <h2 className="font-semibold text-lg dark:text-white">2. Install</h2>

              <p className="mt-6 font-medium dark:text-white">Install with npm:</p>
              <pre className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 p-4 rounded text-sm mt-2 whitespace-pre-wrap">
                {`cd project-folder
npm install`}
              </pre>

              <p className="mt-6 font-medium dark:text-white">Install with yarn:</p>
              <pre className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 p-4 rounded text-sm mt-2 whitespace-pre-wrap">
                {`cd project-folder
yarn install`}
              </pre>
            </div>

            {/* Start */}
            <div className="dark:bg-black bg-white border dark:border-white/20 border-black/20 rounded-xl p-4">
              <h2 className="font-semibold text-lg dark:text-white">3. Start</h2>
              <h2 className="font-semibold text-lg pt-4 dark:text-white">
                Once npm install is done now you an run the app.
              </h2>
              <pre className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 p-4 rounded mt-4 whitespace-pre-wrap">
                {/* {npm run dev or yarn run dev} */}
              </pre>
              <h2 className="font-semibold text-lg pt-4 dark:text-white">
                This command will start a local webserver
                http://localhost:3000:
              </h2>

              <pre className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 p-4 rounded mt-4 whitespace-pre-wrap">
                {`> homely-nextjs@1.0.0 dev
> next dev

- Next.js 15.2.2
- Local: http://localhost:3000`}
              </pre>
            </div>

            {/* Build */}
            <div className="dark:bg-black bg-white border dark:border-white/20 border-black/20 rounded-xl p-4">
              <h2 className="font-semibold text-lg dark:text-white">4. Build / Deployment</h2>
              <h3 className="text-lg p-2 dark:text-white">
                After adding url run below command for build a app.
              </h3>
              <pre className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 p-4 rounded mt-4 whitespace-pre-wrap">
                {/* {npm run build or yarn build} */}
              </pre>

              <p className="mt-6 dark:text-gray-400 text-gray-600">
                Finally, your website is ready! 🎉
              </p>
            </div>
          </div>
        </section>

        {/* PAGE 4 */}
        <section id="config" className="scroll-mt-28 pt-10">
          <h1 className="text-2xl font-bold mb-10 dark:text-white">Project Configuration</h1>

          {/* COLORS */}
          <h2 className="text-xl font-semibold mb-4 dark:text-white">Colors</h2>

          <div className="dark:bg-black bg-white border dark:border-white/20 border-black/20 rounded-xl p-4 max-w-4xl">
            <h3 className="font-semibold text-lg dark:text-white">1. Override Colors</h3>
            <h3 className="text-lg p-2 dark:text-white">
              For any change in colors : \src\app\globals.css
            </h3>
            <pre className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 rounded whitespace-pre-wrap">
              {`  --color-primary: #07be8a;
  --color-skyblue: #78a9ff;
  --color-lightskyblue: #8cc2dd;
  --color-dark: #172023;`}
            </pre>
          </div>

          <div className="dark:bg-black bg-white border dark:border-white/20 border-black/20 rounded-xl p-4 max-w-4xl mt-10">
            <h3 className="font-semibold text-lg dark:text-white">2. Override Theme Colors</h3>
            <h3 className="text-lg p-2 dark:text-white">
              For change , go to : \src\app\globals.css
            </h3>

            <pre className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 p-4 items-center rounded whitespace-pre-wrap">
              {/* {--color-primary: #07be8a;} */}
            </pre>
          </div>

          {/* TYPOGRAPHY */}
          <h2 className="text-xl font-semibold mt-10 mb-4 dark:text-white">Typography</h2>

          <div className="dark:bg-black bg-white border dark:border-white/20 border-black/20 rounded-xl p-4 max-w-4xl">
            <h3 className="font-semibold text-lg dark:text-white">
              1. Change Font family over here : src/app/layout.tsx
            </h3>

            <pre className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 mt-2 p-4 rounded whitespace-pre-wrap">
              {`import { Bricolage_Grotesque } from 'next/font/google'
const font = Bricolage_Grotesque({ subsets: ["latin"] });`}
            </pre>
          </div>

          {/* LOGO */}
          <h2 className="text-xl font-semibold mb-4 dark:text-white">Logo</h2>

          <div className="dark:bg-black bg-white border dark:border-white/20 border-black/20 rounded-xl p-4 max-w-4xl">
            <h3 className="font-semibold text-sm dark:text-white">
              1. Change Logo over here :src/components/Layout/Header/Logo/index.tsx
            </h3>

            <pre className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 mt-4 p-4 rounded whitespace-pre-wrap text-xs md:text-sm">
              {`<Image
  src="/images/header/dark-logo.svg"
  alt="logo"
  width={150}
  height={68}
  className={\$\{isHomepage ? (sticky ? "block dark:hidden" : "hidden") : (sticky ? "block dark:hidden" : "block dark:hidden")}\}
/>
<Image
  src="/images/header/logo.svg"
  alt="logo"
  width={150}
  height={68}
  className={\$\{isHomepage ? (sticky ? "hidden dark:block" : "block") : (sticky ? "dark:block hidden" : "dark:block hidden")}\}
/>`}
            </pre>
          </div>
        </section>
      </div>

      {/* MOBILE DRAWER (FIRST IMAGE JAISE) */}
      {drawer && (
        <div className="fixed inset-0 z-50 flex justify-end lg:hidden">
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setDrawer(false)}
          />
          {/* panel */}
          <div className="relative h-full w-[80%] max-w-xs bg-white dark:bg-black text-black dark:text-white shadow-2xl p-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-semibold">Docs Menu</h2>
              <button onClick={() => setDrawer(false)}>
                <IoClose size={22} className="dark:text-white text-black" />
              </button>
            </div>

            <nav className="space-y-4">
              <button
                onClick={() => handleNavClick("versions")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium ${active === "versions"
                  ? "bg-emerald-500 text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
              >
                Package Versions
              </button>

              <button
                onClick={() => handleNavClick("structure")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium ${active === "structure"
                  ? "bg-emerald-500 text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
              >
                Package Structure
              </button>

              <button
                onClick={() => handleNavClick("quickstart")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium ${active === "quickstart"
                  ? "bg-emerald-500 text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
              >
                Quick Start
              </button>

              <button
                onClick={() => handleNavClick("config")}
                className={`w-full text-left px-4 py-3 rounded-lg font-medium ${active === "config"
                  ? "bg-emerald-500 text-white"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
              >
                Project Configuration
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}