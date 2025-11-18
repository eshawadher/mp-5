import {MongoClient, Db, Collection} from 'mongodb';

const MONGO_URI = process.env.MONGO_URI as string;

if (!MONGO_URI) {
    throw new Error("MONGO_URI environment variable is undefined")
}

const DB_NAME = "cs391-url-shortener";
const options = {};

let client: MongoClient | null = null;
let db: Db | null = null;

async function connect(): Promise<Db> {
    if (!client) {
        console.log("Connecting to MongoDB…");
        client = new MongoClient(MONGO_URI, options);
        await client.connect();
    }
    if (!db) {
        db = client.db(DB_NAME);
    }
    return db
}

export default async function getCollection(collectionName: string,): Promise<Collection> {
    const database = await connect();
    return database.collection(collectionName);
}
