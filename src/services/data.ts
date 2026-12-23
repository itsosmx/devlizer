import { cache } from "react";
import { GraphQLClient } from "graphql-request";

const HYGRAPH_ENDPOINT = `https://eu-west-2.cdn.hygraph.com/content/cmkp86o2s00mp07w900mbhfzu/master`;

const client = new GraphQLClient(HYGRAPH_ENDPOINT);

// Legal pages are linked from app stores, so cache them for an hour to ride out Hygraph outages.
const legalClient = new GraphQLClient(HYGRAPH_ENDPOINT, {
  next: { revalidate: 3600 },
});

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  thumbnail?: { url: string } | null;
  content: string;
  publishedAt: string;
  updatedAt?: string;
  page?: { title: string; slug: string } | null;
}

export interface BlogPage {
  title: string;
  slug: string;
  posts: BlogPost[];
}

/** Hygraph's ProjectType enum. */
export type ProjectType = "web" | "mobile" | "game" | "ai";

export interface Project {
  name: string;
  slug: string;
  type: ProjectType[];
  excerpt?: string;
  demoUrl?: string;
  thumbnail?: { url: string; width: number; height: number } | null;
  launchedAt?: string;
  localizations?: { name?: string; excerpt?: string }[];
}

export interface LegalPage {
  title: string;
  slug: string;
  content: string;
}

export async function getBlogPages(): Promise<BlogPage[]> {
  try {
    const query = `
    query Pages {
      pagesConnection {
        edges {
			node {
            title
            slug
            posts(last:5, orderBy:publishedAt_DESC) {
              id
              title
              excerpt
              slug
              thumbnail {
                url
              }
            }
          }
        }
      }
    }
    `;

    const data = await client.request<any>(query);

    return data.pagesConnection.edges.map((edge: any) => edge.node);
  } catch (error) {
    console.error(error);
    return [];
  }
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  try {
    const query = `
      query Posts {
        post(where: {slug: "${slug}"}) {
          id
          title
          slug
          excerpt
          thumbnail {
            url
          }
          content
          publishedAt
          updatedAt
          page {
            title
            slug
          }
        }
      }
    `;

    const data = await client.request<any>(query);

    return data.post;
  } catch (error) {
    console.error(error);
    return null;
  }
}
export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const query = `
      query Posts {
        posts(first: 100, orderBy: publishedAt_DESC) {
          id
          title
          slug
          excerpt
          thumbnail {
            url
          }
          content
          publishedAt
          updatedAt
          page {
            title
            slug
          }
        }
      }
    `;

    const data = await client.request<any>(query);

    return data.posts;
  } catch (error) {
    console.error(error);
    return [];
  }
}
export async function getBlogPage(slug: string) {
  try {
    const query = `
      query Pages {
        page(where: {slug: "${slug}"}) {
          title
          slug
          posts(orderBy: publishedAt_DESC) {
            id
            title
            slug
            excerpt
            thumbnail {
              url
            }
            content
            publishedAt
            page {
              title
              slug
            }
          }
        }
      }
    `;

    const data = await client.request<any>(query);

    return data.page;
  } catch (error) {
    console.error(error);
    return [];
  }
}



// Cached per request: pages read it for both their metadata and their content.
export const getProjects = cache(async (): Promise<Project[]> => {
  try {
    const query = `
query Projects {
  projectsConnection {
    edges {
      node {
        name
        slug
        type
        thumbnail {
          id
          url
          width
          height
        }
        demoUrl
        assets {
          id
          url
        }
        excerpt
        content
        createdAt
        launchedAt
        localizations(locales: [ar]) {
          name
          excerpt
          content
        }
      }
    }
  }
}
    `;

    const data = await client.request<any>(query);

    return data.projectsConnection.edges.map((edge: any) => edge.node);
  } catch (error) {
    console.error(error);
    return [];
  }
});

/** Projects of one type, most recently launched first. */
export async function getProjectsByType(type: ProjectType): Promise<Project[]> {
  const projects = await getProjects();

  return projects
    .filter((project) => project.type.includes(type))
    .sort((a, b) => (b.launchedAt ?? "").localeCompare(a.launchedAt ?? ""));
}

export async function getLegalPages(): Promise<{ slug: string; updatedAt: string }[]> {
  try {
    const data = await client.request<any>(`query { legalPages(first: 100) { slug updatedAt } }`);

    return data.legalPages;
  } catch (error) {
    console.error(error);
    return [];
  }
}

// Errors are thrown rather than returned as null, so an outage is not reported as a 404.
export const getLegalPage = cache(async (slug: string): Promise<LegalPage | null> => {
  const query = `
    query LegalPage($slug: String!) {
      legalPage(where: { slug: $slug }) {
        title
        slug
        content
      }
    }
  `;

  const data = await legalClient.request<{ legalPage: LegalPage | null }>(query, { slug });

  return data.legalPage;
});
