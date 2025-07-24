const RSSParser = require("rss-parser");
const { htmlToText } = require("html-to-text");
const { uploadFeedToS3 } = require("./s3Service");
const fs = require("fs");

const urlRSS = "https://res.stj.jus.br/hrestp-c-portalp/RSS.xml";

const formatFeedData = (feed) => {
  return {
    title: feed.title,
    items: feed.items.map((item) => {
      const htmlContent =
        item["content:encoded"] || item.contentEncoded || item.content || "";
      let cleanText = htmlToText(htmlContent, {
        wordwrap: false,
        ignoreHref: true,
        ignoreImage: true,
        preserveNewlines: false,
      });
      cleanText = cleanText
        .replace(/\\[rn]|[\r\n\t]+/g, " ")
        .replace(/\s{2,}/g, " ")
        .trim();

      return {
        title: item.title,
        pubDate: item.pubDate,
        contentText: cleanText,
      };
    }),
  };
};

