import type { httpMonitor } from "@better/server/schemas";
import { payloadParse } from "../utils/payload-parse";
import { TRPCError } from "@trpc/server";
import https from "https";
import got from "got";

export async function requestHttp(monitor: httpMonitor) {
  const { url, ignoreTlsError, jsonPath, expectedValue, matchMethod, secrets } =
    monitor;
  try {
    if (!url) {
      throw new TRPCError({
        code: "NOT_FOUND",
        message: "URL is required",
      });
    }
    const config = {
      headers: secrets ? { Authorization: `Bearer ${secrets}` } : undefined,
      agent: ignoreTlsError
        ? {
            https: new https.Agent({
              rejectUnauthorized: false,
            }),
          }
        : undefined,
    };
    const response = await got(url, {
      ...config,
      retry: {
        limit: 3,
        methods: ["GET"],
        statusCodes: [408, 429, 500, 502, 503, 504],
        errorCodes: ["ETIMEDOUT", "ECONNRESET", "EAI_AGAIN"],
        calculateDelay: ({
          attemptCount,
          retryOptions,
          error,
          computedValue,
        }) => {
          return Math.min(1000 * 2 ** (attemptCount - 1), 10000);
        },
      },
    });
    const payload = payloadParse(response);
    const httpResponse = {
      code: response.statusCode,
      status: response.ok,
      message: response.statusMessage,
      responseTime: response.timings.phases.total || 0,
      payload: payload,
    };
    console.log(httpResponse);
    return httpResponse;
  } catch (error) {
    console.log(error);
  }
}
