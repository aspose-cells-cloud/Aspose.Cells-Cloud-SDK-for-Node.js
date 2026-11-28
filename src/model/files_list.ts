// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type StorageFile from './storage_file.js';

/**
 * FilesList
 *
 * Files list
 */
export interface FilesListInit {
  /** Files and folders contained by folder StorageFile. */
  value?: Array<StorageFile>;
}

export default class FilesList extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    value: 'Value',
  };
  declare value?: Array<StorageFile>;

  constructor(init: FilesListInit = {}) {
    super();
    this.value = init.value;
  }
}
