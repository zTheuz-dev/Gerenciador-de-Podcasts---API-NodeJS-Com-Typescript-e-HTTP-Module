import { repositoryPodcasts } from "../data/podcast-repository";
import { FilterPodcastModel } from "../models/filter-podcast-model";
import { StatusCodes } from "../utils/status-code";

export const serviceFilterEpisodes = async (podcastName: string | undefined ): Promise<FilterPodcastModel> => {


    
    let reponseFormat: FilterPodcastModel = {
        statusCode: 0,
        body: []
    }


//buscando dados

    const queryString = podcastName?.split('?p=')[1] || "";

    const data = await repositoryPodcasts(queryString); 

    reponseFormat.statusCode = data.length !== 0 ? StatusCodes.OK : StatusCodes.NoContent;
    reponseFormat.body = data;

    return reponseFormat;
}