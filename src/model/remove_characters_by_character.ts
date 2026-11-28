// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * RemoveCharactersByCharacter
 *
 * Class summary: The features include fast and reliable performance, high-quality camera with portrait mode, long-lasting battery life, and a durable water-resistant design.
 */
export interface RemoveCharactersByCharacterInit {
  /** Property: "RemoveTextMethod" is serialized using a string representation of the enum value. */
  removeTextMethod?: string;
  removeCharacters?: Array<string>;
  removeCharacterSetsType?: string;
}

export default class RemoveCharactersByCharacter extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    removeTextMethod: 'RemoveTextMethod',
    removeCharacters: 'RemoveCharacters',
    removeCharacterSetsType: 'RemoveCharacterSetsType',
  };
  declare removeTextMethod?: string;
  declare removeCharacters?: Array<string>;
  declare removeCharacterSetsType?: string;

  constructor(init: RemoveCharactersByCharacterInit = {}) {
    super();
    this.removeTextMethod = init.removeTextMethod;
    this.removeCharacters = init.removeCharacters;
    this.removeCharacterSetsType = init.removeCharacterSetsType;
  }
}
