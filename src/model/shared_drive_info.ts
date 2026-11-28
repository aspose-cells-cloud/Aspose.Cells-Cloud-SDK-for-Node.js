// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * SharedDriveInfo
 */
export interface SharedDriveInfoInit {
  id?: string;
  name?: string;
}

export default class SharedDriveInfo extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    id: 'Id',
    name: 'Name',
  };
  declare id?: string;
  declare name?: string;

  constructor(init: SharedDriveInfoInit = {}) {
    super();
    this.id = init.id;
    this.name = init.name;
  }
}
