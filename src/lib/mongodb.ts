import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URL!;
const options = { maxPoolSize: 10 };

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
  var _mongoClientPromise: Promise<MongoClient>;
}


// 單例模式
if (!global._mongoClientPromise) {
  client = new MongoClient(uri, options);
  global._mongoClientPromise = client.connect();
}

// 用意就是防止重新創建 MongoDB 連接。
clientPromise = global._mongoClientPromise;
export default clientPromise;
