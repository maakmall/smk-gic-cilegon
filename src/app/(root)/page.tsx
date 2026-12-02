import Link from "next/link";

// "/" has no content of its own. On Vercel, vercel.json redirects it to /id/.
// This page is the fallback for other static hosts: pick English when the
// browser prefers it, otherwise Indonesian.
const script = `(function(){var l=(navigator.languages||[navigator.language||'id']).join(',').toLowerCase();var t=/(^|,)en/.test(l)&&!/(^|,)id/.test(l)?'/en/':'/id/';location.replace(t);})();`;

export default function RootPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/id/" />
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <p style={{ fontFamily: "sans-serif", padding: 24 }}>
        <Link href="/id/">Bahasa Indonesia</Link> · <Link href="/en/">English</Link>
      </p>
    </>
  );
}
