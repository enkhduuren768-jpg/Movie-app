import { Suspense } from "react";
import Ticket from "@/components/Checkout/Ticket";

export default function TicketPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="p-10 text-center">Loading...</p>}>
      {params.then(({ id }) => <Ticket id={id} />)}
    </Suspense>
  );
}