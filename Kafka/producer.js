import { kafka } from "./client.js";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function postMessage() {
  try {
    const producer = await kafka.producer();
    await producer.connect();
    console.log("Producer connected successfully!!");

    rl.setPrompt(">");
    rl.prompt();

    rl.on("line", async function (line) {
      const [riderName, location] = line.split(" ");
      console.log(location);
      await producer.send({
        topic: "rider-updates",
        messages: [
          {
            partition: location.toLowerCase() === "north" ? 0 : 1,
            key: "location-update",
            value: JSON.stringify({ name: riderName, city: location }),
          },
        ],
      });
      console.log("Message sent successfully....");
    }).on("close", async () => {
      await producer.disconnect();
      console.log("Producer disconnected successfully...");
    });
  } catch (error) {
    console.log("Error ", error);
  }
}

postMessage();
