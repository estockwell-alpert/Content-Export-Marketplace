
import { ReactNode, useRef, useState } from "react";
import { Box, Button, Card, Flex, Heading, Select, Stack, Text } from "@chakra-ui/react";

interface HelpPage {
  id: string;
  group: string;
  title: string;
  content: ReactNode;
}

const imgStyle = { maxWidth: "100%", height: "auto" };

// Screenshot beside its numbered list on wide screens, stacked on narrow ones
const SideBySide = ({ img, alt, children }: { img: string; alt: string; children: ReactNode }) => (
  <Card className="p-6" flexDirection={{ base: "column", xl: "row" }} gap="4">
    <Box flex="1" minW={0}>
      <img src={img} alt={alt} width={600} style={imgStyle}></img>
    </Box>
    <Box flex="1" minW={0}>
      {children}
    </Box>
  </Card>
);

const pages: HelpPage[] = [
  {
    id: "overview",
    group: "Getting Started",
    title: "Overview",
    content: (
      <>
        <p>{`If you're not sure how to get started with the Content Export/Import Tool, use this guide to understand how the configuration works and how to use it effectively. Choose a topic from the contents, or use the Next button to read the guide in order.`}</p>
        <Card className="p-6" gap="4">
          <ul>
            <li><b>Export</b> - Export items and their field data to a CSV file to easily review and analyze the content you have in Sitecore. You can also use the Export as the first step for Importing content.</li>
            <li><b>Import</b> - Update existing items or create new ones in bulk from a CSV file. Save yourself hours of manual content authoring when you have to edit or create many items.</li>
            <li><b>Manage Saved Settings</b> - Rename or delete the export configurations you have saved.</li>
          </ul>
        </Card>
      </>
    ),
  },
  {
    id: "export-filters",
    group: "Export",
    title: "Filters",
    content: (
      <SideBySide img="/imgs/cet-filters.png" alt="Content Export/Import Tool Filters">
        <ol>
          <li><b>Start Item(s)</b> - The items from which the export process will begin. By default, this includes all sub-items of the selected items (with additional filters applied).</li>
          <li><b>Browse Items</b> - Open the browse modal to select the start items for the export process. The browse modal works the same as in Sitecore Content Editor.</li>
          <li><b>Start Item(s) Only</b> - This option ensures that only the specified start items are exported, ignoring descendants.</li>
          <li><b>Templates</b> - Filter the exported items by template. Any items that do not match the selected templates will be excluded from the export.</li>
          <li><b>Browse Templates</b> - Open the browse modal to select the templates for filtering the exported items.</li>
          <li><b>Include items that inherit these templates</b> - When selected, items that inherit the specified templates will also be included in the export. For example, if you select a base template like Page, items with templates that inherit it like Detail Page or Landing Page will also be included.</li>
          <li><b>Language</b> - By default, all languages are included in the export. You can select specific languages to filter the exported items accordingly.</li>
        </ol>
      </SideBySide>
    ),
  },
  {
    id: "export-data",
    group: "Export",
    title: "Data",
    content: (
      <SideBySide img="/imgs/cet-data.png" alt="Content Export/Import Tool Data Options">
        <ol>
          <li><b>Fields</b> - The fields to include in the export. Enter field names separated by commas.</li>
          <li><b>Browse Fields</b> - At least one template must be selected in the Filters section to browse fields. The browse modal will display fields from the selected templates, allowing you to choose which fields to include in the export.</li>
          <li><b>Export all fields</b> - Export every field found on the exported items instead of only the fields entered above. Fields that do not exist on an item will export as &quot;N/A&quot;.</li>
          <li><b>Standard Fields &amp; Data</b> - Add standard fields and data to the export: template name and ID, parent ID, language, and created/updated dates and authors.</li>
          <li><b>Export Linked Item Names</b> - By default, all fields are exported as raw values, so linked items appear as GUIDs. Check this box to export the names of linked items instead, in order to provide more easily readable data to review. This data is informational only and is NOT valid for import.</li>
        </ol>
      </SideBySide>
    ),
  },
  {
    id: "export-versioning",
    group: "Export",
    title: "Versioning",
    content: (
      <SideBySide img="/imgs/cet-versioning.png" alt="Content Export/Import Tool Versioning Options">
        <ol>
          <li><b>Version</b> - By default, the latest version of each item is exported. To export a specific version of the start item, enter a single item path or ID in the Start Item(s) field; the dropdown will then list that item&apos;s versions. Selecting a version exports only that version of the start item (no sub-items) and adds a Version column to the export.</li>
          <li><b>Include All Versions of Start Item</b> - Export every version of the start item, one row per version. Like the Start Item(s) Only option, this exports only the start item and none of its sub-items.</li>
          <li><b>Include All Versions of All Items (CAUTION)</b> - Export every version of every item in the export, one row per version. Use with care: on large content trees this can produce a very large export and take a long time to run.</li>
          <li><b>Export Linked Item Names</b> - The same option as in the Data section: export the names of linked items instead of their GUIDs. This data is informational only and is NOT valid for import.</li>
        </ol>
      </SideBySide>
    ),
  },
  {
    id: "export-example",
    group: "Export",
    title: "Example Export",
    content: (
      <Card className="p-6" gap="4">
        <b>Example 1: Exporting all Promo items under the qa-dev-site folder with all of their field data.</b>
        <img src="/imgs/export-example-1.png" alt="Content Export/Import Tool Export Example" style={imgStyle}></img>
      </Card>
    ),
  },
  {
    id: "saving-settings",
    group: "Saved Settings",
    title: "Saving Settings",
    content: (
      <Card className="p-6" gap="4">
        <img src="/imgs/cet-save-settings.png" alt="Content Export/Import Tool Save Settings" style={imgStyle}></img>
        <div>
          <p>If you run the same export regularly, you can save your configuration and load it again later instead of re-entering it each time.</p>
          <ol>
            <li><b>Save Settings</b> - Once you have configured your export, click Save Settings at the top of the Export tab.</li>
            <li><b>Name your settings</b> - Enter a name for the configuration and click Save Settings. If you use a name that already exists, the existing saved settings are replaced with the current configuration.</li>
            <li><b>Saved Settings dropdown</b> - After you save at least one configuration, the Saved Settings dropdown appears at the top right of the Export tab. Select a saved configuration to fill in all of its options, then click Run Export. Choosing &quot;-- Select a saved configuration --&quot; clears the form.</li>
          </ol>
          <p>Saved settings are stored in your browser, so they are only available on the computer and browser you saved them in, and are not shared with other users.</p>
        </div>
      </Card>
    ),
  },
  {
    id: "managing-settings",
    group: "Saved Settings",
    title: "Managing Saved Settings",
    content: (
      <Card className="p-6" gap="4">
        <img src="/imgs/cet-manage-settings.png" alt="Content Export/Import Tool Manage Saved Settings" style={imgStyle}></img>
        <div>
          <p>The Manage Saved Settings tab lists every saved configuration with a summary of its options. Use <b>Rename</b> to change a configuration&apos;s name, or <b>Delete</b> to remove it. To change the options in a saved configuration, load it from the Saved Settings dropdown on the Export tab, make your changes, and save it again under the same name.</p>
        </div>
      </Card>
    ),
  },
  {
    id: "import-update",
    group: "Import",
    title: "Updating Items",
    content: (
      <>
        <p>The Import tab reads a CSV file and either updates existing items or creates new ones. Each row in the CSV is one item, and each column (other than the required columns described below) is a field name, with the cell holding the value to write to that field.</p>
        <Card className="p-6" gap="4">
          <img src="/imgs/cet-import-update-csv.png" alt="Content Export/Import Tool CSV with an updated Title" style={imgStyle}></img>
          <div>
            <ol>
              <li><b>Export the items you want to change (recommended)</b> - Run an export of the items and fields you want to edit. The exported CSV is already in the correct format for import, with an Item Path column and correctly named field columns, so you don&apos;t have to build it by hand (though you can).</li>
              <li><b>Edit the CSV</b> - Change the values you want to update. For safety, delete the rows for items you don&apos;t want to change and the columns for fields you don&apos;t want to change: every field column in the file is written to the item, and a blank cell clears that field. Cells containing &quot;N/A&quot; are skipped. When you save the file in Excel, keep it in CSV format.</li>
              <li><b>Import the file</b> - On the Import tab, choose your CSV file, select <b>Update</b>, and click Import.</li>
            </ol>
            <p className="mt-4">Required column: <b>Item Path</b> (an item path or ID). Optional: <b>Language</b>, to update a specific language version of each item.</p>
          </div>
          <img src="/imgs/cet-import-update.png" alt="Content Export/Import Tool Import with Update selected" width={530} style={imgStyle}></img>
        </Card>
      </>
    ),
  },
  {
    id: "import-create",
    group: "Import",
    title: "Creating Items",
    content: (
      <Card className="p-6" gap="4">
        <div>
          <p>To create items, the CSV needs three columns: <b>Name</b> (the new item&apos;s name), <b>Template</b> and <b>Parent</b> (each an ID or path). Add a column for each field you want to fill in. The simplest approach is often to write this CSV yourself in Excel.</p>
          <p className="mt-4">An export is a useful starting point when you&apos;re adding items to an existing folder, or when you&apos;re filling in many fields and want the field names to be exactly right. For example, to add more Product items under <i>/sitecore/content/development-sites/qa-dev-site/Products</i>:</p>
          <ol className="mt-4">
            <li><b>Export the existing items</b> - Export the Product items in that folder with <b>Template ID</b> and <b>Parent ID</b> checked under Standard Fields &amp; Data. The CSV now has the Template and Parent IDs you need, and a column for each field.</li>
          </ol>
        </div>
        <img src="/imgs/cet-import-create-export.png" alt="Content Export/Import Tool export of existing Product items" style={imgStyle}></img>
        <div>
          <ol start={2} className="mb-4">
            <li><b>Replace the rows with your new items</b> - Delete the exported rows and add a row for each item you want to create. The export is only used as a template here. The Item Path and ID columns are ignored when creating, so you can delete them.</li>
          </ol>
          <p><b>Alternate: Manually create the CSV</b> - Instead of exporting existing items, you can create a CSV from scratch with the required columns: <b>Name</b>, <b>Template</b>, and <b>Parent</b>. Look up the Parent path and Template ID in Sitecore for each item. Add a column for each field you want to fill in, and add a row for each new item.</p>
        </div>
        <img src="/imgs/cet-import-create-csv.png" alt="Content Export/Import Tool CSV of new Product items" width={850} style={imgStyle}></img>
        <div>
          <ol start={3}>
            <li><b>Import the file</b> - On the Import tab, choose your CSV file, select <b>Create</b>, and click Import.</li>
          </ol>
        </div>
        <img src="/imgs/cet-import-create.png" alt="Content Export/Import Tool Import with Create selected" width={630} style={imgStyle}></img>
      </Card>
    ),
  },
  {
    id: "import-results",
    group: "Import",
    title: "Import Results",
    content: (
      <Card className="p-6" gap="4">
        <div>
          <p>When the import finishes, the tool reports how many items were updated or created, and lists any errors with the CSV line they came from (line 1 is the header row). Rows without errors are still imported.</p>
          <p className="mt-4">In this example, &quot;Product 5&quot; appears on two rows. The first was created, and line 7 failed because an item with that name already existed under the same parent. The other 9 items were created. To fix errors, correct the failed rows and import again; items that already exist will not be duplicated.</p>
        </div>
        <img src="/imgs/cet-import-results.png" alt="Content Export/Import Tool import results" width={750} style={imgStyle}></img>
      </Card>
    ),
  },
  {
    id: "import-field-types",
    group: "Import",
    title: "Field Types",
    content: (
      <Card className="p-6" gap="4">
        <p>For some field types, you can add the type to the column header after a pipe, for example <b>Promo Link|Link</b>. The tool then converts readable values into the format Sitecore stores:</p>
        <ul>
          <li><b>Link</b> - a URL, a mailto: address, or an item path or ID for an internal link</li>
          <li><b>Image</b> - a /sitecore/media library path</li>
          <li><b>Droplink</b>, <b>Droptree</b> - an item path or ID</li>
          <li><b>Multilist</b>, <b>Treelist</b> - item paths or IDs separated by |</li>
          <li><b>Checkbox</b> - true/false or 1/0</li>
          <li><b>Date</b>, <b>Datetime</b> - a readable date, such as 12/16/2026</li>
        </ul>
      </Card>
    ),
  },
  {
    id: "resources",
    group: "More",
    title: "Resources",
    content: (
      <Card className="p-6" gap="4">
        <ul>
          <li><a href="https://portal.sitecorecloud.io/marketplace/details?id=pub-728f2162-e47a-42a3-9ff2-63f95a9a1787" target="_blank" rel="noopener noreferrer">Marketplace Documentation Page</a></li>
          <li><a href="https://ericastockwellalpert.wordpress.com/2025/08/07/how-to-get-the-most-out-of-the-content-export-import-tool/" target="_blank" rel="noopener noreferrer">How to get the most out of the Content Export/Import Tool</a></li>
          <li><a href="https://ericastockwellalpert.wordpress.com/2017/08/24/content-export-tool-for-sitecore/" target="_blank" rel="noopener noreferrer">Content Export Tool for Sitecore (original documentation for XP; somewhat deprecated but same concepts for exporting and importing)</a></li>
        </ul>
      </Card>
    ),
  },
];

