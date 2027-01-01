import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="bg-navy pb-28 pt-44 text-white">
      <Container className="grid max-w-3xl justify-items-start gap-7">
        <p className="eyebrow text-gold">Error 404</p>
        <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.02] text-white">This page could not be found.</h1>
        <p className="max-w-[52ch] text-lg text-navy-200">The link may be out of date, or the page may have moved. Return to the home page or contact our team.</p>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="outline-light" arrow={false}>Contact us</ButtonLink>
        </div>
      </Container>
    </section>
  );
}
