import { kafka } from "./client.js";
const group = process.argv[2];
async function consumeMessages() {
  const consumer = kafka.consumer({ groupId: group });

  await consumer.connect();

  consumer.subscribe({ topics: ["rider-updates"], fromBeginning: true });

  consumer.run({
    eachMessage: async ({ topic, partition, message, heartbeat, pause }) => {
      console.log(
        `topic: ${topic} , partition: ${partition}, message: ${message.value.toString()}`
      );
    },
  });
}

consumeMessages();
