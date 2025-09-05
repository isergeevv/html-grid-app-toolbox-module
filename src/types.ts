import type { GridAppModuleConfiguration, RGBColor } from '@isergeevv/html-grid-app-base';

export interface GridAppToolBoxModuleToolConfiguration {
  type: string;
  label: string;
}

export interface GridAppToolBoxModuleConfiguration extends GridAppModuleConfiguration {
  backgroundColor: RGBColor;
  tools: GridAppToolBoxModuleToolConfiguration[][];
}
