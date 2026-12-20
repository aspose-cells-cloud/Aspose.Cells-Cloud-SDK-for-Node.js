// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';

/**
 * RenderingFont
 *
 * Font for rendering.
 */
export interface RenderingFontInit {
  name?: string;
  size?: number;
  bold?: boolean;
  italic?: boolean;
  color?: Color;
}

export default class RenderingFont extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    size: 'Size',
    bold: 'Bold',
    italic: 'Italic',
    color: 'Color',
  };
  declare name?: string;
  declare size?: number;
  declare bold?: boolean;
  declare italic?: boolean;
  declare color?: Color;

  constructor(init: RenderingFontInit = {}) {
    super();
    this.name = init.name;
    this.size = init.size;
    this.bold = init.bold;
    this.italic = init.italic;
    this.color = init.color;
  }
}
