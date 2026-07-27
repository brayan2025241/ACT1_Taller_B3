import { Client, ClientStatus, ClientType } from "../models/ClientModel";

export const clients: Client[] = [
  {
    id: 1,
    name: "Marlon Obed",
    email: "obed@gmail.com",
    phone: "5555-1234",
    type: ClientType.VIP,
    status: ClientStatus.ACTIVE,
  },
  {
    id: 2,
    name: "Dany Morales",
    email: "",
    phone: "5523-5678",
    type: ClientType.REGULAR,
    status: ClientStatus.ACTIVE,
  },
  {
    id: 3,
    name: "Jesus Alvarado",
    email: "chus@gmail.com",
    phone: "5555-9122",
    type: ClientType.CORPORATE,
    status: ClientStatus.INACTIVE,
  },
];
