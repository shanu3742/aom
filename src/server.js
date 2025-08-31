import express from "express";
import blogroutes from "./routes/blog.routes.js";
const app = express();
const PORT = process.env.PORT || 3000;

// "https://angular.dev/guide/templates/defer"
// generateBlogPost("https://angular.dev/guide/templates/defer");
app.use(express.json());
app.use("/aom/api/v1/blog", blogroutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
