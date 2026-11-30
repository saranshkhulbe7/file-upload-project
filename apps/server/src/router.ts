import { checkDatabase, type Database } from "@file-upload/db/client";
import { initTRPC, TRPCError } from "@trpc/server";

const rpc = initTRPC.context<{ database: Database }>().create();

export const router = rpc.router({
  ping: rpc.procedure.query(async ({ ctx }) => {
    try {
      await checkDatabase(ctx.database);
    } catch {
      throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Database unavailable" });
    }
    return { status: "ok" as const };
  }),
});
