import useSWR, { type SWRResponse } from 'swr';
import useSWRMutation from 'swr/mutation';
import { useDatasource } from './component-scope';

const missing = (id?: string) =>
  new Error(
    id
      ? `Datasource "${id}" is not registered`
      : 'This component has no datasource',
  );

export function useFetch<Result, Params = undefined>(
  id: string,
  params: Params | null,
): SWRResponse<Result, Error> {
  const { id: datasourceId, fn } = useDatasource(id);
  const key =
    datasourceId && params !== null ? ([datasourceId, params] as const) : null;
  return useSWR<Result, Error>(key, async () => {
    if (!fn) throw missing(datasourceId);
    return (await (fn as (p: Params) => Promise<Result>)(
      params as Params,
    )) as Result;
  });
}

export function useMutation<Result, Params = undefined>(id: string) {
  const { id: datasourceId, fn } = useDatasource(id);
  return useSWRMutation<Result, Error, string | null, Params>(
    datasourceId ?? null,
    async (_key, { arg }) => {
      if (!fn) throw missing(datasourceId);
      return (await (fn as (p: Params) => Promise<Result>)(arg)) as Result;
    },
  );
}
