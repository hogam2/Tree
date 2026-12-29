import "server-only";
import { MongoClient } from "mongodb";

type ClickDoc = { _id: string; count: number; lastClickedAt: Date };

// 개발 중 핫 리로드 때마다 연결이 새로 생기지 않도록 globalThis에 보관한다.
const store = globalThis as typeof globalThis & { _mongoClient?: MongoClient };

function getClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
  store._mongoClient ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 5000,
  });
  return store._mongoClient;
}

export async function recordClick(linkId: string) {
  await getClient()
    .db(process.env.MONGODB_DB || "linktree")
    .collection<ClickDoc>("clicks")
    .updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
}
