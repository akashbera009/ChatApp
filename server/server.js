const express = require("express");
const fs = require("fs");
const path = require("path");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, "data.json");

app.use(express.json());

const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});
/* =====================================================
   HELPERS
===================================================== */

const readData = () => {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ todos: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
};

const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

/* =====================================================
   LOGGER MIDDLEWARE
===================================================== */

app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.originalUrl}`);
  next();
});


/* =====================================================
   REST API ROUTES
===================================================== */



// mark as read 
app.get("/mark-read", (req, res) => {
  console.log("Notification marked as read");

  res.json({
    success: true,
    message: "Marked as read",
  });
});



app.get("/send-notify", async (req, res) => {
  try {
    const message = {
      token: "cqCRHQM9RLuncBC9k9q9aM:APA91bE9JHyhejFW54YUl5NIW0R0KJqZ4MzXi2Z6VYN2byFY3955WZC8_qr7G_Jrd0WB4s5xOfD8WIKtQ_jpVyAY6_whw-l-wUjW4znIgzdRD2Bt7klW2aQ",
      // token: "fZOke6oXk0IHhYH9FP_5A8:APA91bHOo7nk1jbn-fsSJ215YAWadMIB66a3o8PllSl2uuF0bZzkbDOwISD05IgN2ZXClsrS1koM6FCDDjRxeQLm9xZUBRpqLM6cACWu1iL0TsCEKE-aJDs",

      data: {
        title: `Backend Data Message`,
        body: `This is data-only push ${new Date().toLocaleString()}`,
        id: "55",
      },
      apns: {
        headers: {
          "apns-push-type": "alert",
          "apns-priority": "10"
        },
        payload: {
          aps: {
            alert: {
              title: "Backend Data Message",
              body: `This is push Apple ${new Date().toLocaleString()}`
            },
            // contentAvailable: true,
            sound: "default"
          }
        }
      }
    };

    const response = await admin.messaging().send(message);

    console.log("Successfully sent:", response);

    res.json({
      success: true,
      response,
    });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({ error });
  }
});

// products notificaiton api 
app.get("/send-product-notify", async (req, res) => {
  try {
    const data = await readUserData();
    const tokens = data.users?.map(u => u.fcm_token);
    console.log('tokens for products are ', tokens);

    const message = {
      tokens,
      
      data: {
        module: "PRODUCT_NAVIGATION",
        screen: "ProductDetails",
        productId: "103",
        title: "New Product 🛍️",
        body: "Tap to view product 103 details"
      },

      // 🔥 Required for iOS background data
      apns: {
        headers: {
          "apns-push-type": "alert",
          "apns-priority": "10"
        },
        payload: {
          aps: {
            alert: {
              title: "New Product 🛍️",
              body: "Tap to view product details",
              module: "PRODUCT_NAVIGATION",
              screen: "ProductDetails",
              productId: "103",
            },
            // contentAvailable: true,
            sound: "default"
          }
        }
      },

      // 🔥 Required for Android background delivery
      android: {
        priority: "high"
      }
    };

    const response =
      await admin.messaging().sendEachForMulticast(message);

    console.log("Success:", response.successCount);
    console.log("Failure:", response.failureCount);

    res.json({
      success: true,
      successCount: response.successCount,
      failureCount: response.failureCount,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

const { readMessageData, writeMessageData } = require("./messageFileHandler");
const { saveOrUpdateUser, readUserData } = require("./userFileHandler");


const server = http.createServer(app);
const wss = new WebSocket.Server({ server });
//Store connected clients
const clients = new Set();


// paginated all chats 
app.get("/messages", (req, res) => {
  const data = readMessageData();

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;

  const messages = data.messages || [];

  // assuming newest messages are at end of array
  const totalMessages = messages.length;
  const totalPages = Math.ceil(totalMessages / limit);

  const startIndex = totalMessages - page * limit;
  const endIndex = startIndex + limit;

  const paginatedMessages = messages.slice(
    Math.max(startIndex, 0),
    Math.max(endIndex, 0)
  );
  setTimeout(() => {
    res.json({
      currentPage: page,
      totalPages,
      totalMessages,
      messages: paginatedMessages.reverse(), // newest first (optional)
    });
  }, 1000);
});

// all chats at once 
app.get("/all-messages", (req, res) => {
  const data = readMessageData();

  const messages = data.messages || [];

  res.json({ 
    messages: messages.reverse(), // newest first (optional)
  });
});


// chat api  
app.post("/message", async (req, res) => {
  try {
    const { text, senderId, senderName } = req.body;

    if (!text || !senderId) {
      return res.status(400).json({ success: false, error: "Missing fields" });
    }

    const data = readMessageData() || { messages: [] };

    if (!data.messages) {
      data.messages = [];
    }

    const newMessage = {
      id: Date.now().toString(),
      text,
      senderId,
      senderName,
      createdAt: new Date().toISOString(),
    };
    console.log('new message ', newMessage, '\nand the data is ', data.message);

    data.messages.push(newMessage);
    writeMessageData(data);

    // 🔥 BROADCAST TO ALL WEBSOCKET CLIENTS
    clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(
          JSON.stringify({
            type: "receive_message",
            data: newMessage,
          })
        );
      }
    });
    // 2️⃣ Push Notification
    // await sendPushToOthers( senderId, text, senderName)

    return res.status(201).json({
      success: true,
      message: "Message saved",
      data: newMessage,
    });

  } catch (error) {
    console.log("POST /message error:", error);
    return res.status(500).json({ success: false });
  }
});



// web socket for chat app

wss.on("connection", (ws) => {
  console.log("Client connected");
  clients.add(ws);

  ws.on("message", async (message) => {
    console.log("socket RAW MESSAGE:", message.toString());

    try {
      const parsed = JSON.parse(message.toString());

      // 🔹 REGISTER USER
      if (parsed.type === "register") {
        console.log('receiving handshake ');
        await saveOrUpdateUser(parsed);
        return;
      }
      if (parsed.type === "send_message") {
        let data = readMessageData();

        if (!data) data = { messages: [] };
        if (!data.messages) data.messages = [];


        const newMessage = {
          id: Date.now().toString(),
          text: parsed.text,
          senderId: parsed.senderId,
          senderName: parsed.senderName,
          createdAt: new Date().toISOString(),
        };

        data.messages.push(newMessage);
        writeMessageData(data);

        // 🔥 Broadcast to all connected users
        clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(
              JSON.stringify({
                type: "receive_message",
                data: newMessage,
              })
            );
          }
        });

        // 2️⃣ Push Notification
        await sendPushToOthers(parsed.senderId, parsed.text, parsed.senderName)
      }
    } catch (error) {
      console.log("WS error:", error);
    }
  });

  ws.on("close", () => {
    console.log("Client disconnected");
    clients.delete(ws);
  });
});

// helper function
async function sendPushToOthers(senderId, text, senderName) {
  try {
    const data = await readUserData();

    if (!data?.users?.length) {
      console.log("No users found");
      return;
    }

    const tokens = data.users
      .filter(u => u.userId !== senderId && u.fcm_token)
      .map(u => u.fcm_token);

    if (!tokens.length) {
      console.log("No push targets");
      return;
    }

    /*. this is official docs format [for ]
      admin.messaging().sendToDevice(
      [], // device fcm tokens...
      {
        data: {
          owner: JSON.stringify(owner),
          user: JSON.stringify(user),
          picture: JSON.stringify(picture),
        },
      },
      {
        // Required for background/quit data-only messages on iOS
        contentAvailable: true,
        // Required for background/quit data-only messages on Android
        priority: 'high',
      },
    )
     */

    await admin.messaging().sendEachForMulticast({
      tokens,   // ✅ THIS IS REQUIRED
      data: {
        title: senderName,
        body: text,
        senderId,
        screen: "Chats",
        createdAt: new Date().toISOString(),
      },


      apns: {
        headers: {
          "apns-push-type": "alert",
          "apns-priority": "10",
        },
        payload: {
          aps: {
            // contentAvailable: true, // [in docs this in written]
            alert: {
              title: senderName,
              body: text,
              senderId,
              screen: "Chats",
              createdAt: new Date().toISOString(),
            },
            sound: "default"
          }
        }
      },
    });

    console.log("Push sent to:", tokens);
  } catch (error) {
    console.log("Push error:", error);
  }
}


/* =====================================================
   START SERVER
===================================================== */

server.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log(`📡 WebSocket running at ws://localhost:${PORT}`);
});
