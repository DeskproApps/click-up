import type { ClickUpAPIError } from "./types";

export type InitData = {
  status: number,
  data: ClickUpAPIError,
};

class ClickUpError extends Error {
  status: number;
  data: ClickUpAPIError;

  constructor({ status, data }: InitData) {
    const message = "ClickUp Api Error";
    super(message);

    this.data = data;
    this.status = status;
  }
}

/**
 * ClickUp error codes meaning the access token is missing, invalid or revoked, so the
 * agent has to log in again. From https://developer.clickup.com/docs/common_errors:
 * "Authorization Header Required" (OAUTH_017) and "Token not found" (OAUTH_019,
 * OAUTH_021, OAUTH_025, OAUTH_077).
 *
 * "Team not authorized" (OAUTH_023, OAUTH_026, OAUTH_027, OAUTH_029-045) is deliberately
 * left out: the token is valid but lacks access to that Workspace, so logging in again
 * may not help, and treating it as logged out could send the agent round in a loop.
 */
const TOKEN_REJECTED_CODES = ["OAUTH_017", "OAUTH_019", "OAUTH_021", "OAUTH_025", "OAUTH_077"];

/** Whether an error means the agent is not (or no longer) authenticated with ClickUp */
const isAuthError = (e: unknown): boolean => {
  return e instanceof ClickUpError
    && (
      TOKEN_REJECTED_CODES.includes(e.data?.ECODE)
      || e.data?.err === "Authorization header required"
    );
};

export { ClickUpError, isAuthError };
