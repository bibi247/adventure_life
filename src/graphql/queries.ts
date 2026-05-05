import { gql } from "@apollo/client";

export const GET_PAGES = gql`
  query CpPages($language: String) {
    cpPages(language: $language) {
      _id
      name
      slug
      status
      description
      content
    }
  }
`;

export const GET_PAGE_BY_SLUG = gql`
  query CpPageBySlug($slug: String!, $language: String) {
    cpPageDetail(slug: $slug, language: $language) {
      _id
      name
      slug
      status
      description
      content
    }
  }
`;

export const GET_POSTS = gql`
  query CpPosts($language: String, $page: Int, $perPage: Int) {
    cpPosts(language: $language, status: published, page: $page, perPage: $perPage) {
      _id
      title
      slug
      excerpt
      content
      featured
      publishedDate
      featuredImage {
        url
        altText
      }
    }
  }
`;

export const GET_HEADER_MENU = gql`
  query CpHeaderMenu($language: String) {
    cpMenus(language: $language, kind: "header") {
      _id
      label
      url
      order
    }
  }
`;

export const GET_FOOTER_MENU = gql`
  query CpFooterMenu($language: String) {
    cpMenus(language: $language, kind: "footer") {
      _id
      label
      url
      order
    }
  }
`;
