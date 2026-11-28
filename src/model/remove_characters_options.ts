// Generated from aspose.cells.cloud.specification.json - do not edit.
import BaseOperateOptions, { BaseOperateOptionsInit } from './base_operate_options.js';
import type DataSource from './data_source.js';
import type FileInfo from './file_info.js';
import type RemoveCharactersByCharacter from './remove_characters_by_character.js';
import type RemoveCharactersByPosition from './remove_characters_by_position.js';
import type ScopeOptions from './scope_options.js';

/**
 * RemoveCharactersOptions
 *
 * Class summary: The class features discussing effective communication strategies, developing problem-solving skills, and increasing self-awareness for personal growth.
 */
export interface RemoveCharactersOptionsInit extends BaseOperateOptionsInit {
  /** Name property with a getter and setter override that returns a string. */
  name?: string;
  /** Represents data source. There are three types of data, they are CloudFileSystem, RequestFiles, HttpUri. */
  dataSource?: DataSource;
  /** Represents file information. Include of filename, filesize, and file content(base64String). */
  fileInfo?: FileInfo;
  /** Specifies the range of cells within the worksheet where the spreadsheet operations will be performed. This parameter allows users to define the exact area to be processed, ensuring that operations are applied only to the designated cells. */
  scopeOptions?: ScopeOptions;
  removeCharactersByCharacter?: RemoveCharactersByCharacter;
  removeCharactersByPosition?: RemoveCharactersByPosition;
}

export default class RemoveCharactersOptions extends BaseOperateOptions {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    dataSource: 'DataSource',
    fileInfo: 'FileInfo',
    scopeOptions: 'ScopeOptions',
    removeCharactersByCharacter: 'RemoveCharactersByCharacter',
    removeCharactersByPosition: 'RemoveCharactersByPosition',
  };
  declare name?: string;
  declare dataSource?: DataSource;
  declare fileInfo?: FileInfo;
  declare scopeOptions?: ScopeOptions;
  declare removeCharactersByCharacter?: RemoveCharactersByCharacter;
  declare removeCharactersByPosition?: RemoveCharactersByPosition;

  constructor(init: RemoveCharactersOptionsInit = {}) {
    super(init);
    this.name = init.name;
    this.dataSource = init.dataSource;
    this.fileInfo = init.fileInfo;
    this.scopeOptions = init.scopeOptions;
    this.removeCharactersByCharacter = init.removeCharactersByCharacter;
    this.removeCharactersByPosition = init.removeCharactersByPosition;
  }
}
