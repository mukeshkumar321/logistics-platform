import useSWR, { type SWRResponse } from 'swr';
import useSWRMutation from 'swr/mutation';
import { useDatasource } from './component-scope';

const missing = (id?: string) => new Error(id ? `Datasource "${id}" is not registered` : 'This component has no datasource');

export function useFetch<Result, Params = undefined>(params: Params | null): SWRResponse<Result, Error> {
  const { id, fn } = useDatasource();
  const key = id && params !== null ? ([id, params] as const) : null;
  return useSWR<Result, Error>(key, async () => {
    if (!fn) throw missing(id);
    return (await (fn as (p: Params) => Promise<Result>)(params as Params)) as Result;
  });
}

export function useMutation<Result, Params = undefined>() {
  const { id, fn } = useDatasource();
  return useSWRMutation<Result, Error, string | null, Params>(id ?? null, async (_key, { arg }) => {
    if (!fn) throw missing(id);
    return (await (fn as (p: Params) => Promise<Result>)(arg)) as Result;
  });
}
