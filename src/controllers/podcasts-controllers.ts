import { IncomingMessage, ServerResponse } from "http";
import { serverListEpisodes } from "../services/list-episode";
import { serviceFilterEpisodes } from "../services/filter-episodes";

export const getListEpisodes = async (
    req: IncomingMessage, 
    res: ServerResponse
) => {

const content= await serverListEpisodes();


    res.writeHead(content.statusCode, { "Content-Type": "application/json" });
    res.end (JSON.stringify(content.body));
    
};

export const getFilterEpisodes = async (
    req: IncomingMessage, 
    res: ServerResponse
    ) => {
        const content = await serviceFilterEpisodes(req.url);
    
        res.writeHead(content.statusCode, { "Content-Type": "application/json" });
        res.end (JSON.stringify(content.body));
    }