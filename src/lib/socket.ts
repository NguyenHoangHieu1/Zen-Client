import { Socket, io } from "socket.io-client";
import jsCookie from "js-cookie";

const userId = jsCookie.get("userId");
const SOCKET_BASE_URL = process.env.NEXT_PUBLIC_SERVER_URL;

let socketUsers: Socket = io(`${SOCKET_BASE_URL}/users`, {
  query: { userId },
}).connect();
let socketConversations: Socket = io(`${SOCKET_BASE_URL}/conversations`, {
  query: { userId },
}).connect();
let socketNotifications: Socket = io(`${SOCKET_BASE_URL}/notifications`, {
  query: { userId },
}).connect();

export { socketConversations, socketNotifications, socketUsers };
