import { gql } from 'graphql-request';

export const EdgeSearchQueryTemplate = gql`
{
    pageOne: search(
        where: {
        AND: [
                {
                    OR: [
                        templatesFragment
                    ]
                }
                {
                    OR:[
                        pathsFragment
                    ]
                }
                {
                    OR:[
                        langFragment
                    ]
                }
            ]
        }
        first: 1000
        afterFragment
        ) {
        total
        pageInfo {
            endCursor
            hasNext
            }
        results {
            name
            id
            template {
              name
              id
            }
            language {
              name
            }
            url {
                path
            }
            fieldsFragment
        }
    }
}`;

export const EdgeItemQueryTemplate = gql`
  {
    item(path: "[ID]", language: "[LANG]") {
      name
    }
  }
`;

export const AuthoringAllVersionsFragment = gql`version
  versions {
    version
    fieldsFragment
  }`
;

// Search criterion for the Authoring API. Each criterion needs its own operator:
// without one it defaults to SHOULD (OR), whatever the parent statement's operator is.
export const AuthoringCriterionFragment = gql`{ criteriaType: SEARCH, operator: OPERATOR, field: "FIELD", value: "VALUE" }`;

export const AuthoringSearchQueryTemplate = gql`
  {
    search(
      query: {
        searchStatement: {
          searchStatementFragment
        }
        paging: { pageSize: 1000 }
      }
    ) {
      results {
        innerItem {
          itemId
          parent {
            name
            itemId
          }
          path
          name
          template {
            name
            templateId
          }
          language {
            name
          }
          allVersionsFragment
          fieldsFragment
        }
      }
    }
  }
`;

export const AllFieldsFragment = gql`
fields(ownFields: true, excludeStandardFields: true) {
    nodes {
        name
        value
    }
}`;

export const AuthoringTemplatesFragment = gql`{ criteriaType: SEARCH, field: "_template", value: "GUID" }`;
export const AuthoringPathFragment = gql`{ criteriaType: SEARCH, field: "_path", value: "GUID" }`;
// Kept for compatibility; GetSearchQuery now builds its criteria with AuthoringCriterionFragment.
export const AuthoringLangFragment = gql`{ criteriaType: SEARCH, operator: MUST, field: "_language", value: "CODE" }`;
export const AuthoringItemIdFragment = gql`{ criteriaType: SEARCH, operator: MUST, field: "_group", value: "GUID" }`;
export const AuthoringLatestVersionFragment = gql`{ criteriaType: SEARCH, operator: MUST, field: "_version", value: "[version]" }`;
export const EdgeLangFragment = gql`{ name: "_language",  value: "CODE" },`;

export const SchemaQueryTemplate = gql`
  {
    search(
      query: {
        searchStatement: {
          criteria: [pathsFragment]
            operator: MUST
            subStatements: { criteria: [templatesFragment], operator: MUST }
        }
        paging: { pageSize: 10000 }
      }
    ) {
      results {
        innerItem {
          itemId
          path
          name
          parent {
            name
            itemId
            template {
              name
            }
            parent {
              name
              itemId
              template {
                name
              }
            }
          }
          baseTemplate: field(name: "__Base template") {
            value
          }
          type: field(name: "Type") {
            value
          }
          title: field(name: "Title") {
            value
          }
        }
      }
    }
  }
`;

export const FieldUpdateQuery = gql`
  mutation UpdateItem {
    updateItem(
      input: {
        path: "[TEMPLATEFIELDID]"
        fields: [{ name: "Workflow", value: "{59D4EE10-627C-4FD3-A964-61A88B092CBC}" }]
      }
    ) {
      item {
        name
        workflow: field(name: "Workflow") {
          value
        }
      }
    }
  }
`;

export const ItemChildrenQuery = gql`
  {
    item(where: { database: "master", itemId: "[ITEMID]" }) {
      itemId
      name
      path
      children {
        nodes {
          name
          itemId
          path
          hasChildren
          template {
            name
          }
        }
      }
    }
  }
`;

export const EdgeItemChildrenQuery = gql`
  {
    item(path: "[ITEMID]", language: "en") {
      children {
        results {
          name
          id
          hasChildren
        }
      }
    }
  }
`;
