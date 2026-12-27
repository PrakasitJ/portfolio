import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative w-full h-fit flex flex-col sm:flex-row gap-4 p-6 sm:p-10 justify-between font-space">
      <Link href="https://github.com/PrakasitJ" className="text-supernova-gold" target="_blank">
        Github : PrakasitJ
      </Link>
      <Link href="https://www.linkedin.com/in/prakasit-jaiharn-233948328/" className="text-supernova-gold" target="_blank">
        LinkedIn : Prakasit Jaiharn
      </Link>
      <Link href="mailto:big0231@gmail.com" className="text-supernova-gold" target="_blank">
        Email : big0231@gmail.com
      </Link>
    </footer>
  );
}
