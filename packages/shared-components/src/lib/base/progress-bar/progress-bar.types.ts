export type ProgressBarProps = {
  label: string;
  value: number;
  visible: boolean;
  /** CSS length; default from the theme (`layout.progressHeight`). */
  height?: string;
};
