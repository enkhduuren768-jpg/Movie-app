import { Suspense } from "react";
import Ticket from "@/components/Checkout/Ticket";
import { Navbar } from "@/components/layout/Navbar";
import { MovieFooter } from "@/components/home/MovieFooter";

export default function TicketPage({ params, searchParams }: PageProps<"/tickets/[id]">) {
  return (
    <main>
      <Navbar />
      <Suspense fallback={<p className="p-10 text-center">Loading...</p>}>
        {params.then(({ id }) => (
          <Ticket id={id} />
        ))}
      </Suspense>
      <MovieFooter />
    </main>
  );
}
