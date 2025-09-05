import { GridApp, GridAppModule } from '@isergeevv/html-grid-app-base';
import type { GridAppToolBoxModuleConfiguration, GridAppToolBoxModuleToolConfiguration } from './types';

export class GridAppToolBox extends GridAppModule {
  constructor(app: GridApp, config: GridAppToolBoxModuleConfiguration) {
    super(app, config);

    this.element.style.setProperty('--gridapp-toolbox-bg-color', config.backgroundColor.join(', '));

    const listElement = document.createElement('ul');
    listElement.classList.add('tools');
    this.element.append(listElement);

    for (const toolsConfig of config.tools) {
      for (const toolConfig of toolsConfig) {
        const toolElement = this._createTool(toolConfig);

        const toolItemElement = document.createElement('li');
        toolItemElement.classList.add('tool');
        toolItemElement.append(toolElement);
        listElement.append(toolItemElement);
      }
    }
  }

  private _createTool(toolConfig: GridAppToolBoxModuleToolConfiguration): HTMLElement {
    const toolElement = document.createElement('button');
    toolElement.type = 'button';
    toolElement.setAttribute('data-tool-type', toolConfig.type);
    toolElement.innerText = toolConfig.label;

    return toolElement;
  }

  onMouseDown(_e: MouseEvent): void {}

  onMouseMove(_e: MouseEvent): void {}

  onMouseUp(_e: MouseEvent): void {}

  onClick(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    if (!target.closest('.app-module[data-label="toolbox"]')) return;

    const toolElement = target.closest('li.tool > button');
    if (!toolElement) return;

    const toolType = toolElement.getAttribute('data-tool-type');
    if (!toolType) {
      throw new Error('Tool type is not defined.');
    }

    this.app.grid.setActiveTool(toolType);
  }

  onWheelMove(_e: WheelEvent): void {}

  onKeyDown(_e: KeyboardEvent): void {}

  onKeyUp(_e: KeyboardEvent): void {}

  onContextMenu(_e: KeyboardEvent): void {}

  import(_data: object): void {}

  export(): object {
    return {};
  }
}
