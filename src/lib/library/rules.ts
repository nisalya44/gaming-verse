import { STATUS_IDS, type LibraryStatus } from "./types";

/** An unreleased game can only be waiting in the backlog. */
export const allowedStatuses = (released: boolean): LibraryStatus[] => (released ? STATUS_IDS : ["backlog"]);
