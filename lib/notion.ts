import {
  Client,
  isFullPage,
  type PageObjectResponse,
  type RichTextItemResponse,
} from "@notionhq/client";

const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

type NotionProperty = PageObjectResponse["properties"][string];

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  type: string;
  role: string;
  thumbnail: string;
  overview: string;
  concept: string;
  point1: string;
  point2: string;
  point3: string;
  detailImages: string[];
  cardLabel: string;
  linkUrl: string;
  portfolio: string;
};

function getPlainTextFromRichText(richText: RichTextItemResponse[]) {
  return richText.map((item) => item.plain_text).join("");
}

function getPlainText(prop?: NotionProperty) {
  if (!prop) return "";

  if (prop.type === "title") {
    return getPlainTextFromRichText(prop.title);
  }

  if (prop.type === "rich_text") {
    return getPlainTextFromRichText(prop.rich_text);
  }

  return "";
}

function getSelect(prop?: NotionProperty) {
  if (!prop) return "";

  if (prop.type === "select") {
    return prop.select?.name || "";
  }

  if (prop.type === "status") {
    return prop.status?.name || "";
  }

  return "";
}

function getFiles(prop?: NotionProperty) {
  if (!prop || prop.type !== "files") return [];

  return (
    prop.files
      .map((file) => {
        if (file.type === "file") return file.file.url;
        if (file.type === "external") return file.external.url;
        return "";
      })
      .filter(Boolean)
  );
}

function getUrl(prop?: NotionProperty) {
  if (!prop) return "";

  if (prop.type === "url") {
    return prop.url?.trim() || "";
  }

  if (prop.type === "rich_text") {
    return getPlainTextFromRichText(prop.rich_text).trim();
  }

  return "";
}

function mapProject(page: PageObjectResponse): Project {
  const props = page.properties;

  const detailImages = [
    ...getFiles(props.DetailImage1),
    ...getFiles(props.DetailImage2),
    ...getFiles(props.DetailImage3),
    ...getFiles(props.DetailImage4),
    ...getFiles(props.DetailImage5),
  ];

  return {
    slug: getPlainText(props.Slug) || page.id,
    title: getPlainText(props.Title),
    category: getSelect(props.Category),
    year: getPlainText(props.Year),
    type: getPlainText(props.Type),
    role: getPlainText(props.Role),
    thumbnail: getFiles(props.Thumbnail)[0] || "",
    overview: getPlainText(props.Overview),
    concept: getPlainText(props.Concept),
    point1: getPlainText(props.Point1),
    point2: getPlainText(props.Point2),
    point3: getPlainText(props.Point3),
    detailImages,
    cardLabel: getPlainText(props.CardLabel),
    linkUrl:
      getUrl(props.Link) ||
      getUrl(props.URL) ||
      getUrl(props.ExternalLink) ||
      getUrl(props.ProjectLink),
    portfolio: getSelect(props.Portfolio),
  };
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return String(error);
}

export async function getProjects() {
  try {
    const response = await notion.dataSources.query({
      data_source_id: process.env.NOTION_DATA_SOURCE_ID!,
      result_type: "page",
      sorts: [
        {
          property: "Slug",
          direction: "descending",
        },
      ],
    });

    return response.results
      .filter((result): result is PageObjectResponse => isFullPage(result))
      .map((page) => mapProject(page))
      .sort((a, b) => {
        const aNumber = Number(a.slug);
        const bNumber = Number(b.slug);

        if (Number.isFinite(aNumber) && Number.isFinite(bNumber)) {
          return bNumber - aNumber;
        }

        return b.slug.localeCompare(a.slug, undefined, {
          numeric: true,
          sensitivity: "base",
        });
      });
  } catch (error: unknown) {
    console.error("Notion fetch error:", getErrorMessage(error));
    return [];
  }
}

export async function getProjectBySlug(slug: string) {
  try {
    const projects = await getProjects();
    return projects.find((project) => project.slug === slug) || null;
  } catch (error: unknown) {
    console.error("Notion getProjectBySlug error:", getErrorMessage(error));
    return null;
  }
}
