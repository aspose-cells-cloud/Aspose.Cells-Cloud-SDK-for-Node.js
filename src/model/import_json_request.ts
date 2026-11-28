// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type DataSource from './data_source.js';
import type ImportPosition from './import_position.js';

/**
 * ImportJsonRequest
 *
 * Indicates import xml data request
 */
export interface ImportJsonRequestInit {
  /** Json file source */
  jsonFileSource?: DataSource;
  /** Import position description. */
  importPosition?: ImportPosition;
  /** Base64String default is null */
  jsonContent?: string;
}

export default class ImportJsonRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    jsonFileSource: 'JsonFileSource',
    importPosition: 'ImportPosition',
    jsonContent: 'JsonContent',
  };
  declare jsonFileSource?: DataSource;
  declare importPosition?: ImportPosition;
  declare jsonContent?: string;

  constructor(init: ImportJsonRequestInit = {}) {
    super();
    this.jsonFileSource = init.jsonFileSource;
    this.importPosition = init.importPosition;
    this.jsonContent = init.jsonContent;
  }
}
