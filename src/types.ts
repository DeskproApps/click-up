import type { To, ParamKeyValuePair } from "react-router-dom";
import type { DropdownValueType } from "@deskpro/deskpro-ui";
import type { Context, IDeskproClient } from "@deskpro/app-sdk";
import type { Task, Workspace, Space, List } from "./services/clickUp/types";

/** Common types */
export type Maybe<T> = T | undefined | null;

export type Dict<T> = Record<string, T>;

export type Option<Value = unknown> = Omit<DropdownValueType<Value>, "subItems">;

/** An ISO-8601 encoded UTC date time string. Example value: `"2019-09-07T15:50:00Z"` */
export type DateTime = string;

/** ClickUp will always display dates in Unix time in milliseconds */
export type Timestamp = string;

/** Request types */
export type ApiRequestMethod = "GET" | "POST" | "PUT" | "DELETE";

export type RequestParams = {
  url: string,
  method?: ApiRequestMethod,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any,
  headers?: Dict<string>,
  /** Send the agent's ClickUp access token (default true) */
  auth?: boolean,
  queryParams?: string|Dict<string>|ParamKeyValuePair[],
};

export type Request = <T>(
  client: IDeskproClient,
  params: RequestParams,
) => Promise<T>;

/** Deskpro types */
export type Settings = {
  client_id?: string,
  add_comment_when_linking?: boolean,
  use_advanced_connect?: boolean,

};

export type TicketData = {
  ticket: {
    id: string,
    subject: string,
    permalinkUrl: string,
  },
};

export type TicketContext = Context<TicketData, Maybe<Settings>>;

export type NavigateToChangePage = { type: "changePage", path: To };

interface SuccessResult<TData = unknown> {
  success: true;
  message?: string;
  data: TData;
}

type ErrorCode = "auth-error"
interface FailResult<TError = unknown> {
  success: false;
  message: string;
  errorCode?: ErrorCode;
  error: TError;
}

export type Result<TData = unknown, TError = unknown> =
  | SuccessResult<TData>
  | FailResult<TError>;

export type EventPayload =
  | NavigateToChangePage
  | { type: "logout" }
  | { type: "unlink", task: Task }
;

export type EntityMetadata = {
  id: Task["id"],
  name: Task["name"],
  workspace: Workspace["name"],
  space: Space["name"],
  folder: List["name"],
  list: List["name"],
};

export type RelationshipType = 'link' | 'waitingOn' | 'blocking';

export type Relationship = {
  id: string;
  type: RelationshipType;
  source: {
    id: string;
    name: string;
  };
  destination: {
    id: string;
    name: string;
  };
  isSource: boolean;
};

export const RELATIONSHIP_LABELS: Record<RelationshipType, string> = {
  link: 'Linked to',
  waitingOn: 'Waiting on',
  blocking: 'Blocking'
};

export const RELATIONSHIP_OPTIONS: {
  value: RelationshipType;
  label: string;
}[] = [
    {value: 'link', label: RELATIONSHIP_LABELS.link},
    {value: 'waitingOn', label: RELATIONSHIP_LABELS.waitingOn},
    {value: 'blocking', label: RELATIONSHIP_LABELS.blocking}
] as const;