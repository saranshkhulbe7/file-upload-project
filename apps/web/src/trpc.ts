import type { AppRouter } from "@file-upload/server/types";
import { createTRPCReact } from "@trpc/react-query";

export const trpc = createTRPCReact<AppRouter>();
