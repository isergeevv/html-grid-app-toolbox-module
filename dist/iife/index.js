(function (exports) {
    'use strict';

    (function () {

    class ElementData {
        constructor(element) {
            this._element = element;
        }
        has(key) {
            return this._element.hasAttribute(`data-${key}`);
        }
        get(key) {
            return this._element.getAttribute(`data-${key}`);
        }
        set(key, value = '') {
            this._element.setAttribute(`data-${key}`, value);
        }
        remove(key) {
            this._element.removeAttribute(`data-${key}`);
        }
        toggle(key, value) {
            if (value) {
                this.set(key);
            }
            else {
                this.remove(key);
            }
        }
    }

    class GridAppModule {
        constructor(app, config) {
            this._app = app;
            this._element = document.createElement('div');
            this._element.gridAppInstance = this;
            this._data = new ElementData(this._element);
            this.element.classList.add('app-module');
            this.element.dataset['label'] = config.label;
        }
        get app() {
            return this._app;
        }
        get element() {
            return this._element;
        }
        get data() {
            return this._data;
        }
        get label() {
            const label = this._data.get('label');
            if (!label) {
                throw new Error('Module label is not set.');
            }
            return label;
        }
    }

    var CONNECTOR_TYPES;
    (function (CONNECTOR_TYPES) {
        CONNECTOR_TYPES["INPUT"] = "input";
        CONNECTOR_TYPES["OUTPUT"] = "output";
    })(CONNECTOR_TYPES || (CONNECTOR_TYPES = {}));
    var RESIZE_TYPES;
    (function (RESIZE_TYPES) {
        RESIZE_TYPES["LEFT"] = "left";
        RESIZE_TYPES["RIGHT"] = "right";
        RESIZE_TYPES["TOP"] = "top";
        RESIZE_TYPES["BOTTOM"] = "bottom";
    })(RESIZE_TYPES || (RESIZE_TYPES = {}));

    class GridAppToolBox extends GridAppModule {
        constructor(app, config) {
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
        _createTool(toolConfig) {
            const toolElement = document.createElement('button');
            toolElement.type = 'button';
            toolElement.setAttribute('data-tool-type', toolConfig.type);
            toolElement.innerText = toolConfig.label;
            return toolElement;
        }
        onMouseDown(_e) { }
        onMouseMove(_e) { }
        onMouseUp(_e) { }
        onClick(e) {
            const target = e.target;
            if (!target.closest('.app-module[data-label="toolbox"]'))
                return;
            const toolElement = target.closest('li.tool > button');
            if (!toolElement)
                return;
            const toolType = toolElement.getAttribute('data-tool-type');
            if (!toolType) {
                throw new Error('Tool type is not defined.');
            }
            this.app.grid.setActiveTool(toolType);
        }
        onWheelMove(_e) { }
        onKeyDown(_e) { }
        onKeyUp(_e) { }
        onContextMenu(_e) { }
        import(_data) { }
        export() {
            return {};
        }
    }

    exports.GridAppToolBox = GridAppToolBox;

     for (const key in exports) { window[key] = exports[key]; } })();

    return exports;

})({});
//# sourceMappingURL=index.js.map
