export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

const order: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};
const threshold = (): number =>
  order[
    (process.env.NEXT_PUBLIC_LOG_LEVEL as LogLevel) ??
      (process.env.NODE_ENV === 'production' ? 'info' : 'debug')
  ] ?? 20;

const log = (level: LogLevel, message: string, meta?: unknown) => {
  if (order[level] < threshold()) return;
  const line = `[${new Date().toISOString()}] ${level.toUpperCase()} ${message}`;
  // eslint-disable-next-line no-console
  (console[level] ?? console.log)(line, ...(meta === undefined ? [] : [meta]));
};

export const logger = {
  debug: (message: string, meta?: unknown) => log('debug', message, meta),
  info: (message: string, meta?: unknown) => log('info', message, meta),
  warn: (message: string, meta?: unknown) => log('warn', message, meta),
  error: (message: string, meta?: unknown) => log('error', message, meta),
};
