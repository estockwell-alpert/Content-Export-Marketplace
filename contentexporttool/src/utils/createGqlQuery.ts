import { EdgeItemQueryTemplate, AuthoringPathFragment, AuthoringTemplatesFragment, AuthoringLangFragment, AuthoringItemIdFragment, AuthoringSearchQueryTemplate, EdgeLangFragment, EdgeSearchQueryTemplate, SchemaQueryTemplate, AllFieldsFragment, AuthoringAllVersionsFragment, AuthoringLatestVersionFragment } from "@/templates/searchQueryTemplate";

export const GetEdgeItemQuery = (itemId: string, language: string): string => {
  const query = EdgeItemQueryTemplate.replace('[ID]', itemId).replace('[LANG]', language);
  return query;
};

// NOTE: Authoring Query only currently supports ONE path and template until I figure out how to do AND(OR)
export const GetSearchQuery = (
  startItems?: string,
  templates?: string,
  fields?: string,
  languages?: string,
  cursor?: string,
  allFields?: boolean,
  version?: string,
  allVersionsOfStartItem?: boolean,
  allVersionsOfAllItems?: boolean,
): string => {
  const parsedStartItems = startItems
    ?.split(',')
    .map(x => x.trim())
    .filter(x => x !== '') ?? [];

  const hasSingleStartItem = parsedStartItems.length === 1;
  const hasSpecificVersion = version !== undefined && version.trim() !== '';
  const wantsStartItemVersionMode = allVersionsOfStartItem || hasSpecificVersion;
  const startItemOnly = wantsStartItemVersionMode && hasSingleStartItem;
  const includeAllVersionsForAllItems = allVersionsOfAllItems === true;
  const includeAllVersionsForStartItem = allVersionsOfStartItem === true && startItemOnly;
  const includeSpecificVersionForStartItem = hasSpecificVersion && startItemOnly && !includeAllVersionsForStartItem && !includeAllVersionsForAllItems;

  let pathFragment = '';
  if (parsedStartItems.length > 0) {
    for (let i = 0; i < parsedStartItems.length; i++) {
      const path = parsedStartItems[i].toLowerCase().replaceAll('{', '').replaceAll('}', '').replaceAll('-', '');
      pathFragment += AuthoringPathFragment.replace('GUID', path);
    }
  }

  let templateFragment = '';
  if (templates) {
    const templateStrings = templates.split(',');
    for (let i = 0; i < templateStrings.length; i++) {
      const template = templateStrings[i]
        .trim()
        .toLowerCase()
        .replaceAll('{', '')
        .replaceAll('}', '')
        .replaceAll('-', '');
      templateFragment += AuthoringTemplatesFragment.replace('GUID', template);
    }
  }

  let langFragment = '';
  if (languages) {
    const langs = languages.split(',');
    for (let i = 0; i < langs.length; i++) {
      const lang = langs[i].trim().toLowerCase();
      langFragment += AuthoringLangFragment.replace('CODE', lang);
    }
  }

  // if startItemOnly is true, add the ID fragment for the start item to make it ONLY export the start item (no children)
  let idsFragment = '';
  if (startItemOnly) {
    const id = parsedStartItems[0].toLowerCase().replaceAll('{', '').replaceAll('}', '').replaceAll('-', '');
    if (id) {
      idsFragment += AuthoringItemIdFragment.replace('GUID', id);
    }
  }

  // If allVersionsOfStartItem is requested without a single start item, do not expand
  // to all-item versions implicitly.
  let allVersionFragment = '';
  if (includeAllVersionsForAllItems || includeAllVersionsForStartItem) {
    allVersionFragment = AuthoringAllVersionsFragment;
  }

  // Only apply specific version criteria when single-item mode is valid.
  let latestVersionFragment = '';
  if (includeSpecificVersionForStartItem) {
    latestVersionFragment = AuthoringLatestVersionFragment.replace('[version]', version.trim());
  }

  const fieldsFragment = allFields ? AllFieldsFragment : getFieldsFragment(fields);

  const query = AuthoringSearchQueryTemplate.replace('pathsFragment', pathFragment)
    .replace('templatesFragment', templateFragment)
    .replace('fieldsFragment', fieldsFragment)
    .replace('langFragment', langFragment)
    .replace('idsFragment', idsFragment)
    .replace('allVersionsFragment', allVersionFragment)
    .replace('latestVersionFragment', latestVersionFragment)
    .replace('afterFragment', cursor ? 'after: "' + cursor + '"' : '');

  console.log(query);

  return query;
};

