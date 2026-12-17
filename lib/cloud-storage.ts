"use server";

import { put, get } from "@vercel/blob";

export const saveTicket = async (ticketId: string, data: string) => {
  await put(`tickets/${ticketId}.json`, data, { access: "private", allowOverwrite: true, contentType: "application/json" });
};

export const getTicket = async (ticketId: string) => {
  const previousData = await get(`tickets/${ticketId}.json`, { access: "private" });

  const ticket = JSON.parse(await new Response(previousData?.stream).text());

  return ticket;
};

export const saveSeats = async (seatFileId: string, seats: string[]) => {
  const previousData = await get(`seats/${seatFileId}.json`, { access: "private" });

  let seatsJson = [];

  if (previousData) {
    seatsJson = JSON.parse(await new Response(previousData?.stream).text()).bookedSeats;
  }

  await put(`seats/${seatFileId}.json`, JSON.stringify({ bookedSeats: [...seats, ...seatsJson] }), { access: "private", allowOverwrite: true, contentType: "application/json" });
};

export const getSeats = async (seatFileId: string) => {
  const previousData = await get(`seats/${seatFileId}.json`, { access: "private" });

  const seatsJson = JSON.parse(await new Response(previousData?.stream).text()).bookedSeats;

  return seatsJson;
};
