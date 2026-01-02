1. 啟動 cdp remote browser:
```sh
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --remote-debugging-port=9222 --user-data-dir="/tmp/chrome-debug"
```

2. go to my-browser-app0
```sh
pnpm dev
```

3. need to install the unpacked browser extension
![alt text](image.png)

4. then you can go to browser to see the result 
![alt text](image-1.png)