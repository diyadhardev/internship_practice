import { kafka } from "./client.js";

async function init() {
  try {
    const admin = kafka.admin();

    await admin.connect();
    console.log("Admin connection successfully!!");

    await admin.createTopics({
      topics: [{ topic: "rider-updates", numPartitions: 2 }],
    });
    console.log("Topic created successfully!!");

    await admin.disconnect();
    console.log("Admin disconnected successfully ");
  } catch (error) {
    console.log("Error ", error);
  }
}

init();
