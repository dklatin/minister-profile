"use client";
import { usePathname, useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const router = useRouter();
  const path = usePathname();

  const switchLang = () => {
    if (path.startsWith("/ur")) {
      router.push(path.replace("/ur", "/en"));
    } else {
      router.push(path.replace("/en", "/ur"));
    }
  };

  return (
    <button
      onClick={switchLang}
      className="border px-3 py-1 rounded text-sm"
    >
      اردو | EN
    </button>
  );
}
