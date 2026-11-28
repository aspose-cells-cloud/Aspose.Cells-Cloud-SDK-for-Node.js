// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';
import type ImportPosition from './import_position.js';

/**
 * ImportXMLRequest
 *
 * Indicates import xml data request
 */
export interface ImportXMLRequestInit {
  /** XML file source */
  xMLFileSource?: DataSource;
  /** Import position description. */
  importPosition?: ImportPosition;
  /** Base64String default is null */
  xMLContent?: string;
}

export default class ImportXMLRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    xMLFileSource: 'XMLFileSource',
    importPosition: 'ImportPosition',
    xMLContent: 'XMLContent',
  };
  declare xMLFileSource?: DataSource;
  declare importPosition?: ImportPosition;
  declare xMLContent?: string;

  constructor(init: ImportXMLRequestInit = {}) {
    super();
    this.xMLFileSource = init.xMLFileSource;
    this.importPosition = init.importPosition;
    this.xMLContent = init.xMLContent;
  }
}
