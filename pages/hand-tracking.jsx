import Head from "next/head";
import Link from "next/link";

const HandTracking = () => {
  return (
    <div className="w-full h-screen bg-black absolute top-0 left-0 z-[100]">
      <Head>
        <title>System Mode</title>
      </Head>
      <iframe
        src="/system-app.html"
        className="w-full h-full border-none"
        title="Hand Tracking Interface"
        allow="camera"
      ></iframe>
      {/* Back button */}
      <div className="absolute top-8 right-8 z-[110]">
        <Link
          href="/"
          className="px-6 py-2 bg-transparent border-2 border-accent text-accent font-bold rounded hover:bg-accent hover:text-black transition-colors block"
        >
          EXIT SYSTEM
        </Link>
      </div>
    </div>
  );
};

export default HandTracking;
