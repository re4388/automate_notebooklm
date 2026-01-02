import { useState } from "react"
import { io } from "socket.io-client"

async function sendPageInfoViaSocketIO(info: {
  title: string
  url: string
}): Promise<void> {
  return new Promise((resolve, reject) => {
    // 連接到您在 3001 埠的 Socket.IO 伺服器
    const socket = io("http://localhost:3001", {
      reconnection: false, // 對於彈出視窗，通常不需要自動重連
      timeout: 5000 // 5 秒連接超時
    })

    // 成功連接後發送訊息
    socket.on("connect", async () => {
      console.log("🚀 Connected to Socket.IO server...")
      const message = info.url

      const data = {
        title: info.title,
        url: info.url,
        date: new Date()
      }
      console.log(`正在發送訊息: ${JSON.stringify(data)}`)
      socket.emit("publish_event", data)

      console.log("🎯 Message sent to server!")
      //wait 1 sec
      // await new Promise((resolve) => setTimeout(resolve, 1000))

      // socket.disconnect()
      resolve()
    })

    // 處理連接錯誤
    socket.on("connect_error", (err) => {
      console.error("Socket.IO connection error:", err)
      socket.disconnect()
      reject(err)
    })
  })
}

function IndexPopup() {
  const [status, setStatus] = useState("")

  const handleGetInfo = async () => {
    setStatus("Getting page info...")
    try {
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
      })

      if (tab && tab.url && tab.title) {
        console.log("Title:", tab.title)
        console.log("URL:", tab.url)
        setStatus("Sending via Socket.IO...")

        await sendPageInfoViaSocketIO({ title: tab.title, url: tab.url })
        setStatus("✅ Sent successfully!")
      } else {
        setStatus("Could not get page info.")
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err)
      setStatus(`❌ Socket.IO Error: ${errorMessage}`)
      console.error("Error from handleGetInfo:", err)
    }
  }

  return (
    <div
      style={{
        padding: 16,
        width: 250,
        display: "flex",
        flexDirection: "column",
        gap: "8px"
      }}>
      <h2>Page Information</h2>
      <p>
        點擊按鈕，即可在開發者工具的控制台中看到當前分頁的標題與網址，並透過
        Socket.IO 發送。
      </p>
      <button onClick={handleGetInfo}>獲取並發送頁面資訊</button>
      {status && <p style={{ marginTop: 8, fontStyle: "italic" }}>{status}</p>}
    </div>
  )
}

export default IndexPopup
