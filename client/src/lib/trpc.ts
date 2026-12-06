import { createTRPCReact } from "@trpc/react-query";
import type { AppRouter } from "../../../server/routers";

/** عميل tRPC الحقيقي لتشغيل التعليقات والتقييمات المشتركة عبر API المشروع. */
export const trpc = createTRPCReact<AppRouter>();
