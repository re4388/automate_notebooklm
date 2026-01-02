import { BrowserContext, Page, Stagehand } from "@browserbasehq/stagehand";
import { createServer } from "http";
import { Server } from "socket.io";
import StagehandConfig from "./stagehand.config.js";

////////////// GLOBAL_VARIABLE //////////////
const messageQueue: string[] = [];
let isProcessing = false;

////////////// type //////////////

type Message = {
  title: string;
  url: string;
  date: Date;
};

const httpServer = createServer();

const io = new Server(httpServer, {
  cors: {
    origin: "*",
  },
});

(async () => {
  io.on("connection", (socket) => {
    console.log(`\n1. 一個使用者連線了: ${socket.id}`);

    socket.on("publish_event", async (msg) => {
      console.log(`\n2. 從 ${socket.id} 收到訊息: ${msg.title}`);
      messageQueue.push(msg);
      run();
      //  io.emit("server_message", `伺服器廣播: ${msg}`);
    });

    socket.on("disconnect", () => {
      // console.log(`使用者 ${socket.id} 已離線`);
    });
  });
})();

async function run() {
  if (messageQueue.length > 0 && isProcessing === false) {
    isProcessing = true;
    const msg = messageQueue.shift() as unknown as {
      title: string;
      url: string;
      date: Date;
    };
    if (msg.url === undefined || msg.url === null || msg.url === "") return;
    console.log(`\n3. 開始處理訊息: 標題: ${msg.title},日期: ${msg.date}`);
    await init(msg);
    console.log(`\n7. 🤘 ${msg.title} 已經完成了`);
    run(); // Process next message in queue
  }
}

async function init(msg: Message) {
  const stagehand = new Stagehand({
    ...StagehandConfig,
  });
  await stagehand.init();

  const page = stagehand.page;
  // 開新分頁，並將後續動作放在新分頁

  const context = stagehand.context;
  await runAutomate({ msg, page, context, stagehand });

  await stagehand.close();
}

async function runAutomate({
  msg,
  page,
  context,
  stagehand,
}: {
  msg: Message;
  page: Page; // Playwright Page with act, extract, and observe methods
  context: BrowserContext; // Playwright BrowserContext
  stagehand: Stagehand; // Stagehand instance
}) {
  console.log(`\n4. 使用的 URL: ${msg.url}`);

  await page.goto("https://notebooklm.google.com/");
  await page.act("click the 新建 button");
  await stagehand.page.waitForLoadState("load");

  // 根據 URL 類型點擊對應的按鈕
  if (/(youtube\.com|youtu\.be)/.test(msg.url)) {
    await page.act("click the `youtube` button");
  } else {
    await page.act("click the `網站` button");
  }
  await stagehand.page.waitForLoadState("load");

  await page.act(`type this url: ${msg.url} into 貼上網址 的輸入框`);
  await stagehand.page.waitForLoadState("load");
  await page.act("click `插入` button");
  console.log(`\n5. 插入 is clicked for ${msg.title}`);

  await page.waitForTimeout(9000); // 等待 10 秒
  await stagehand.page.waitForLoadState("load");
  await page.act("click `報告` button");
  await page.waitForTimeout(2000); // 等待 1 秒

  const introButton = page.locator('button:has-text("簡介文件")');
  if ((await introButton.count()) > 0) {
    await page.act("click `簡介文件` button");
    console.log(`\n6. 簡介文件 is clicked for ${msg.title}`);
    await page.waitForTimeout(8000); // 等待 8 秒
  } else {
    console.log(`\n6. 簡介文件 按鈕未出現，跳過此輪: ${msg.title}`);
  }
  isProcessing = false;
}

///////////// server_start //////////////

const PORT = 3001;
httpServer.listen(PORT, () => {
  console.log(`Socket.IO 伺服器正在監聽 port ${PORT}`);
});
