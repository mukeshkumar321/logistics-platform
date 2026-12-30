export type Segment = {
  path: string;
  type: string;
  isActive?: boolean;
  guard?: unknown[];
  props?: Record<string, unknown>;
  name?: string;
  id?: string;
  children?: string[];
};

/** Flat map of route segments, keyed by route id. `root` is the entry point. */
export type SegmentsType = Record<string, Segment>;

export type RouteNode = Omit<Segment, 'children'> & { children?: RouteNode[] };

export const routerUtils = {
  /** Expands the flat segment map into a tree starting at the given ids. */
  denormalize(
    ids: string[],
    { segments }: { segments: SegmentsType },
  ): RouteNode[] {
    return ids
      .filter((id) => segments[id])
      .map((id) => ({
        ...segments[id],
        children: this.denormalize(segments[id].children ?? [], { segments }),
      }));
  },
};
