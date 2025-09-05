import { GridAppModuleConfiguration, RGBColor, GridAppModule, GridApp } from '@isergeevv/html-grid-app-base';

interface GridAppToolBoxModuleToolConfiguration {
    type: string;
    label: string;
}
interface GridAppToolBoxModuleConfiguration extends GridAppModuleConfiguration {
    backgroundColor: RGBColor;
    tools: GridAppToolBoxModuleToolConfiguration[][];
}

declare class GridAppToolBox extends GridAppModule {
    constructor(app: GridApp, config: GridAppToolBoxModuleConfiguration);
    private _createTool;
    onMouseDown(_e: MouseEvent): void;
    onMouseMove(_e: MouseEvent): void;
    onMouseUp(_e: MouseEvent): void;
    onClick(e: MouseEvent): void;
    onWheelMove(_e: WheelEvent): void;
    onKeyDown(_e: KeyboardEvent): void;
    onKeyUp(_e: KeyboardEvent): void;
    onContextMenu(_e: KeyboardEvent): void;
    import(_data: object): void;
    export(): object;
}

export { GridAppToolBox };
