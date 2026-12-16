export interface ISettings {
  id: string;
  name: string;
  startItem?: string;
  templates?: string;
  fields?: string;
  languages?: string;
  schemaStartItem?: string;
  includeTemplate?: boolean;
  includeTemplateId?: boolean;
  includeParent?: boolean;
  includeLang?: boolean;
  createdDate?: boolean;
  createdBy?: boolean;
  updatedDate?: boolean;
  updatedBy?: boolean;
  convertGuids?: boolean;
  noDescendants?: boolean;
  selectedVersion?: string;
  includeAllVersionsStartItem?: boolean;
  includeAllVersionsAllItems?: boolean;
  allFieldsCheckbox?: boolean;
  inheritors?: boolean;
  [key: string]: string | boolean | undefined;
}
