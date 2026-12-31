export type IconConfig =
  | { type: 'emoji'; value: string }
  | { type: 'image'; value: string; alt?: string };

export type IconProps = {
  icon: IconConfig;
  /** Pixel size (default 20). */ size?: number;
};
