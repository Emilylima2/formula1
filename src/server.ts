import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

const teams = [
  { id: 1, name: "Jaguar Racing", base: "Coventry, United Kingdom" },
  { id: 2, name: "Lotus F1 Team", base: "Enstone, United Kingdom" },
  { id: 3, name: "Sauber Motorsport", base: "Hinwil, Switzerland" },
  { id: 4, name: "Porsche Formula E", base: "Weissach, Germany" },
  { id: 5, name: "Andretti Autosport", base: "Indianapolis, United States" },
  { id: 6, name: "Venturi Racing", base: "Monaco, Monaco" },
  { id: 7, name: "Nissan Formula E Team", base: "Yokohama, Japan" },
  { id: 8, name: "Dragon Penske Autosport", base: "Los Angeles, United States" },
  { id: 9, name: "Techeetah", base: "Shanghai, China" },
  { id: 10, name: "Mahindra Racing", base: "Banbury, United Kingdom" },
  { id: 11, name: "ART Grand Prix", base: "Villeneuve-la-Guyard, France" },
  { id: 12, name: "Prema Racing", base: "Grisignano di Zocco, Italy" },
];

const drivers = [
  { id: 1, name: "Charles Leclerc", team: "Ferrari" },
  { id: 2, name: "George Russell", team: "Mercedes" },
  { id: 3, name: "Oscar Piastri", team: "McLaren" },
  { id: 4, name: "Fernando Alonso", team: "Aston Martin" },
  { id: 5, name: "Carlos Sainz Jr.", team: "Williams" },
  { id: 6, name: "Sergio Pérez", team: "Red Bull Racing" },
  { id: 7, name: "Pierre Gasly", team: "Alpine" },
  { id: 8, name: "Esteban Ocon", team: "Haas" },
  { id: 9, name: "Valtteri Bottas", team: "Sauber Motorsport" },
  { id: 10, name: "Yuki Tsunoda", team: "RB Formula One Team" },
  { id: 11, name: "Alexander Albon", team: "Williams" },
  { id: 12, name: "Nico Hülkenberg", team: "Kick Sauber" },
];

server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);
  return { teams };
});

server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);
  return { drivers };
});

interface DriverParams {
  id: string;
}

server.get<{ Params: DriverParams }>(
  "/drivers/:id",
  async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
      response.type("application/json").code(404);
      return { message: "Driver Not Found" };
    } else {
      response.type("application/json").code(200);
      return { driver };
    }
  }
);

server.listen({ port: 3333 }, () => {
  console.log("Server init");
});
