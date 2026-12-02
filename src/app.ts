import http from "http";
import { Routes } from "./routes/routes";
import { HttpMethods } from "./utils/http-methods";
import { StatusCodes } from "./utils/status-code";
import { getFilterEpisodes, getListEpisodes } from "./controllers/podcasts-controllers";


export const app = async(req: http.IncomingMessage, res: http.ServerResponse) => {

const baseUrl = req.url?.split("?")[0];

    if (req.method === HttpMethods.GET && baseUrl === Routes.LIST_EPISODES) {
        await getListEpisodes(req, res);
        return;
    }

    if (req.method === HttpMethods.GET && baseUrl === Routes.FILTER_EPISODES) {
        await getFilterEpisodes(req, res);
        return;
    }

    // Rota não encontrada: sem isso a requisição ficava esperando para sempre
    res.writeHead(StatusCodes.NOT_FOUND, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Rota não encontrada" }));
};
