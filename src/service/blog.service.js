import { blogCreator } from "../Agent/blog-creator.agent.js";
import WebScraperAgent from "../Agent/web-scraber.agent.js";

const webScraperAgent = new WebScraperAgent();
const generateBlogPost = async (topic) => {
  const content = await webScraperAgent.scrapeContent(topic);
  let response = await blogCreator(content.metaTitle, content.blogContent);
  //after  the blog generated  keep it in temporary storage

  console.log(response);
};

export { generateBlogPost };
