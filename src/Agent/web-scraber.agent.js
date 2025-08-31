console.log("Web scraper agent initialized");
import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 250,
  chunkOverlap: 50,
});

class WebScraperAgent {
  async scrapeContent(pageurl) {
    // Simulate web scraping
    console.log(`Scraping content for page: ${pageurl}`);
    // https://khushboo.blog/portfolio
    // "https://angular.dev/guide/templates/defer"
    const loader = new CheerioWebBaseLoader(pageurl, {
      // optional params: ...
      selector: "p",
    });

    const docs = await loader.load();

    //get splited page content
    const blogChunks = await splitDocumentTextBasedSplitter(
      docs[0].pageContent
    );
    const metaTitle = docs[0].metadata.title;
    return {
      blogContent: blogChunks,
      metaTitle: metaTitle,
    };
  }
}

//split meaning based text spliting
const splitDocumentTextBasedSplitter = async (docToSplit) => {
  const chunks = await splitter.splitText(docToSplit);
  return chunks;
};

export default WebScraperAgent;
