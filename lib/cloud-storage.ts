"use server";

import { put, get } from "@vercel/blob";

type SeatData = {
  bookedSeats: string[];
  checkedInSeats: string[];
};

const readSeatData = async (seatFileId: string): Promise<SeatData> => {
  const previousData = await get(`seats/${seatFileId}.json`, { access: "private" });

  if (!previousData) {
    return {
      bookedSeats: [],
      checkedInSeats: [],
    };
  }

  const data = JSON.parse(await new Response(previousData.stream).text());

  return {
    bookedSeats: data.bookedSeats ?? [],
    checkedInSeats: data.checkedInSeats ?? [],
  };
};

const writeSeatData = async (seatFileId: string, data: SeatData) => {
  await put(`seats/${seatFileId}.json`, JSON.stringify(data), {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
  });
};

export const saveTicket = async (ticketId: string, data: string) => {
  await put(`tickets/${ticketId}.json`, data, {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
  });
};

export const getTicket = async (ticketId: string) => {
  const previousData = await get(`tickets/${ticketId}.json`, { access: "private" });

  if (!previousData) return null;

  return JSON.parse(await new Response(previousData.stream).text());
};

export const saveSeats = async (seatFileId: string, seats: string[]) => {
  const data = await readSeatData(seatFileId);

  data.bookedSeats = [...new Set([...data.bookedSeats, ...seats])];

  await writeSeatData(seatFileId, data);
};

export const getSeats = async (seatFileId: string) => {
  const data = await readSeatData(seatFileId);
  return data.bookedSeats;
};

export const saveCheckedInSeats = async (seatFileId: string, seats: string[]) => {
  const data = await readSeatData(seatFileId);

  data.checkedInSeats = [...new Set([...data.checkedInSeats, ...seats])];

  await writeSeatData(seatFileId, data);
};

export const getCheckedInSeats = async (seatFileId: string) => {
  const data = await readSeatData(seatFileId);
  return data.checkedInSeats;
};
export const checkInTicket = async (ticketId: string) => {
  const ticket = await getTicket(ticketId);

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  if (ticket.status === "checked-in") {
    return ticket;
  }

  const seatFileId = `${ticket.movieId}-${ticket.date}-${ticket.time}`;

  await saveCheckedInSeats(seatFileId, ticket.seats);

  ticket.status = "checked-in";

  await saveTicket(ticketId, JSON.stringify(ticket));

  return ticket;
};
