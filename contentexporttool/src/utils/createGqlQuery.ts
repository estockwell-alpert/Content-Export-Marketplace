import { EdgeItemQueryTemplate, AuthoringPathFragment, AuthoringTemplatesFragment, AuthoringSearchQueryTemplate, EdgeLangFragment, EdgeSearchQueryTemplate, SchemaQueryTemplate, AllFieldsFragment, AuthoringAllVersionsFragment, AuthoringCriterionFragment } from "@/templates/searchQueryTemplate";

export const GetEdgeItemQuery = (itemId: string, language: string): string => {
  const query = EdgeItemQueryTemplate.replace('[ID]', itemId).replace('[LANG]', language);
  return query;
};

const normalizeGuid = (value: string): string =>
  value.trim().toLowerCase().replaceAll('{', '').replaceAll('}', '').replaceAll('-', '');

const splitList = (value?: string): string[] =>
  value
    ?.split(',')
    .map(x => x.trim())
    .filter(x => x !== '') ?? [];

const buildCriterion = (field: string, value: string, operator: 'MUST' | 'SHOULD'): string =>
  AuthoringCriterionFragment.replace('OPERATOR', operator).replace('FIELD', field).replace('VALUE', value);

// Builds the body of searchStatement as: (A1 OR A2) AND (B1 OR B2) AND C ...
// - a filter with one value becomes a top-level MUST criterion
// - a filter with several values becomes a MUST subStatement whose criteria are SHOULD (OR)
// - empty filters are left out entirely, so no empty criteria lists or subStatements are sent
const buildSearchStatement = (filters: { field: string; values: string[] }[]): string => {
  const criteria: string[] = [];
  const subStatements: string[] = [];

  for (const { field, values } of filters) {
    if (values.length === 0) {
      continue;
    }
    if (values.length === 1) {
      criteria.push(buildCriterion(field, values[0], 'MUST'));
    } else {
      const orCriteria = values.map(v => buildCriterion(field, v, 'SHOULD')).join(', ');
      subStatements.push(`{ operator: MUST, criteria: [${orCriteria}] }`);
    }
  }

  const parts = ['operator: MUST'];
  if (criteria.length > 0) {
    parts.push(`criteria: [${criteria.join(', ')}]`);
  }
  if (subStatements.length > 0) {
    parts.push(`subStatements: [${subStatements.join(', ')}]`);
  }
  return parts.join('\n          ');
};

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
  noDescendants?: boolean,
  page: number = 0,
): string => {
  const parsedStartItems = splitList(startItems).map(normalizeGuid);

  const hasSingleStartItem = parsedStartItems.length === 1;
  const hasSpecificVersion = version !== undefined && version.trim() !== '';
  const wantsStartItemVersionMode = allVersionsOfStartItem || hasSpecificVersion;
  const startItemOnly = noDescendants || (wantsStartItemVersionMode && hasSingleStartItem && !allVersionsOfAllItems);
  const includeAllVersionsForAllItems = allVersionsOfAllItems === true;
  const includeAllVersionsForStartItem = allVersionsOfStartItem === true && startItemOnly;
  const includeSpecificVersionForStartItem = hasSpecificVersion && startItemOnly && !includeAllVersionsForStartItem && !includeAllVersionsForAllItems;

  // In start-item-only mode, match the item's own ID (_group) so no descendants come back.
  // Otherwise match _path, which holds the IDs of the item and all its ancestors (item + descendants).
  // No _version criterion: the index only holds each item's latest version, so a specific
  // version is picked from the versions list in the results instead (see contentExportUtil).
  const searchStatement = buildSearchStatement([
    { field: startItemOnly ? '_group' : '_path', values: parsedStartItems },
    { field: '_template', values: splitList(templates).map(normalizeGuid) },
    { field: '_language', values: splitList(languages).map(x => x.toLowerCase()) },
  ]);

  const skip = page ? page * 1000 : 0;

  const fieldsFragment = allFields ? AllFieldsFragment : getFieldsFragment(fields);

  // If allVersionsOfStartItem is requested without a single start item, do not expand
  // to all-item versions implicitly.
  let allVersionFragment = '';
  if (includeAllVersionsForAllItems || includeAllVersionsForStartItem || includeSpecificVersionForStartItem) {
    allVersionFragment = AuthoringAllVersionsFragment.replace('fieldsFragment', fieldsFragment);
  }

  const query = AuthoringSearchQueryTemplate.replace('searchStatementFragment', searchStatement)
    .replace('allVersionsFragment', allVersionFragment)
    .replace('fieldsFragment', fieldsFragment)
    .replace('afterFragment', cursor ? 'after: "' + cursor + '"' : '')
    .replace('[SKIP]', skip.toString());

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