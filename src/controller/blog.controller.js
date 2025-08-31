import { generateBlogPost } from "../service/blog.service.js";

const generateBlogPostCtrl = async (req, res) => {
  const { topic } = req.body;
  try {
    const blogPost = await generateBlogPost(topic);
    res.json({
      message: "Blog post generated successfully",
    });
  } catch (error) {
    console.error("Error generating blog post:", error);
    res.status(500).json({ error: "Failed to generate blog post" });
  }
};

export { generateBlogPostCtrl };
