// Room switch (DESIGN-DIRECTION §3 "How the room colour travels", §7 "Rooms"). One attribute, <html data-room>, recolours
// the whole UI through tokens.css (--haze, --metal, --room-ink). Components that show the room (header underline, bag
// badge, sticky bar edge, chips) transition their OWN background-color / color over 600 ms; the custom properties
// themselves are never transitioned (that would restyle the whole DOM every frame on a slowed phone).
// Writes to the DOM only when the room changes; fires `room:change` on window. Reduced motion: the same call, and the
// component transitions are switched off in CSS, so the change is instant.
// Shopify port: a section setting "room" (laundry | floors | kitchen | hands) + assets/room.js.
export const ROOMS = ['laundry', 'floors', 'kitchen', 'hands'];

export const getRoom = () => (typeof document !== 'undefined' ? document.documentElement.dataset.room : null) || 'laundry';

/** Set the active room. Ignores unknown names and repeats. */
export function setRoom(room) {
  if (!ROOMS.includes(room)) return false;
  const html = document.documentElement;
  if (html.dataset.room === room) return false;
  html.dataset.room = room;
  dispatchEvent(new CustomEvent('room:change', { detail: { room } }));
  return true;
}
