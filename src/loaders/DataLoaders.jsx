import { apiFetch } from "../api/apiFetch";

const getData = async (path) => {
  try {
    return await apiFetch(path);
  } catch (error) {
    console.log(error);
    throw error;
  }
};

// Blogs
export const blogsLoader = async () => await getData("blogs");
export const blogLoader = async ({ params }) =>
  await getData(`blog/${params.id}`);

// Reviews
export const reviewsLoader = async () => await getData("reviews");
export const reviewLoader = async ({ params }) =>
  await getData(`review/${params.id}`);

// Messages
export const messagesLoader = async () => await getData("messages");

// Brugere
export const usersLoader = async () => await getData("/users");
export const userLoader = async ({ params }) =>
  await getData(`user/${params.id}`);

// Overview
export const overviewLoader = async () => {
  const [blogs, messages, reviews, users] = await Promise.all([
    getData("blogs"),
    getData("messages"),
    getData("reviews"),
    getData("users"),
  ]);

  return {
    blogs,
    messages,
    reviews,
    users,
  };
};
