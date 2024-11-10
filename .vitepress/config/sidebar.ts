import fg from "fast-glob";

export default {
  "/JS合集/": [
    { text: "JS基础", collapsed: false, items: getItems("JS合集", "JS基础") },
    { text: "JS进阶", collapsed: false, items: getItems("JS合集", "JS进阶") },
    { text: "ES6合集", link: "/JS合集/ES6合集" },
    { text: "TS合集", collapsed: false, items: getItems("JS合集", "TS合集") },
  ],
  "/HtmlCss合集/": [
    { text: "HTML合集", link: "/HtmlCss合集/HTML合集" },
    { text: "CSS合集", collapsed: false, items: getItems("HtmlCss合集", "CSS合集") },
  ]
} as any;

function getNameByUrl(url: string) {
  if (!url) return "";
  const index = url.lastIndexOf("/");
  return url.substring(index + 1);
}

function getItems(parentPath: string, childrenPath: string) {
  const basePath = `/${parentPath}/${childrenPath}/`
  return fg.sync(`./前端${basePath}**/*.md`).map((item) => {
    let text = getNameByUrl(item).replace(".md", "")
    text = text === "index" ? "未归档" : text
    const link = basePath + text.replace("未归档", "");
    return { text, link };
  });
}