// Groups in page order, for the contents list
const groups = pages.reduce<string[]>((acc, page) => (acc.includes(page.group) ? acc : [...acc, page.group]), []);

export const Help = () => {
  const [pageIndex, setPageIndex] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);

  const page = pages[pageIndex];
  const prev = pageIndex > 0 ? pages[pageIndex - 1] : null;
  const next = pageIndex < pages.length - 1 ? pages[pageIndex + 1] : null;

  const goTo = (index: number) => {
    setPageIndex(index);
    topRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  };

  return (
    <div className="mt-4 mb-6 info" ref={topRef}>
      <Heading mb="6">How to Use the Content Export/Import Tool</Heading>

      <Flex direction={{ base: "column", md: "row" }} gap="8" align="flex-start">
        {/* Contents: dropdown on narrow screens, sidebar on wide ones */}
        <Box display={{ base: "block", md: "none" }} w="100%">
          <Select value={page.id} onChange={(e) => goTo(pages.findIndex((p) => p.id === e.target.value))}>
            {groups.map((group) => (
              <optgroup key={group} label={group}>
                {pages.filter((p) => p.group === group).map((p) => (
                  <option key={p.id} value={p.id}>{p.title}</option>
                ))}
              </optgroup>
            ))}
          </Select>
        </Box>

        <Box as="nav" display={{ base: "none", md: "block" }} w="220px" flexShrink={0} position="sticky" top="4">
          <Stack spacing="4">
            {groups.map((group) => (
              <Stack key={group} spacing="1">
                <Text fontSize="xs" fontWeight="semibold" textTransform="uppercase" color="gray.500" px="3">{group}</Text>
                {pages.map((p, index) => p.group === group && (
                  <Button
                    key={p.id}
                    variant="ghost"
                    size="sm"
                    justifyContent="flex-start"
                    fontWeight={index === pageIndex ? "semibold" : "normal"}
                    isActive={index === pageIndex}
                    aria-current={index === pageIndex ? "page" : undefined}
                    onClick={() => goTo(index)}
                  >
                    {p.title}
                  </Button>
                ))}
              </Stack>
            ))}
          </Stack>
        </Box>

        {/* Current page */}
        <Box flex="1" minW={0}>
          <Stack spacing="4">
            <Text fontSize="sm" color="gray.500">{page.group}</Text>
            <Heading size="lg" mt="-2">{page.title}</Heading>
            {page.content}
          </Stack>

          <Flex justify="space-between" mt="8" gap="4">
            {prev ? <Button variant="outline" onClick={() => goTo(pageIndex - 1)}>&larr; {prev.title}</Button> : <span />}
            {next && <Button onClick={() => goTo(pageIndex + 1)}>{next.title} &rarr;</Button>}
          </Flex>
        </Box>
      </Flex>
    </div>
  );
};
