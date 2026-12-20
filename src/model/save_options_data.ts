// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type SaveOptions from './save_options.js';

/**
 * SaveOptionsData
 *
 * Represents the data for a save operation, including the save options, target filename, and storage.
 */
export interface SaveOptionsDataInit {
  saveOptions?: SaveOptions;
  filename?: string;
  storageName?: string;
}

export default class SaveOptionsData extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    saveOptions: 'SaveOptions',
    filename: 'Filename',
    storageName: 'StorageName',
  };
  declare saveOptions?: SaveOptions;
  declare filename?: string;
  declare storageName?: string;

  constructor(init: SaveOptionsDataInit = {}) {
    super();
    this.saveOptions = init.saveOptions;
    this.filename = init.filename;
    this.storageName = init.storageName;
  }
}
