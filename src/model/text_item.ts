// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * TextItem
 *
 * Represents a text item found during a text search operation, including its location and content.
 */
export interface TextItemInit {
  filename?: string;
  worksheet?: string;
  position?: string;
  content?: string;
}

export default class TextItem extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    filename: 'Filename',
    worksheet: 'Worksheet',
    position: 'Position',
    content: 'Content',
  };
  declare filename?: string;
  declare worksheet?: string;
  declare position?: string;
  declare content?: string;

  constructor(init: TextItemInit = {}) {
    super();
    this.filename = init.filename;
    this.worksheet = init.worksheet;
    this.position = init.position;
    this.content = init.content;
  }
}
