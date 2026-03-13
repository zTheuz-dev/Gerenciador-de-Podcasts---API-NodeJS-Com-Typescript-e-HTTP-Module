import { IncomingMessage } from "http";
import { repositoryPodcasts } from "../data/podcast-repository";

export const serviceFilterEpisodes = async (podcastName: string | undefined ) => {

    const queryString = podcastName?.split('?p=')[1] ?? "";

    const data = await repositoryPodcasts(queryString); 

    return data;
};