export const GetEdgeQuery = (
  startItems?: string,
  templates?: string,
  fields?: string,
  languages?: string,
  cursor?: string
): string => {
  let pathFragment = '';
  if (startItems) {
    const paths = startItems.split(',');
    for (let i = 0; i < paths.length; i++) {
      const path = paths[i].trim();
      pathFragment +=
        `{
              name: "_path"
              value: "` +
        path +
        `"
              operator: CONTAINS
          }`;
    }
  }

  let templateFragment = '';
  if (templates) {
    const templateStrings = templates.split(',');
    for (let i = 0; i < templateStrings.length; i++) {
      const template = templateStrings[i].trim();
      templateFragment +=
        `{
              name: "_templates"
              value: "` +
        template +
        `"
              operator: CONTAINS
            }`;
    }
  }

  const fieldsFragment = getFieldsFragment(fields);

  let langFragment = '';
  if (languages) {
    const langs = languages.split(',');
    for (let i = 0; i < langs.length; i++) {
      const lang = langs[i].trim().toLowerCase();
      langFragment += EdgeLangFragment.replace('CODE', lang);
    }
  }

  const query = EdgeSearchQueryTemplate.replace('pathsFragment', pathFragment)
    .replace('templatesFragment', templateFragment)
    .replace('fieldsFragment', fieldsFragment)
    .replace('langFragment', langFragment)
    .replace('afterFragment', cursor ? 'after: "' + cursor + '"' : '');

  return query;
};

export const getFieldsFragment = (fields?: string): string => {
  let fieldsFragment = '';
  if (fields) {
    const fieldStrings = fields.split(',');
    for (let i = 0; i < fieldStrings.length; i++) {
      const field = fieldStrings[i].trim();
      if (
        field.toLocaleLowerCase() === 'id' ||
        field.toLocaleLowerCase() === 'name' ||
        field.toLocaleLowerCase() === 'url' ||
        field.toLocaleLowerCase() === 'item name' ||
        field === ''
      ) {
        continue;
      }

      const fieldName = field.replaceAll(' ', '').replaceAll('__', '');

      fieldsFragment +=
        fieldName +
        `: field(name: "` +
        field +
        `") {
                  value
              }
              `;
    }
  }
  return fieldsFragment;
};

export const GetTemplateSchemaQuery = (template: string): string => {
  return (
    `query {
          __type(name:"` +
    template +
    `") {
              fields {
                  name
                  description
              }  
          }
      }`
  );
};

export const GetSchemaQuery = (startItems?: string, templates?: string, fields?: string, cursor?: string): string => {
  let pathFragment = '';
  if (startItems) {
    const paths = startItems.split(',');
    for (let i = 0; i < paths.length; i++) {
      const path = paths[i].trim().toLowerCase().replaceAll('{', '').replaceAll('}', '').replaceAll('-', '');
      pathFragment += AuthoringPathFragment.replace('GUID', path);
    }
  }

  let templateFragment = '';
  if (templates) {
    const templateStrings = templates.split(',');
    for (let i = 0; i < templateStrings.length; i++) {
      const template = templateStrings[i]
        .trim()
        .toLowerCase()
        .replaceAll('{', '')
        .replaceAll('}', '')
        .replaceAll('-', '');
      templateFragment += AuthoringTemplatesFragment.replace('GUID', template);
    }
  }

  const query = SchemaQueryTemplate.replace('pathsFragment', pathFragment)
    .replace('templatesFragment', templateFragment)
    .replace('langFragment', 'en')
    .replace('afterFragment', cursor ? 'after: "' + cursor + '"' : '');

  return query;
};

export const GetVersionQuery = (itemId: string): string => {
  // Authoring item queries expect canonical GUID format for itemId.
  let normalizedItemId = itemId.trim();
  if (/^[0-9a-f]{32}$/i.test(normalizedItemId)) {
    normalizedItemId = normalizedItemId.replace(
      /^(.{8})(.{4})(.{4})(.{4})(.{12})$/,
      '{$1-$2-$3-$4-$5}'
    );
  }

  return `query {
    item(where: { database: "master", itemId: "${normalizedItemId}" }) {
      versions {
        itemId
        name
      }
    }
  }`;
};