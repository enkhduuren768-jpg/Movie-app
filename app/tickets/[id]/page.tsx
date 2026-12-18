import { Suspense } from "react";
import Ticket from "@/components/Checkout/Ticket";
import { Navbar } from "@/components/layout/Navbar";
import { MovieFooter } from "@/components/home/MovieFooter";
import { getTicket } from "@/lib/cloud-storage";



export default async function TicketPage({ params, searchParams }: PageProps<"/tickets/[id]">) {
  const { id } = await params;

  const ticket = await getTicket(id);

  const qr = (await searchParams).qr ?? "";

  return (
    <main>
      <Navbar />
      <Suspense fallback={<p className="p-10 text-center">Loading...</p>}>
        <Ticket booking={ticket} id={id} qr={qr} />
      </Suspense>
   
      <MovieFooter />
    </main>
  );
}
