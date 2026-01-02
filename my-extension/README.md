This is a [Plasmo extension](https://docs.plasmo.com/) project bootstrapped with [`plasmo init`](https://www.npmjs.com/package/plasmo).

## Getting Started

First, run the development server:

```bash
pnpm dev
# or
npm run dev
```

Open your browser and load the appropriate development build. For example, if you are developing for the chrome browser, using manifest v3, use: `build/chrome-mv3-dev`.

You can start editing the popup by modifying `popup.tsx`. It should auto-update as you make changes. To add an options page, simply add a `options.tsx` file to the root of the project, with a react component default exported. Likewise to add a content page, add a `content.ts` file to the root of the project, importing some module and do some logic, then reload the extension on your browser.

For further guidance, [visit our Documentation](https://docs.plasmo.com/)

## Making production build

Run the following:

```bash
pnpm build
# or
npm run build
```

This should create a production bundle for your extension, ready to be zipped and published to the stores.

## Submit to the webstores

The easiest way to deploy your Plasmo extension is to use the built-in [bpp](https://bpp.browser.market) GitHub action. Prior to using this action however, make sure to build your extension and upload the first version to the store to establish the basic credentials. Then, simply follow [this setup instruction](https://docs.plasmo.com/framework/workflows/submit) and you should be on your way for automated submission!



## spec

I want to have a button
and when user click this button
I can get the current page title and current page url, log them out

---

```
const msg = {
   url: xxx
   title: yyy
}
```

can I setup a message queue?
I want to use NATS


---


help me integrate this code in this project
```
import { connect } from "nats";

// 快速發送者
async function fastPublisher(msg: string) {
  const nc = await connect({ servers: ["nats://localhost:4222"] });
  console.log("🚀 發送者啟動...");
  const message = {
    id: Math.random().toString(36).substring(7),
    url: msg,
    timestamp: Date.now(),
  };
  nc.publish("slow.processing", JSON.stringify(message));
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("🎯 所有訊息已發送完成！");
  await nc.close();
}

```
Goal: when I click the button in my popup window, it will send the the url via NATS MQ