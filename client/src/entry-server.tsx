import { dehydrate, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { getSsrHeadMeta, type SsrHeadMeta } from "./ssr/meta";

export type SsrRenderResult = { html: string; dehydratedState: unknown; head: SsrHeadMeta };

export async function render(url: string): Promise<SsrRenderResult> {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false, refetchOnWindowFocus: false } } });
  const questionMark = url.indexOf("?");
  const ssrPath = questionMark === -1 ? url : url.slice(0, questionMark);
  const ssrSearch = questionMark === -1 ? "" : url.slice(questionMark + 1);
  const head = getSsrHeadMeta(url);
  const html = renderToString(
    <QueryClientProvider client={queryClient}>
      <Router ssrPath={ssrPath} ssrSearch={ssrSearch}><App /></Router>
    </QueryClientProvider>,
  );
  return { html, dehydratedState: dehydrate(queryClient), head };
}
