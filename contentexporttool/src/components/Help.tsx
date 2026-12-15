
import { Stack, Heading, Card } from "@chakra-ui/react";

export const Help = () => {
  return (
    <>
        <div className="mt-4 mb-6 info">
            <div>
                <Stack spacing="4">
                  
                    <Heading>Getting Started</Heading>

                    <p>{`If you're not sure how to get started with the Content Export/Import Tool, use the guide below to understand how the configuration works and how to use them effectively.`}</p>

                    <Card className="p-6 flex" flexDirection={{ base: "column", md: "row" }}>
                      <img src="/imgs/cet-filters.png" alt="Content Export/Import Tool Filters" width={600} style={{ maxWidth: "100%", height: "auto" }}></img>
                      <div className="p-6 desktop-50 flex">
                        <ol>
                          <li><b>Start Item(s)</b> - The items from which the export process will begin. By default, this includes all sub-items of the selected items (with additional filters applied)</li>
                          <li><b>Browse Items</b> - Open the browse modal to select the start items for the export process. The browse modal works the same as in Sitecore Content Editor</li>
                          <li><b>Start Items(s) Only checkbox - This option ensures that only the specified start items are exported, ignoring descendants.</b></li>
                          <li><b>Templates</b> - Filter the exported items by template. Any items that do not match the selected templates will be excluded from the export.</li>
                          <li><b>Browse Templates</b> - Open the browse modal to select the templates for filtering the exported items.</li>
                          <li><b>Include items that inherit these templates</b> - When selected, items that inherit the specified templates will also be included in the export. For example, if you select a base template like Page, items with tempaltes that inherit it like Detail Page or Landing Page will also be included.</li>
                          <li><b>Language</b> - By default, all languages are included in the export. You can select specific languages to filter the exported items accordingly.</li>

                        </ol>
                      </div>
                    </Card>

                    <Card className="p-6 flex">
                        <b>Example 1: Exporting all Promo items under the qa-dev-site folder with all of their field data.</b>
                        <img src="/imgs/export-example-1.png" alt="Content Export/Import Tool Export Example"></img>
                    </Card>

                    <Heading>Resources:</Heading>
                    <ul>
                        <li><a href="https://portal.sitecorecloud.io/marketplace/details?id=pub-728f2162-e47a-42a3-9ff2-63f95a9a1787" target="_blank" rel="noopener noreferrer">Marketplace Documentation Page</a></li>
                        <li><a href="https://ericastockwellalpert.wordpress.com/2025/08/07/how-to-get-the-most-out-of-the-content-export-import-tool/" target="_blank" rel="noopener noreferrer">How to get the most out of the Content Export/Import Tool</a></li>
                        <li><a href="https://ericastockwellalpert.wordpress.com/2017/08/24/content-export-tool-for-sitecore/" target="_blank" rel="noopener noreferrer">Content Export Tool for Sitecore (original documentation for XP; somewhat deprecated but same concepts for exporting and importing)</a></li>
                    </ul>
                  
                </Stack>
            </div>
        </div>
    </>
  );
};
