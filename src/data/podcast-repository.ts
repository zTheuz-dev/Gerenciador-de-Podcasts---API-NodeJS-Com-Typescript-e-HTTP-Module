import {PodcastModel} from "../models/podcast-models";
import fs from "fs";
import path from "path";


const pathData = path.join (__dirname, "podcast.json");

export const repositoryPodcasts = async (
    podcastName?: string
): Promise<PodcastModel[]> => {
    const rawData = fs.readFileSync(pathData, "utf-8");
    let jsonFile = JSON.parse(rawData);

    if (podcastName) {
        jsonFile = jsonFile.filter(
            (podcast: PodcastModel) => podcast.podcastName === podcastName
    
        );
    }

    return jsonFile;
}