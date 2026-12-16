
import { Stack, Heading, Card } from "@chakra-ui/react";

export const Help = () => {
  return (
    <>
        <div className="mt-4 mb-6 info">
            <div>
                <Stack spacing="4">
                  
                    <Heading>How to Use the Content Export/Import Tool</Heading>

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

                    <Card className="p-6 flex" flexDirection={{ base: "column", md: "row" }}>
                      <img src="/imgs/cet-data.png" alt="Content Export/Import Tool Data Options" width={600} style={{ maxWidth: "100%", height: "auto" }}></img>
                      <div className="p-6 desktop-50 flex">
                        <ol>
                          <li><b>Fields</b> - The fields to include in the export. Enter field names separated by commas.</li>
                          <li><b>Browse Fields</b> - At least one template must be selected in the Filters section to browse fields. The browse modal will display fields from the selected templates, allowing you to choose which fields to include in the export.</li>
                          <li><b>Export all fields</b> - Export every field found on the exported items instead of only the fields entered above. Fields that do not exist on an item will export as &quot;N/A&quot;.</li>
                          <li><b>Standard Fields & Data</b> - Add standard fields and data to the export: template name and ID, parent ID, language, and created/updated dates and authors.</li>
                          <li><b>Export Linked Item Names</b> - By default, all fields are exported as raw values, so linked items appear as GUIDs. Check this box to export the names of linked items instead, in order to provide more easily readable data to review. This data is informational only and is NOT valid for import.</li>
                        </ol>
                      </div>
                    </Card>

                    <Card className="p-6 flex" flexDirection={{ base: "column", md: "row" }}>
                      <img src="/imgs/cet-versioning.png" alt="Content Export/Import Tool Versioning Options" width={600} style={{ maxWidth: "100%", height: "auto" }}></img>
                      <div className="p-6 desktop-50">
                        {/* <p className="mb-4">By default, the latest version of each item is exported. To export a specific version of an item, you can use the Version dropdown; You can only select a specific version for a single item at a time. You can also export all versions of a single item, or export all versions of <i>all</i> items, though this can produce a very large export and take a long time to run. </p> */}
                        <ol>
                          <li><b>Version</b> - By default, the latest version of each item is exported. To export a specific version of the start item, enter a single item path or ID in the Start Item(s) field; the dropdown will then list that item&apos;s versions. Selecting a version exports only that version of the start item (no sub-items) and adds a Version column to the export.</li>
                          <li><b>Include All Versions of Start Item</b> - Export every version of the start item, one row per version. Like the Start Item(s) Only option, this exports only the start item and none of its sub-items.</li>
                          <li><b>Include All Versions of All Items (CAUTION)</b> - Export every version of every item in the export, one row per version. Use with care: on large content trees this can produce a very large export and take a long time to run.</li>
                          <li><b>Export Linked Item Names</b> - The same option as in the Data section: export the names of linked items instead of their GUIDs. This data is informational only and is NOT valid for import.</li>
                        </ol>
                      </div>
                    </Card>

                    <Heading size="lg">Saving Settings</Heading>

                    <Card className="p-6 flex" flexDirection="column">
                      <img src="/imgs/cet-save-settings.png" alt="Content Export/Import Tool Save Settings" style={{ maxWidth: "100%", height: "auto" }}></img>
                      <div className="p-6">
                        <p>If you run the same export regularly, you can save your configuration and load it again later instead of re-entering it each time.</p>
                        <ol>
                          <li><b>Save Settings</b> - Once you have configured your export, click Save Settings at the top of the Export tab.</li>
                          <li><b>Name your settings</b> - Enter a name for the configuration and click Save Settings. If you use a name that already exists, the existing saved settings are replaced with the current configuration.</li>
                          <li><b>Saved Settings dropdown</b> - After you save at least one configuration, the Saved Settings dropdown appears at the top right of the Export tab. Select a saved configuration to fill in all of its options, then click Run Export. Choosing &quot;-- Select a saved configuration --&quot; clears the form.</li>
                        </ol>
                        <p>Saved settings are stored in your browser, so they are only available on the computer and browser you saved them in, and are not shared with other users.</p>
                      </div>
                    </Card>

                    <Heading size="lg">Managing Saved Settings</Heading>

                    <Card className="p-6 flex" flexDirection="column">
                      <img src="/imgs/cet-manage-settings.png" alt="Content Export/Import Tool Manage Saved Settings" style={{ maxWidth: "100%", height: "auto" }}></img>
                      <div className="p-6">
                        <p>The Manage Saved Settings tab lists every saved configuration with a summary of its options. Use <b>Rename</b> to change a configuration&apos;s name, or <b>Delete</b> to remove it. To change the options in a saved configuration, load it from the Saved Settings dropdown on the Export tab, make your changes, and save it again under the same name.</p>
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
