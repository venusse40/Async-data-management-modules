import { fetchPosts } from "./Api.js";
import saveToLocal from "./storage.js";

async function initApp() {
  const posts = await fetchPosts();
  const topPosts = posts.slice(0, 5);

  topPosts.forEach((post, index) => {
    console.log(`Post ${index + 1}`);
    console.log(`Title: ${post.title}`);
    console.log(`Body: ${post.body}`);
  });

  await saveToLocal(topPosts);
}

initApp();