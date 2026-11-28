import Reservation from "../models/Reservation.js";
import { RESERVATION as R } from "../config/reservation.js";

// Las reservas confirmadas cuyo horario ya pasó (más la duración de la reserva) y a las que
// nadie llegó se marcan solas como "no asistió". Se llama antes de mostrar listados de reservas.
export const expireOldReservations = () =>
  Reservation.updateMany(
    { status: "confirmada", date: { $lt: new Date(Date.now() - R.DURATION_MS) } },
    { status: "no_asistio" }
  );
